---
draft: "true"
title: "Invalid Character in JSON: How to Find It and Fix It"
category: "JSON Guides"
excerpt: "Your JSON looks perfect and the parser still says there's an invalid character. It's probably one you can't see, or a quote that isn't really a quote. Here's how to track it down."
meta_description: "Fix invalid character errors in JSON strings: curly quotes, hidden spaces, line breaks, tabs and backslashes, with the exact error each one causes."
tags: "JSON, Debugging, JavaScript, Python"
published_at: "2026-12-26T09:00:00+00:00"
author_name: "Faisal Ahmad"
---
<!-- FAISAL: add a sentence about a time this happened to you, and where the bad character came from. Delete this line before publishing. -->
The error gives you a position, you go to that position, and there's nothing wrong there. The quotes are in place, the commas are right, and the parser still refuses to read it.

When that happens, the character on your screen isn't the character in the file. It's either something invisible, or something that looks like ordinary punctuation and isn't. There are five usual suspects, and the wording of the error tells you which one you have.

## Match your error message

These are the messages from Node 23 and Chrome, next to Python's version of the same problem.

| JavaScript says | Python says | Likely cause |
|---|---|---|
| `Bad control character in string literal` | `Invalid control character at` | A real line break or tab inside a string |
| `Bad escaped character` | `Invalid \escape` | A single backslash, often in a Windows path |
| `Unexpected token '“'` | `Expecting value` | Curly quotes |
| `Unexpected token ' '` with what looks like a space | `Expecting value` | A non-breaking space |
| `Expected property name or '}'` | `Expecting property name enclosed in double quotes` | Curly or single quotes around a key |

## Curly quotes

This is the one to check first if the JSON came from a chat, an email, a Word document or a web page. Those programs swap straight quotes for typographic ones:

```
{ “name”: “Asha” }     wrong
{ "name": "Asha" }     right
```

In many editor fonts the difference is a few pixels. JSON accepts only the straight one, `U+0022`. Use find and replace to change both `“` and `”` to `"`. On a Mac, you can stop the system doing it again in System Settings, under Keyboard, by turning off smart quotes.

## A line break inside a string

This looks harmless:

```
{
  "message": "Dear customer,
your order has shipped."
}
```

JSON strings can't contain an actual line break. It has to be written as `\n`:

```json
{ "message": "Dear customer,\nyour order has shipped." }
```

Tabs have the same rule and become `\t`. If the text comes from a form or a database, don't try to fix it with string replacement. Let the language build the JSON for you, and it will escape everything that needs it:

```javascript
const body = JSON.stringify({ message: textarea.value });
```

If you've written `` `{"message": "${text}"}` `` somewhere in your code, that's the bug. It works until the day somebody types a quote or presses Enter.

Python has a way to read a file that already contains raw line breaks, which helps when you can't change the source:

```python
data = json.loads(text, strict=False)
```

## Backslashes in Windows paths

```
{ "path": "C:\Users\asha" }
```

In JSON a backslash starts an escape sequence, and `\U` isn't one, so this fails with `Bad escaped character`. Double every backslash, or use forward slashes, which Windows accepts in most places:

```json
{ "path": "C:\\Users\\asha" }
```

There's a worse version of this bug, because it doesn't fail:

```
{ "path": "C:\new\table" }
```

`\n` and `\t` are valid escapes. The parser is happy and hands you a path with a line break and a tab in the middle. If a file "doesn't exist" even though you can see it, print the path with `JSON.stringify()` and look for this.

## Spaces that aren't spaces

JSON allows four kinds of whitespace between values: space, tab, line feed and carriage return. Text copied from web pages and PDFs often contains others that look the same, mainly the non-breaking space (`U+00A0`) and the zero-width space (`U+200B`), which takes up no room at all.

This lists every character in your text that's outside the plain ASCII range, with its position:

```javascript
[...text.matchAll(/[^\x00-\x7F]/g)].forEach(m =>
  console.log(m.index, 'U+' + m[0].codePointAt(0).toString(16).toUpperCase().padStart(4, '0'))
);
```

On a Mac or Linux machine, Python will do the same for a file:

```bash
python3 -c "
for n, line in enumerate(open('data.json', encoding='utf-8'), 1):
    for c, ch in enumerate(line, 1):
        if ord(ch) > 127: print(n, c, hex(ord(ch)))"
```

Accented letters and emoji will show up too, and those are fine inside strings. Look for `U+00A0`, `U+200B`, `U+201C`, `U+201D` and `U+FEFF`.

VS Code marks many of these for you with a coloured box around the character. If you've been ignoring those boxes, this is what they're for.

## The position is a little off

The number in the error is where the parser gave up, not always where the mistake is. With a missing closing quote, it reads on into the next line before it notices. So look at the position first, then at the few characters **before** it.

Positions count from zero, while your editor's column counts from one. Newer versions of Node and Chrome print the line and column as well, which saves you the counting. Our [JSON Formatter](/) shows the line too, and it runs in your browser, so you can paste a response from work without uploading it.

## Stop it coming back

Nearly all of these start with JSON that was typed by hand, pasted from somewhere, or glued together from strings. If a program makes the JSON, use its JSON library. If people edit the file, check it before it's saved to the repository:

```bash
python3 -m json.tool config.json > /dev/null
```

That prints nothing when the file is fine and exits with an error when it isn't, so it works as a commit hook or a build step.

If the error points at the very first character, it's a different problem. You've probably received an HTML page instead of JSON, and [this guide to position 0 errors](/blog/unexpected-token-in-json-at-position-0/) covers it.
