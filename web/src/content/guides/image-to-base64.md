## Which output should I copy?

| Output | Use it for |
|---|---|
| Data URI | Anywhere that takes an image address, including `src` and JSON fields that expect a full URI |
| Raw Base64 | APIs that ask for the file's content only and get the type from another field |
| CSS background | Pasting straight into a stylesheet |
| HTML `<img>` | Pasting straight into a page |

If an API rejects your image, this is the first thing to check. Many want the raw string and fail on the `data:image/png;base64,` prefix, and others fail without it.

Your image is read by the browser and isn't uploaded.

## When it's worth doing, and when it isn't

Base64 turns every 3 bytes into 4 characters, so the result is about 33% bigger than the file. A 3 KB icon becomes 4 KB, which is nothing. A 600 KB photo becomes 800 KB of text sitting inside your HTML.

The size isn't the only cost. An image inside a page or stylesheet can't be cached by itself, loaded later when the reader scrolls, or swapped for a smaller version on phones. So:

- **Good fit:** icons under about 4 KB, single-file HTML reports, images inside a JSON request, small placeholders shown while the real picture loads.
- **Bad fit:** photos, anything used on several pages, and anything large in your CSS, because the browser has to download the whole stylesheet before it can draw the page.

For SVG icons, skip Base64 if you can. SVG is already text, so pasting the `<svg>` into your HTML is smaller and lets you change its colour with CSS.

## A warning about email

Embedding images in HTML emails this way is a popular idea that doesn't work well. Gmail and several versions of Outlook don't show data URI images, so readers see a blank space. Host the image and link to it, or attach it and reference it with a `cid:` address.

## Doing it in code

```javascript
// Browser: turn a chosen file into a data URI
const reader = new FileReader();
reader.onload = () => console.log(reader.result);
reader.readAsDataURL(fileInput.files[0]);
```

```python
import base64

with open("logo.png", "rb") as f:
    encoded = base64.b64encode(f.read()).decode("ascii")

data_uri = f"data:image/png;base64,{encoded}"
```

On the command line, `base64 -i logo.png` works on a Mac and `base64 -w 0 logo.png` on Linux. The `-w 0` matters: without it Linux adds a line break every 76 characters, which breaks a data URI in JSON.

## If the image doesn't show

- The type in the prefix should match the file. An SVG needs `image/svg+xml`, not `image/svg`.
- Check that the end wasn't cut off when you copied it. Some editors and database columns limit the length of a line or field.
- Look for line breaks or spaces inside the string.
- If only your live site fails, its Content Security Policy may be blocking it. `img-src` has to include `data:`.

To go the other way, or to encode text instead of a picture, use the [Base64 encoder and decoder](/base64/).
