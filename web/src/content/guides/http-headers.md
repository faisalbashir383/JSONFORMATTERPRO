## Where to get the headers

**From the command line.** This prints the response headers and throws away the page:

```bash
curl -s -o /dev/null -D - https://example.com
```

`curl -I` is shorter, but it sends a HEAD request, and some servers answer that differently from a normal visit.

**From your browser.** Open the developer tools with F12, go to **Network**, reload the page and click the first request. Copy the block under **Response Headers**.

Paste the result above and click **Parse Headers**. The headers are sorted into groups with a short explanation of each, and **Copy JSON** gives you the list as JSON. It runs in your browser, but remove `Set-Cookie` and `Authorization` values before you share the output with anyone, because they can let someone into your account.

## Reading the result: is this page cached?

Look at these three together:

```
Cache-Control: public, max-age=3600
Age: 1200
ETag: "abc123"
```

The response may be reused for 3,600 seconds and is already 1,200 seconds old, so it has 40 minutes left. After that the browser sends the `ETag` back and asks if anything changed. If not, the server replies `304 Not Modified` without sending the page again.

Two values are easy to mix up. `no-store` means don't keep a copy at all, which is right for bank statements. `no-cache` means keep a copy but check with the server before using it, which is right for most HTML pages.

## A sensible set of security headers

```
Strict-Transport-Security: max-age=31536000; includeSubDomains
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
Content-Security-Policy: default-src 'self'; frame-ancestors 'none'
```

The middle two are safe to add almost anywhere. Take care with the others:

- **Strict-Transport-Security** tells browsers to refuse plain HTTP for a year. If any subdomain still needs HTTP, it will stop working, so begin with `max-age=300` and raise it once you're sure.
- **Content-Security-Policy** will probably break something the first time, such as analytics, fonts or inline scripts. Send it as `Content-Security-Policy-Report-Only` first. The browser then lists what it would have blocked without blocking anything.

`frame-ancestors` is the modern replacement for `X-Frame-Options`, and there's no harm in sending both. You can drop `X-XSS-Protection`, because current browsers ignore it.

## Common problems

**A header shows up twice.** Usually your app and your web server both set it. Two different `Access-Control-Allow-Origin` values make the browser reject the response, so remove one. The [CORS Checker](/cors-checker/) shows what a site returns.

**JSON opens as plain text or downloads as a file.** Check `Content-Type`. It should be `application/json`.

**Your new header isn't there.** A CDN may be serving a saved copy from before the change. Clear its cache and check whether `Age` goes back to a small number. In Nginx, also check whether an inner `location` block has its own `add_header` line, because that cancels the ones set outside it.
