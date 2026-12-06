import os
import re
import glob

def fix_jsx(html):
    # Class to className
    html = html.replace('class="', 'className="')
    # SVG attributes
    html = html.replace('viewbox="', 'viewBox="')
    html = html.replace('stroke-width="', 'strokeWidth="')
    html = html.replace('stroke-linecap="', 'strokeLinecap="')
    html = html.replace('stroke-dasharray="', 'strokeDasharray="')
    
    # Self-close unclosed tags
    html = re.sub(r'(<img[^>]+)(?<!/)>', r'\1 />', html)
    html = re.sub(r'(<input[^>]+)(?<!/)>', r'\1 />', html)
    html = re.sub(r'(<path[^>]+)(?<!/)>', r'\1 />', html)
    html = html.replace('</path>', '')
    html = re.sub(r'(<br[^>]*)(?<!/)>', r'\1 />', html)
    html = re.sub(r'(<hr[^>]*)(?<!/)>', r'\1 />', html)
    
    # Remove script tags
    html = re.sub(r'<script.*?>.*?</script>', '', html, flags=re.DOTALL)
    
    # Fix comments
    html = re.sub(r'<!--(.*?)-->', r'{/*\1*/}', html, flags=re.DOTALL)
    
    # Fix inline styles (very basic, mostly for progress bars and bg images)
    # style="width: 68%;"
    html = re.sub(r'style="width:\s*([^;]+);"', r'style={{ width: "\1" }}', html)
    # style="background-image: radial-gradient(...); background-size: 16px 16px;"
    html = re.sub(
        r'style="background-image:\s*([^;]+);\s*background-size:\s*([^;"]+);?"', 
        r'style={{ backgroundImage: "\1", backgroundSize: "\2" }}', 
        html
    )
    # Any remaining basic style="..." matching a single key:value
    html = re.sub(r'style="([a-zA-Z\-]+):\s*([^;"]+);?"', lambda m: f'style={{{{ {m.group(1).replace("-", "")}: "{m.group(2)}" }}}}', html)
    
    # Fix some reserved words
    html = html.replace('for="', 'htmlFor="')
    
    return html

def extract_tag(html, tag):
    match = re.search(f'<{tag}[^>]*>(.*?)</{tag}>', html, re.DOTALL)
    if match:
        full_tag = re.search(f'<{tag}[^>]*>.*?</{tag}>', html, re.DOTALL).group(0)
        return full_tag
    return ""

def get_page_name(filename):
    name = os.path.basename(filename).replace('.html', '')
    name = "".join([part.capitalize() for part in name.split('_')])
    return name

def main():
    files = glob.glob('screens_html/*.html')
    pages = []
    
    # Ignore BuildCraft_Logo since it's just an SVG
    files = [f for f in files if 'BuildCraft_Logo' not in f]
    
    for file in files:
        page_name = get_page_name(file)
        pages.append(page_name)
        
        with open(file, 'r') as f:
            html_content = f.read()
            
        main_content = extract_tag(html_content, 'main')
        if not main_content:
            continue
            
        jsx_content = fix_jsx(main_content)
        
        component_code = f"""import React from 'react';

export default function {page_name}() {{
  return (
    <>
      {jsx_content}
    </>
  );
}}
"""
        with open(f'src/pages/{page_name}.jsx', 'w') as f:
            f.write(component_code)
            
    # Extract header and nav from Home_Dashboard
    with open('screens_html/Home_Dashboard.html', 'r') as f:
        home_html = f.read()
        
    header_content = fix_jsx(extract_tag(home_html, 'header'))
    nav_content = fix_jsx(extract_tag(home_html, 'nav'))
    
    # For nav, replace href="#" with Link to="/"
    # To do this correctly, we will just use a simple regex to replace <a> with <Link>
    nav_content = nav_content.replace('<a', '<Link')
    nav_content = nav_content.replace('</a>', '</Link>')
    nav_content = re.sub(r'href="#"', 'to="/"', nav_content)
    
    header_code = f"""import React from 'react';

export default function Header() {{
  return (
    {header_content}
  );
}}
"""
    nav_code = f"""import React from 'react';
import {{ Link }} from 'react-router-dom';

export default function BottomNav() {{
  return (
    {nav_content}
  );
}}
"""
    
    with open('src/components/Header.jsx', 'w') as f:
        f.write(header_code)
    with open('src/components/BottomNav.jsx', 'w') as f:
        f.write(nav_code)
        
    layout_code = """import React from 'react';
import { Outlet } from 'react-router-dom';
import Header from './components/Header';
import BottomNav from './components/BottomNav';

export default function Layout() {
  return (
    <div className="bg-surface font-body-md text-on-surface antialiased min-h-screen flex flex-col selection:bg-secondary-container">
      <Header />
      <Outlet />
      <BottomNav />
    </div>
  );
}
"""
    with open('src/Layout.jsx', 'w') as f:
        f.write(layout_code)
        
    app_imports = "\n".join([f"import {p} from './pages/{p}';" for p in pages])
    routes = "\n".join([f'          <Route path="/{p.lower()}" element={{<{p} />}} />' for p in pages])
    # Make HomeDashboard the default
    
    app_code = f"""import React from 'react';
import {{ BrowserRouter, Routes, Route, Navigate }} from 'react-router-dom';
import Layout from './Layout';
{app_imports}

function App() {{
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={{<Layout />}}>
          <Route index element={{<Navigate to="/homedashboard" replace />}} />
{routes}
        </Route>
      </Routes>
    </BrowserRouter>
  );
}}

export default App;
"""
    with open('src/App.jsx', 'w') as f:
        f.write(app_code)

if __name__ == '__main__':
    main()
