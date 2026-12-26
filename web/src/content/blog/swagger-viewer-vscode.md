---
draft: "true"
title: "How to Preview Swagger and OpenAPI Files in VS Code"
category: "API Guides"
excerpt: "Set up a live Swagger preview next to your YAML file, find the shortcut, split big specs into files, and know when a different viewer is the better choice."
meta_description: "Preview Swagger and OpenAPI files in VS Code with the Swagger Viewer extension: setup, the Shift+Alt+P shortcut, settings and common fixes."
tags: "Swagger, OpenAPI, VS Code, APIs"
published_at: "2026-12-26T09:00:00+00:00"
author_name: "Faisal Ahmad"
---
<!-- FAISAL: add a screenshot of your own VS Code with a preview open, and say whether you prefer the tab or the browser. Delete this line before publishing. -->
Editing an OpenAPI file without a preview is slow. You change an indent, push the file, open the docs, and find out you've moved a whole endpoint. With a preview beside the editor you see it as you type.

## Setting it up

1. Open the Extensions panel with `Ctrl+Shift+X`, or `Cmd+Shift+X` on a Mac.
2. Search for **Swagger Viewer** and install the one published by **Arjun G**. Several extensions have similar names.
3. Open your `openapi.yaml` or `swagger.json`.
4. Press `Shift+Alt+P`. On a Mac that's `Shift+Option+P`.

The preview opens in a tab. Drag it to the right-hand side so the file and the docs are next to each other. It updates while you edit.

If the shortcut does nothing, click inside the file first, because it only works when the text editor has the focus. You can also open the Command Palette with `Ctrl+Shift+P` and run **Preview Swagger**. There's a second command, **Preview Swagger from URL**, for a spec that's already online.

## A small file to test with

If you aren't sure whether the extension or your file is the problem, try this one:

```yaml
openapi: 3.0.3
info:
  title: Bookshop API
  version: 1.0.0
paths:
  /books/{id}:
    get:
      summary: Get one book
      parameters:
        - name: id
          in: path
          required: true
          schema:
            type: integer
      responses:
        '200':
          description: The book
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/Book'
components:
  schemas:
    Book:
      type: object
      required: [id, title]
      properties:
        id:
          type: integer
        title:
          type: string
          example: The Left Hand of Darkness
```

If this shows up and your file doesn't, the problem is in your file.

## Settings worth changing

Open the settings and search for `swaggerViewer`, or add these to `settings.json`:

```json
{
  "swaggerViewer.previewInBrowser": true,
  "swaggerViewer.defaultPort": 18512
}
```

`previewInBrowser` opens the docs in your normal browser instead of a VS Code tab. That gives you the browser's developer tools and more room on a second screen. The port only matters if something else on your computer already uses 18512. There's also `swaggerViewer.zoomLevel` if the text in the tab is too small.

## Splitting a large spec into files

Specs grow quickly, and a 3,000-line YAML file is hard to work in. You can move parts into their own files and point to them:

```yaml
components:
  schemas:
    Book:
      $ref: './schemas/book.yaml'
```

The path is relative to the file that contains the `$ref`. Many other tools want a single file, so join them again before you publish. The Redocly command line tool does that:

```bash
npx @redocly/cli bundle openapi.yaml -o dist/openapi.yaml
```

## Preview isn't the same as checking

A preview can look fine while the spec has mistakes, because the viewer shows what it can and skips the rest. Add a linter to catch missing descriptions, unused schemas and wrong types:

```bash
npx @redocly/cli lint openapi.yaml
```

Run it in your build as well. It's quicker to fix a broken `$ref` there than after the people who use your API have found it.

For help while typing, add Red Hat's **YAML** extension. It marks bad indentation straight away, and bad indentation causes most broken specs.

## When to use something else

VS Code is the right place while you're writing. For other jobs there are easier ways:

- **A quick look at a file someone sent you.** Paste it into our [online Swagger Viewer](/swagger-viewer/). There's nothing to install.
- **Showing it to people who don't write code.** The [ReDoc Viewer](/redoc-viewer/) gives a clean page that's easier to read than the Swagger layout.
- **Working on it with a team.** Publish the docs from your build, so everybody sees the same version instead of whatever is on your laptop.

If the preview opens but stays blank, or "Try it out" fails, go through [why Swagger isn't displaying](/blog/swagger-viewer-not-displaying/).
