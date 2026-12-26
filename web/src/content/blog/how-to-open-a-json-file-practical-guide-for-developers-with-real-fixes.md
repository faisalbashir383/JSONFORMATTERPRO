---
draft: "true"
title: "How to Open a JSON File on Windows, Mac, Phone or Online"
category: "JSON Guides"
excerpt: "A JSON file is plain text, so you already have something that opens it. Here's the easiest way on each device, and how to turn it into a table you can read."
meta_description: "Open a JSON file on Windows, Mac, iPhone, Android or in your browser, make it readable, handle very large files and get it into Excel."
tags: "JSON, Beginners, Excel"
published_at: "2026-12-26T09:00:00+00:00"
author_name: "Faisal Ahmad"
---
<!-- FAISAL: add a line on what people usually send you JSON files for. Delete this line before publishing. -->
Somebody sent you a file that ends in `.json`, or you downloaded your data from an app, and your computer doesn't know what to do with it. The good news is that it's only text. You don't need to buy or install anything.

## The quickest way

Drag the file into a browser window. Chrome, Edge and Firefox all open it. Firefox shows it as a neat tree you can fold and search. Chrome and Edge show the plain text, with a "Pretty-print" checkbox at the top that spaces it out.

If you want to fold sections in any browser, open the file in our [JSON Viewer](/json-viewer/). It's read on your own device and isn't uploaded.

## On your device

**Windows.** Right-click the file, choose **Open with**, then **Notepad**. To make that permanent, pick **Choose another app**, select Notepad and click **Always**.

**Mac.** Right-click, choose **Open With**, then **TextEdit**. If you only want a quick look, select the file and press the space bar.

**iPhone and iPad.** Tap the file in the Files app and it shows as text. If it's all on one line, share it to your computer or open an online viewer in Safari and choose the file there.

**Android.** Most file managers ask which app to use. Choose a text viewer or your browser. If nothing is offered, open an online viewer in Chrome and pick the file from there.

**If you'll do this often,** install [Visual Studio Code](https://code.visualstudio.com/). It's free, it colours the text, and `Shift+Alt+F` on Windows or `Shift+Option+F` on a Mac tidies up the whole file.

One warning: if you're going to edit the file on a Mac, don't use TextEdit with its normal settings. It can swap straight quotes for curly ones, and that breaks JSON.

## Making sense of what you see

Files made by programs are often squeezed onto one long line. Paste the text into the [JSON Formatter](/) and it's laid out like this:

```json
{
  "customer": "Asha Rao",
  "paid": true,
  "items": [
    { "name": "Mug", "price": 12.5 },
    { "name": "Tea", "price": 6 }
  ]
}
```

There are only a few things to know:

- A name on the left of a colon, a value on the right.
- `{ }` holds one thing and its details. Here it's an order.
- `[ ]` holds a list. This order has two items.
- `true` and `false` mean yes and no. `null` means there's no value.

## Opening it in Excel

If the file is a list of similar things, a spreadsheet is much easier to read. In Excel for Windows:

1. Go to **Data**, **Get Data**, **From File**, **From JSON**, and choose your file.
2. A new window opens. Click **To Table**, then **OK**.
3. Click the small icon with two arrows in the column's header and choose the fields you want.
4. Click **Close & Load**.

If a column says `[Record]` or `[List]`, there's more data inside it. Click the two arrows on that column as well.

Google Sheets can't open JSON files directly. Load the file in Excel first and save it as CSV, or ask whoever sent it for a CSV.

## If it won't open

**It opens in the wrong app.** That app has claimed `.json` files. Use **Open with** as described above.

**The viewer says it's invalid.** The file may be incomplete, so download it again. If it still fails, the error tells you the line. A missing bracket at the very end nearly always means the download was cut off.

**It has several `{ }` blocks with no commas between them.** That's a related format called JSON Lines, with one record on each line. Its files often end in `.jsonl`. It isn't broken, but a normal JSON viewer will only accept one line at a time.

**It's strange symbols from start to finish.** Then it isn't text. It may be a compressed file with the wrong name. Try renaming a copy so it ends in `.zip` or `.gz` and opening that.

**The file is huge.** Browsers and Notepad get slow with files over about 50 to 100 MB. VS Code copes better. For files bigger than that, look at the beginning only. On a Mac, open Terminal and run:

```bash
head -c 2000 big-file.json
```

## Is it safe to open?

Yes, in a text editor or a viewer. JSON holds data and can't run anything by itself. Do check the full name, though. A file called `invoice.json.exe` is a program and not JSON, and Windows hides the last part unless you turn on **File name extensions** in File Explorer's View menu.

The bigger risk is what's inside. Data exports can contain your messages, addresses and sign-in tokens, so think before you forward one or paste it into a website you don't know.
