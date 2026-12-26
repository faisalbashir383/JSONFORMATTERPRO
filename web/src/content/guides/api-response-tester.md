## Try it in a minute

1. Keep the method on **GET** and paste `https://jsonformatterspro.com/api/dummy-json/users/?count=2` as the address.
2. Click **Send**. You'll see the status, the time it took, the size and the JSON body.
3. Open the **cURL** tab to get the same request as a command you can run in a terminal or send to a teammate.

For a POST request, switch the method, open **Body**, choose JSON and type the data. For a protected API, fill in the **Auth** tab instead of writing the `Authorization` header by hand.

## Why a request fails here but works in Postman

This is the most common surprise, and it's usually **CORS**. The request goes straight from your browser to the API, and browsers only let a page read a response if the API allows that page's site. Postman and curl aren't web pages, so the rule doesn't apply to them.

When that happens there's no status code, just a network error, and the API may well have received the request. You have three options:

- Copy the command from the **cURL** tab and run it in a terminal.
- If it's your API, allow the site that needs it with the `Access-Control-Allow-Origin` header. The [CORS Checker](/cors-checker/) shows what your server sends now.
- If it's someone else's API, call it from your own server instead of the browser.

Two other causes look the same. This page uses HTTPS, so the browser blocks calls to plain `http://` addresses other than your own machine. And an address that only exists on your company network won't load unless you're connected to it.

## What the status code is telling you

| Code | Meaning | What to check first |
|---|---|---|
| 200, 201, 204 | It worked. 204 has no body on purpose. | Nothing |
| 301, 302 | The address moved. The browser follows it for you. | Use the final address in your code |
| 400, 422 | The server didn't accept your data | Field names, missing fields, invalid JSON |
| 401 | It doesn't know who you are | Missing or expired token, or a missing `Bearer ` before it |
| 403 | It knows who you are and says no | The permissions on your key or account |
| 404 | Nothing at that address | Typos, the API version, a trailing slash |
| 405 | Wrong method | GET where the API expects POST, or the reverse |
| 415 | Wrong content type | Send `Content-Type: application/json` |
| 429 | Too many requests | Wait, then look for a `Retry-After` header |
| 500, 502, 503 | The problem is on the server | Try again later, or read the server's logs |

A 200 doesn't always mean success. Some APIs return 200 with an `"error"` field in the body, so read the response as well as the number.

## Is it safe to use real keys?

The request is sent from your browser directly to the API, and it doesn't pass through our server. Even so, use a test key when there is one, especially on a shared computer. Be careful with the cURL tab too: the command includes your token, so remove it before you paste the command into a chat or a ticket.

If the response comes back as one long line, paste it into the [JSON Formatter](/). If you don't have an API to test yet, make one with the [Mock API Generator](/mock-api/).
