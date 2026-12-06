import re

with open('src/App.jsx', 'r') as f:
    content = f.read()

# Replace HTML comments
content = re.sub(r'<!--(.*?)-->', r'{/*\1*/}', content, flags=re.DOTALL)

# Replace style="width: 68%;" with style={{ width: '68%' }}
content = re.sub(r'style="width:\s*([^;]+);"', r'style={{ width: "\1" }}', content)

# Replace style="background-image: radial-gradient(#ffffff 1px, transparent 1px); background-size: 16px 16px;" 
# with style={{ backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)", backgroundSize: "16px 16px" }}
content = re.sub(
    r'style="background-image:\s*([^;]+);\s*background-size:\s*([^;]+);"', 
    r'style={{ backgroundImage: "\1", backgroundSize: "\2" }}', 
    content
)

with open('src/App.jsx', 'w') as f:
    f.write(content)
print("JSX fixed")
