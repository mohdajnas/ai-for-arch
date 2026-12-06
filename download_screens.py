import json
import urllib.request
import os

list_screens_file = '/Users/apple/.gemini/antigravity-ide/brain/e52680ad-2a90-436c-94d2-8480c388dff3/.system_generated/steps/15/output.txt'

with open(list_screens_file, 'r') as f:
    data = json.load(f)

os.makedirs('screens_html', exist_ok=True)

for screen in data.get('screens', []):
    title = screen.get('title', 'Untitled').replace(' ', '_').replace('&', 'and')
    html_info = screen.get('htmlCode', {})
    download_url = html_info.get('downloadUrl')
    
    if download_url:
        print(f"Downloading {title}...")
        try:
            req = urllib.request.Request(download_url, headers={'User-Agent': 'Mozilla/5.0'})
            with urllib.request.urlopen(req) as response:
                html_content = response.read().decode('utf-8')
                with open(f'screens_html/{title}.html', 'w') as out_f:
                    out_f.write(html_content)
            print(f"Saved {title}.html")
        except Exception as e:
            print(f"Failed to download {title}: {e}")
    else:
        print(f"No HTML download URL for {title}")
