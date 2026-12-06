import re

def html_to_jsx(html):
    # Basic replacements
    html = html.replace('class="', 'className="')
    html = html.replace('viewbox="', 'viewBox="')
    html = html.replace('stroke-width="', 'strokeWidth="')
    html = html.replace('stroke-linecap="', 'strokeLinecap="')
    html = html.replace('stroke-dasharray="', 'strokeDasharray="')
    
    # Extract body content
    match = re.search(r'<header.*?</nav>', html, re.DOTALL)
    if not match:
        return ""
    content = match.group(0)
    
    # Self-close img tags
    content = re.sub(r'(<img[^>]+)(?<!/)>', r'\1 />', content)
    
    # Self-close input tags if any
    content = re.sub(r'(<input[^>]+)(?<!/)>', r'\1 />', content)
    
    # Self-close path tags
    content = re.sub(r'(<path[^>]+)(?<!/)>', r'\1 />', content)
    # also remove any </path> since we self-closed them
    content = content.replace('</path>', '')

    return content

with open('screen.html', 'r') as f:
    html = f.read()

jsx_content = f"""import React from 'react';

function App() {{
  return (
    <>
{html_to_jsx(html)}
    </>
  );
}}

export default App;
"""

with open('src/App.jsx', 'w') as f:
    f.write(jsx_content)

print("App.jsx created successfully")
