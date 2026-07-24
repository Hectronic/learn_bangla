import sys

with open('/home/developer/repos/hector/learn_bangla/.gemini/tmp/learn-bangla/new_func.js', 'r') as f:
    new_func = f.read()

with open('/home/developer/repos/hector/learn_bangla/script.js', 'r') as f:
    content = f.read()

with open('/tmp/old_func.js', 'r') as f:
    old_func = f.read()

if old_func in content:
    content = content.replace(old_func, new_func)
    with open('/home/developer/repos/hector/learn_bangla/script.js', 'w') as f:
        f.write(content)
    print("Replacement successful")
else:
    print("old_func not found in script.js")