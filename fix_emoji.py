#!/usr/bin/env python
# -*- coding: utf-8 -*-

with open('blog.html', 'rb') as f:
    content = f.read()

# Find the corrupted sequence and replace it
# The pattern should be around data-filter="growth">
search_pattern = b'data-filter="growth">'
if search_pattern in content:
    idx = content.find(search_pattern)
    # Show what we found
    snippet = content[idx:idx+50]
    print(f"Found at position {idx}")
    print(f"Snippet (hex): {snippet.hex()}")
    
    # The corrupted bytes appear to be: some malformed UTF-8
    # Let's try multiple replacement patterns
    
    # Pattern 1: Try the byte sequence we saw
    try:
        new_content = content.replace(
            b'data-filter="growth">\xc2\xb4\xe2\x94\xa2 Marketing',
            b'data-filter="growth">\xf0\x9f\x92\xb5 Marketing'
        )
        if new_content != content:
            print("Success with pattern 1!")
            with open('blog.html', 'wb') as f:
                f.write(new_content)
            exit(0)
    except Exception as e:
        print(f"Pattern 1 failed: {e}")
    
    # Pattern 2: Replace everything after growth"> until "Marketing"
    import re
    pattern = rb'data-filter="growth">[^<]*?Marketing'
    match = re.search(pattern, content)
    if match:
        print(f"Regex found: {repr(match.group())}")
        replacement = b'data-filter="growth">\xf0\x9f\x92\xb5 Marketing'
        new_content = re.sub(pattern, replacement, content)
        print("Success with regex!")
        with open('blog.html', 'wb') as f:
            f.write(new_content)
        exit(0)

print("Could not fix the emoji")
