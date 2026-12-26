---
draft: "true"
title: "Trailing Commas in JSON: Why They Fail and How to Fix Them"
category: "JSON Guides"
excerpt: "JavaScript, Python and Go all let you leave a comma after the last item. JSON doesn't. Here's how to find the comma, remove it safely and stop your editor putting it back."
meta_description: "Trailing commas are not allowed in JSON (RFC 8259). See the error each parser gives, how to remove them safely, and which tools do accept them."
tags: "JSON, Debugging, JavaScript, Python"
published_at: "2026-12-26T09:00:00+00:00"
author_name: "Faisal Ahmad"
---
<!-- FAISAL: say which project or config file this bites you in most often. Delete this line before publishing. -->
```
{
  "name": "Asha",
  "age": 31,
}
```

This isn't valid JSON. The comma after `31` promises another item, and there isn't one.

It's an easy mistake, because almost every language around JSON allows it. JavaScript does, Python does, and Go insists on it in multi-line lists. Many formatters add those commas on purpose, since they make diffs cleaner. JSON's own rules, in RFC 8259, only allow a comma **between** two items.

## What the error looks like

The message depends on where you see it:

| Where | Message for an object |
|---|---|
| Node 23 and Chrome | `Expected double-quoted property name in JSON at position 33 (line 4 column 1)` |
| Python 3.13 and later | `Illegal trailing comma before end of object: line 3 column 12 (char 31)` |
| Older Python | `Expecting property name enclosed in double quotes` |
| jq | `Expected another key-value pair` |

Only new Python versions tell you straight out. The others complain about the closing bracket, because after a comma they were expecting another key. So when the error points at a `}` or `]`, look at the end of the line above it.

For arrays, JavaScript says `Unexpected token ']'`.

## How to fix it

For one comma, delete it. For a long file, the [JSON Fixer](/json-fixer/) removes them all and shows you what it changed.

People often reach for a regular expression here:

```javascript
text.replace(/,(\s*[}\]])/g, '$1')
```

It works on most files, but it doesn't know what a string is. Text like `"Press [a, b, ]"` contains a comma followed by a bracket, and the regex will quietly change your data. For anything you do more than once, use a parser that accepts trailing commas and then write clean JSON back out:

```javascript
import { parse } from 'jsonc-parser';

const data = parse(text, [], { allowTrailingComma: true });
const clean = JSON.stringify(data, null, 2);
```

`jsonc-parser` is the library Microsoft publishes for VS Code's own settings files. The `json5` package does the job as well.

## Where the comma comes from

**Deleting the last line.** You remove the final item and its neighbour keeps its comma. This is the most common cause by far.

**Building JSON in a loop.** Code that writes each item followed by a comma always leaves one at the end:

```python
# wrong
out = "["
for name in names:
    out += f'"{name}",'
out += "]"

# right
out = json.dumps(names)
```

The second version also copes with names that contain quotes. Templates have the same trouble, for example a Jinja or Handlebars loop that makes a JSON file. There, pass the whole list through the template's JSON filter instead of looping.

**Copying from JavaScript.** An object from a `.js` file often has trailing commas, unquoted keys and comments, none of which JSON allows. Instead of cleaning it up by hand, run `JSON.stringify(yourObject, null, 2)` in the browser console and copy the result.

**Prettier.** By default Prettier adds trailing commas to JavaScript, but not to `.json` files. If it does it to yours, a setting in your project is probably treating the file as something else. You can switch it off for just those files:

```json
{
  "overrides": [
    { "files": "*.json", "options": { "trailingComma": "none" } }
  ]
}
```

## Files that look like JSON but allow it

Some tools read a relaxed form of JSON, which is why the same comma works in one file and breaks another:

- **`tsconfig.json`** allows comments and trailing commas.
- **VS Code's `settings.json`** allows comments. It accepts a trailing comma but may underline it.
- **`package.json`** is strict. A trailing comma stops npm from running.
- **`composer.json`** and most API request bodies are strict too.

If you aren't sure, leave the comma out. No parser has ever complained about a missing trailing comma.

## Why doesn't JSON just allow them?

JSON was meant to be a small, fixed format for programs to exchange data, and it has stayed the same on purpose. If one parser accepted a trailing comma and another didn't, a file could work on your machine and fail on someone else's. JSON5 and JSONC exist for people who want a friendlier format for config files, but the program reading the file has to support them.

## Catch it before it breaks something

Add a check to your build, so a stray comma fails there and not in production:

```bash
find config -name '*.json' -print0 | xargs -0 -n1 python3 -m json.tool > /dev/null
```

It prints an error and stops the build when any file is broken. If you're chasing a different message, the guide to [invalid characters in JSON](/blog/invalid-character-in-json-string-how-to-resolve-it/) covers quotes, backslashes and hidden spaces.
