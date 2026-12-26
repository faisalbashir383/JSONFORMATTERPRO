## Which mode do I need?

This is the one decision that matters, and it's where most encoding bugs come from.

- **You have a whole URL** with spaces or accented letters in it: leave "Encode all characters" off. The tool keeps `:`, `/`, `?`, `&` and `=` as they are, so the link still works.
- **You have a single value** that will go inside a URL: turn "Encode all characters" on. Now `&`, `=`, `/` and `?` are encoded too, so they can't be mistaken for part of the URL.

Take a search for `salt & pepper`:

| Input | Mode | Result |
|---|---|---|
| `https://example.com/search?q=salt & pepper` | Whole URL | `https://example.com/search?q=salt%20&%20pepper` |
| `salt & pepper` | All characters | `salt%20%26%20pepper` |

The first result looks fine and is wrong. The server reads the bare `&` as the start of a new parameter, so it searches for "salt" only. Encode the value by itself, then add it to the URL.

If you change an option after typing, click **Convert** to apply it.

## The same thing in code

```javascript
const q = encodeURIComponent('salt & pepper');   // salt%20%26%20pepper
encodeURI('https://example.com/my file.pdf');    // https://example.com/my%20file.pdf

// Usually the best choice: it encodes each value for you
const url = new URL('https://example.com/search');
url.searchParams.set('q', 'salt & pepper');
url.toString();   // https://example.com/search?q=salt+%26+pepper
```

```python
from urllib.parse import quote, urlencode

quote("salt & pepper")               # salt%20%26%20pepper
quote("a/b", safe="")                # a%2Fb  (by default quote keeps the slash)
urlencode({"q": "salt & pepper"})    # q=salt+%26+pepper
```

## Is a space %20 or +?

Both exist. `%20` is correct anywhere in a URL. `+` means a space only in the query string, the part after `?`, because that's how HTML forms send their data. In a path, `+` is just a plus sign. When you're not sure, use `%20`.

The decoder here treats `+` as a space. If you're decoding something where the plus signs are real, such as a phone number, check them afterwards. A real plus sign in a query string should have been written as `%2B`.

## Fixing common problems

**`%2520` in the URL.** It was encoded twice. The first pass turned a space into `%20`, and the second turned the `%` into `%25`. Find the extra step in your code and remove it.

**"URI malformed" when decoding.** There's a `%` that isn't followed by two hex digits, like `100%` typed as plain text. A literal percent sign has to be written as `%25`.

**Accented letters come out as `Ã©`.** The text was encoded as UTF-8 and decoded as Latin-1. `é` is `%C3%A9` in UTF-8, which is what browsers and this tool use.
