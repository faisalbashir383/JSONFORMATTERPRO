---
draft: "true"
title: "Can You Put Comments in JSON? No, but Here's What to Do"
category: "JSON Guides"
excerpt: "JSON has no comments, and adding one breaks the file. These are the workarounds people use, which ones are safe, and which popular files already allow comments."
meta_description: "JSON doesn't allow comments. Learn the safe alternatives: JSONC, JSON5, a _comment key or YAML, plus how to strip comments before parsing."
tags: "JSON, Configuration, JavaScript"
published_at: "2026-12-26T09:00:00+00:00"
author_name: "Faisal Ahmad"
---
<!-- FAISAL: mention how you leave notes for yourself in config files. Delete this line before publishing. -->
You want to leave a note in a config file, so you write this:

```
{
  // 8080 is taken by the old billing service
  "port": 8081
}
```

And the program that reads it stops with an error. JSON has no comments of any kind. Not `//`, not `/* */`, not `#`.

In Node and Chrome the message is `Expected property name or '}' in JSON at position 4 (line 2 column 3)`. If the comment comes after a value, you get `Expected ',' or '}' after property value` instead. Neither one mentions comments, which is why this can take a while to spot.

## Why JSON left them out

JSON started with comments and lost them. Douglas Crockford, who defined the format, removed them after seeing people use comments to hold instructions for parsers. That would have led to files that meant different things to different programs. The standard, RFC 8259, still has no comments.

It makes sense for data sent between programs. It's annoying for config files, which people read and edit. So there are several ways around it.

## First check: does your file already allow them?

Several well-known files use a relaxed version called JSONC, "JSON with comments", even though they end in `.json`:

| File | Comments? |
|---|---|
| `tsconfig.json` | Yes |
| VS Code `settings.json`, `launch.json`, `tasks.json` | Yes |
| `.eslintrc.json` (older ESLint setups) | Yes |
| `package.json` | No |
| `composer.json` | No |
| Anything you send to an API | No |

If VS Code underlines a comment in a file that you know allows them, click "JSON" in the bottom right corner and choose "JSON with Comments".

## Option 1: a key that holds the comment

```json
{
  "_comment": "8080 is taken by the old billing service",
  "port": 8081
}
```

This is valid JSON everywhere, so it's the option to use when you can't change the program that reads the file. There are two things to watch for:

- **Use each key once per object.** Two `_comment` keys in the same object are accepted by most parsers, but only the last one survives. If a tool rewrites the file, the first note is gone.
- **Strict programs may reject unknown keys.** If the file is checked against a schema with `"additionalProperties": false`, your note will fail validation.

npm is a useful special case. It ignores a key named `//` at the top level of `package.json`, so people use that for notes.

## Option 2: JSONC or JSON5

If you control the code that reads the file, use a parser that understands comments:

```javascript
import { readFileSync } from 'node:fs';
import { parse } from 'jsonc-parser';

const errors = [];
const config = parse(readFileSync('config.jsonc', 'utf8'), errors, { allowTrailingComma: true });
if (errors.length) throw new Error('config.jsonc is not valid');
```

Don't skip the `errors` check. This parser tries to recover from mistakes, so without it a broken file gives you a half-filled object instead of an error.

JSON5 goes further, with unquoted keys and single quotes as well. Whichever you choose, name the file `.jsonc` or `.json5`, so nobody feeds it to a strict parser by accident.

## Option 3: strip the comments first

If the file has to be read by a program that only takes strict JSON, keep the commented version as your source and create the clean one from it:

```javascript
import strip from 'strip-json-comments';
const clean = strip(source, { trailingCommas: true });
```

Don't write your own regular expression for this. The obvious one, which removes everything after `//`, will also cut `"https://example.com"` down to `"https:`.

## Option 4: a different format

If people edit the file often and the notes matter, JSON may be the wrong choice. YAML and TOML both have `#` comments. We've compared [JSON and YAML for config files](/blog/json-vs-yaml-config-files/), including the surprises YAML brings with it.

## Option 5: put the explanation somewhere else

For a file that's shared by a team, the best comment is often outside the file. A JSON Schema can hold a `description` for every setting, and VS Code shows it when you hover over the key. That way the explanation turns up exactly when somebody is about to change the value, and a wrong value gets underlined too. A short README next to the file is a good second choice.

## So which one?

- A program you can't change: use a `_comment` key.
- Your own Node project: use JSONC with `jsonc-parser`.
- A file that people edit every day: think about YAML or TOML.
- An API request: leave the comment out and document the field.

If somebody has already sent you a file full of comments and you just need the data, paste it into our [JSON Formatter](/). It shows the line of the first one, and once they're gone it will format the rest.
