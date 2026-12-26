---
draft: "true"
title: "How to Convert Single Quotes to Double Quotes in JSON"
category: "JSON Guides"
excerpt: "Replacing every single quote sounds like the obvious fix, and it can silently damage your data. Here's the safe way in Python, JavaScript and the command line."
meta_description: "JSON needs double quotes. Convert single-quoted JSON safely in Python, JavaScript or online, and avoid the find-and-replace mistake that corrupts text."
tags: "JSON, Python, JavaScript"
published_at: "2026-12-26T09:00:00+00:00"
author_name: "Faisal Ahmad"
---
<!-- FAISAL: add where you usually run into single-quoted JSON, for example Python logs. Delete this line before publishing. -->
Text like this looks like JSON, and it isn't:

```
{'name': 'Asha', 'active': True, 'note': None}
```

JSON only accepts double quotes, so parsers stop at the second character. JavaScript says `Expected property name or '}' in JSON at position 1`. Python says `Expecting property name enclosed in double quotes`.

What you're looking at is almost always a **Python dictionary that was printed**. The `True` and `None` give it away, since JSON spells them `true` and `null`. That matters, because it means changing the quotes alone won't be enough.

## Don't use find and replace

The tempting fix is one line:

```javascript
text.replace(/'/g, '"')
```

It works on the example you test it with. Then somebody named O'Brien signs up. Here's what happens to three real inputs:

| Input | After the replacement |
|---|---|
| `{'name': 'Asha'}` | Correct |
| `{'msg': "it's late"}` | Broken: `Expected ',' or '}' after property value` |
| `{'name': 'O\'Brien'}` | Parses without an error, and the name is now `O"Brien` |

The third row is the dangerous one. Nothing fails, and the wrong name goes into your database. A safe conversion has to understand which quotes mark the start and end of a string and which are part of the text.

## If you control the Python code

Fix it where it starts. Somewhere the code uses `str()` or an f-string on a dictionary:

```python
import json

user = {"name": "O'Brien", "active": True, "note": None}

str(user)           # {'name': "O'Brien", 'active': True, 'note': None}
json.dumps(user)    # {"name": "O'Brien", "active": true, "note": null}
```

Look for `print(data)`, `f.write(str(data))`, `logger.info(data)` and `requests.post(url, data=str(payload))`. For that last one, use `requests.post(url, json=payload)`. It converts the dictionary and sets the right content type.

## If you only have the text

When the damage is done and you have a log file or a CSV column full of these, let Python read its own format:

```python
import ast, json

text = """{'name': "O'Brien", 'active': True, 'note': None}"""
data = ast.literal_eval(text)
print(json.dumps(data))
# {"name": "O'Brien", "active": true, "note": null}
```

`ast.literal_eval` only accepts plain values such as strings, numbers, lists and dictionaries. It won't run code, unlike `eval`, which you should never use on text from somewhere else.

It will refuse a dictionary that contains something like `datetime.datetime(2026, 1, 5)` or `<User object>`, because those aren't plain values. There's no general fix for that. Go back to the code that printed it.

To convert a whole file with one record per line:

```python
with open("log.txt") as src, open("log.jsonl", "w") as out:
    for line in src:
        if line.strip():
            out.write(json.dumps(ast.literal_eval(line)) + "\n")
```

## In JavaScript

If the text has single quotes but no Python words in it, it probably came from JavaScript code. The `json5` package reads it correctly, along with unquoted keys, comments and trailing commas:

```javascript
import JSON5 from 'json5';

const data = JSON5.parse("{name: 'Asha', age: 31}");
const json = JSON.stringify(data);   // {"name":"Asha","age":31}
```

If the object is sitting in a code file, you don't need a library. Paste it into the browser console inside `JSON.stringify( ... , null, 2)` and copy the output.

## Without writing code

For a single snippet, paste it into the [JSON Fixer](/json-fixer/). It changes the quotes and turns `True`, `False` and `None` into their JSON versions, then lists what it changed. Look through the result if your text has apostrophes in it, for the reasons above.

## The shell is a special case

Sometimes the quotes are right and the terminal is the problem. In bash and zsh, wrap the JSON in single quotes so the double quotes inside are left alone:

```bash
curl -X POST https://api.example.com/users \
  -H 'Content-Type: application/json' \
  -d '{"name": "Asha"}'
```

If the data itself contains an apostrophe, put the JSON in a file and send it with `-d @user.json`. On Windows, the old Command Prompt doesn't treat single quotes as quotes at all, so there you write `-d "{\"name\": \"Asha\"}"`. The file version works everywhere and is easier to read.

## Can JSON strings contain single quotes?

Yes. `{"name": "O'Brien"}` is valid, and the apostrophe doesn't need a backslash. Adding one makes it invalid, because `\'` isn't an escape that JSON knows.
