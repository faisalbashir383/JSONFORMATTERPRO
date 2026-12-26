---
draft: "true"
title: "Swagger UI Not Displaying? Work Through These Fixes"
category: "API Guides"
excerpt: "A blank page, a parser error or an endless Failed to fetch. Each one has its own causes, so start with what you see and go straight to the fix."
meta_description: "Swagger UI blank or not loading? Fix failed to fetch, CORS, parser errors, missing endpoints and wrong paths behind a proxy, step by step."
tags: "Swagger, OpenAPI, Debugging, APIs"
published_at: "2026-12-26T09:00:00+00:00"
author_name: "Faisal Ahmad"
---
<!-- FAISAL: mention the framework you use and which of these you've run into. Delete this line before publishing. -->
"Swagger isn't working" can mean four different things. Find the one that matches your screen and skip the rest.

## First, open the spec by itself

Swagger UI is only a viewer. It loads a JSON or YAML file and draws it. So before you look at the viewer, open that file directly in your browser. Common addresses are:

| Framework | Spec address |
|---|---|
| FastAPI | `/openapi.json` |
| Spring Boot with springdoc | `/v3/api-docs` |
| ASP.NET Core with Swashbuckle | `/swagger/v1/swagger.json` |
| NestJS | The docs path with `-json` at the end, such as `/api-json` |

If you get a 404, a login page or a server error, the viewer isn't the problem. Fix that address first. If you do get a spec, carry on.

## "Failed to fetch" or "Failed to load API definition"

The viewer couldn't download the spec. Press F12, open the **Console** and look at the message there. It's more exact than the one on the page.

**It mentions CORS.** The spec is on a different site or port from the viewer, and the server isn't allowing it. `localhost:3000` and `localhost:8080` count as different. Add the header on the server that hosts the spec:

```
Access-Control-Allow-Origin: https://docs.example.com
```

You can see what it sends now with the [CORS Checker](/cors-checker/).

**It mentions mixed content.** The docs are on `https://` and the spec is on `http://`, and browsers block that. Serve both over HTTPS.

**It's a 404 with a strange path.** This usually means the app is behind a proxy that adds something to the address. Your app thinks it lives at `/`, while visitors use `/orders-service/`. The app has to be told. In FastAPI:

```python
app = FastAPI(root_path="/orders-service")
```

In ASP.NET Core, use a relative address in the UI settings, `v1/swagger.json` instead of `/swagger/v1/swagger.json`.

## A completely blank page

The viewer's own files didn't load, or a script stopped. Look in the Console again:

- **Refused to load the script.** Your Content Security Policy is blocking it. This often starts right after somebody adds security headers. Swagger UI needs its script and style files allowed, and some setups use an inline script as well.
- **404 for `swagger-ui-bundle.js`.** The static files weren't deployed, or the path to them is wrong. It's common when it works on your computer and not in Docker.
- **`SwaggerUIBundle is not defined`.** Your setup code runs before the library has loaded. Put the library's script tag first.

If the console is empty, reload with `Ctrl+Shift+R` to skip the browser's saved copy, then try a private window without extensions.

## "Unable to render this definition"

The file loaded, and Swagger UI doesn't recognise it. The full message asks for a valid version field. The first line has to be one of these:

```yaml
swagger: "2.0"
```

```yaml
openapi: 3.0.3
```

Check three things. The field exists and is spelled correctly. In version 2.0 the number is in quotes, because YAML would otherwise read it as a number instead of text. And if the file says `openapi: 3.1.0`, your copy of Swagger UI is version 5 or later, since older ones can't show 3.1.

## It loads, but endpoints or models are missing

**A list of errors at the top.** "Could not resolve reference" means a `$ref` points to something that isn't there. The names are case-sensitive, so `#/components/schemas/book` won't find `Book`. References to other files don't work if only the main file was uploaded.

**No endpoints at all, and no errors.** The spec's `paths` section is probably empty. Your framework didn't find your routes. In FastAPI, the router may not be included with `app.include_router()`. In Spring, the controllers may be outside the scanned package. In Express with `swagger-jsdoc`, the `apis` setting is a file pattern relative to where you **start** the app, so it can work in one folder and find nothing in another.

**One endpoint has swallowed the next.** That's YAML indentation. Paths start two spaces in, methods four:

```yaml
paths:
  /books:
    get:
      summary: List books
  /authors:
    get:
      summary: List authors
```

A [YAML formatter](/yaml-formatter/) shows quickly where the structure goes wrong.

## The docs work but "Try it out" doesn't

Now the viewer is fine, and the request to your API is failing. Look at the address in the **Request URL** box.

- **It's the wrong server.** Set `servers` in the spec. Without it, Swagger UI sends requests to the site the docs are on.
- **CORS again.** The API needs to allow the docs site, and for requests with a token it also needs `Access-Control-Allow-Headers: Authorization, Content-Type`.
- **401 on everything.** Click **Authorize** first. If that button isn't there, the spec has no `securitySchemes`.

To find out whether the API or the browser is to blame, copy the curl command that Swagger UI shows and run it in a terminal. If curl works and the browser doesn't, it's CORS.

## Still stuck?

Paste the spec into a different viewer. If it displays in our [online Swagger Viewer](/swagger-viewer/), your file is good and the fault is in your own setup. If it fails there too, the problem is in the file. Either way you've cut the search in half.
