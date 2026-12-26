---
draft: "true"
title: "Unexpected End of JSON Input: Causes and Fixes"
category: "JSON Guides"
excerpt: "This error means the parser ran out of text before the JSON was finished. Either the response was empty or it was cut off, and there's a quick way to tell which."
meta_description: "Fix 'Unexpected end of JSON input'. Find out if your response was empty or cut off, then fix the cause in fetch, Express, serverless code or files."
tags: "JSON, Debugging, JavaScript, APIs"
published_at: "2026-12-26T09:00:00+00:00"
author_name: "Faisal Ahmad"
---
<!-- FAISAL: add the cause you've met most often in your own projects. Delete this line before publishing. -->
```
SyntaxError: Unexpected end of JSON input
```

Most JSON errors say something is wrong with a character. This one says there weren't enough of them. The parser was still expecting more when the text ran out.

That leaves two possibilities. You got **nothing**, or you got **part of it**.

## Find out which one you have

Read the response as text before you parse it:

```javascript
const res = await fetch('/api/orders');
const text = await res.text();

console.log(res.status, text.length);
console.log(JSON.stringify(text.slice(-80)));
```

If the length is `0`, the response was empty. If it isn't, look at the last 80 characters. Complete JSON ends with `}` or `]`. Yours will stop in the middle of something.

You may also see a different message for a cut-off response. Modern Node and Chrome describe exactly where it stopped:

| Text that was received | Message |
|---|---|
| Nothing at all | `Unexpected end of JSON input` |
| `{"users": [` | `Unexpected end of JSON input` |
| `{"users": [{"id": 1}` | `Expected ',' or ']' after array element` |
| `{"users": [{"id": 1, "name": "As` | `Unterminated string in JSON` |

They're all the same problem.

## If the response was empty

**The server meant it.** A `204 No Content` reply has no body, and neither do many DELETE and PUT endpoints. Calling `res.json()` on it throws this error even though the request worked. Handle it on purpose:

```javascript
async function readJson(res) {
  const text = await res.text();
  return text ? JSON.parse(text) : null;
}
```

**The server forgot to answer.** In Express, for example, an error handler that calls `res.status(500).end()` sends a status and no body. Send some JSON with it, so the front end has something to read:

```javascript
res.status(500).json({ error: 'Could not load orders' });
```

**The request used `mode: 'no-cors'`.** People add that to silence a CORS error. It hides the error by hiding the response, so the body is always empty. Remove it and fix the CORS headers on the server. The [CORS Checker](/cors-checker/) shows what the server is sending.

**You already read the body.** A response can only be read once. Usually a second read gives you `body stream already read`, but some wrappers and middleware return an empty string instead. If a logging function runs before your code, check that it uses `res.clone()`.

**An empty file or an empty value.** `JSON.parse('')` fails in the same way. It happens with a file that was created but never written to, and with a saved value in `localStorage` that was set to an empty string.

## If the response was cut off

**The request body, on the server.** Reading an incoming request in plain Node gives you the data in pieces. Parsing the first piece works in testing, when the bodies are small, and fails when somebody sends a big one:

```javascript
// wrong: parses each piece by itself
req.on('data', chunk => JSON.parse(chunk));

// right: wait for all of it
let body = '';
req.setEncoding('utf8');
req.on('data', chunk => { body += chunk; });
req.on('end', () => { const data = JSON.parse(body); });
```

**A streamed response.** The same mistake turns up when reading replies from AI APIs, which arrive as a series of small events. One network chunk can hold half an event. Collect the text, split it on line breaks, and keep the last unfinished line for the next round.

**A `Content-Length` that's too small.** If the code sets this header itself with `body.length`, it counts characters, while the header needs bytes. One accented letter or emoji makes the number too low, and the receiver stops early. Use `Buffer.byteLength(body)`, or don't set the header and let the server work it out.

**A database column that's too short.** JSON saved in a `VARCHAR(255)` column may be cut at 255 characters without a warning, depending on the database and its settings. If your broken text is always the same length, this is why. Use a `JSON` or `TEXT` column.

**A file read while it's being written.** If one process saves a file while another reads it, the reader can catch it half done. Write to a temporary file and rename it when it's finished:

```javascript
await fs.writeFile('data.json.tmp', JSON.stringify(data));
await fs.rename('data.json.tmp', 'data.json');
```

**A limit on the way.** Proxies, serverless platforms and log viewers all have a maximum size. When large responses fail and small ones work, compare the length you received with the limits of whatever sits in between.

## Python's version

Python says `Expecting value: line 1 column 1 (char 0)` for an empty string. For text that was cut off, you'll see `Unterminated string starting at` or `Expecting ',' delimiter`, with a position close to the end. Compare that position with `len(text)`. If they're nearly equal, the text was cut off.

## Before you add a try/catch

Wrapping the parse in `try/catch` and returning an empty object makes the message go away, and it leaves you with a page that shows no orders and no reason why. Catch the error if you like, but log the status, the length and the last few characters. Next time you'll know in seconds whether it was empty or cut off.

If the error mentions a character at position 0, such as `Unexpected token '<'`, you did get a full response, and it was HTML. That's covered in [Unexpected Token in JSON at Position 0](/blog/unexpected-token-in-json-at-position-0/).
