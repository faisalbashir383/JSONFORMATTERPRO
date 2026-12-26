## How to use the Markdown preview

Type or paste Markdown on the left and the formatted page appears on the right as you type. **Sample** loads a short document with a heading, a list, a code block and a table, which is a quick way to see what's supported. **Copy HTML** copies the finished HTML, ready to paste into a CMS, an email template or a static page.

The preview uses GitHub Flavored Markdown, so tables, strikethrough and fenced code blocks work. Your text stays in the browser and isn't saved, so copy your work out before you close the tab.

## Markdown cheat sheet

| You type | You get |
|---|---|
| `# Title` to `###### Title` | Headings, level 1 to 6 |
| `**bold**` and `*italic*` | **bold** and *italic* |
| `~~old price~~` | ~~old price~~ |
| `[our formatter](https://example.com)` | A link |
| `![Alt text](photo.png)` | An image |
| `- item` or `1. item` | A bulleted or numbered list |
| `> quoted text` | A block quote |
| `---` on its own line | A horizontal rule |

For a code block, put three backticks on the line before and after it, and name the language after the first three:

~~~
```json
{ "name": "Asha", "active": true }
```
~~~

## Why your Markdown looks wrong

**A list shows up as one paragraph.** Some Markdown parsers need a blank line between a paragraph and the list that follows it. Add one and the list works everywhere.

**A heading shows a literal `#`.** There has to be a space after the hash: `# Title`, not `#Title`.

**A table shows as plain text.** The second row, the one made of dashes, is what makes it a table. It needs the same number of columns as the header row.

**Nested items come out flat.** Indent the inner list to line up with the text of the item above it. That's two spaces under `- item` and three under `1. item`.

**Underscores turn into italics.** Wrap file names and variables like `user_first_name` in backticks, or put a backslash before the underscore.

## Will it look the same on GitHub?

Mostly, with one difference worth knowing. This preview turns every line break into a new line, the way GitHub comments and issues do. In a README file, GitHub joins single line breaks into one paragraph. If your README has lines that must stay apart, leave a blank line between them or end the first line with a backslash.

GitHub also adds its own features, such as `@mentions`, issue links, task list checkboxes you can click and `> [!NOTE]` boxes. Those only work on GitHub.
