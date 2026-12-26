## What the result means

- **Valid certificate**: the site answered over HTTPS and its certificate is trusted. You also see who issued it, the dates it covers and the domain names on it.
- **Expiring soon**: 30 days or less are left. If renewal is automatic, it should have happened by now, so go and check.
- **Invalid certificate**: the secure connection failed. The certificate may have expired, be self-signed or belong to a different domain, or the site may not offer HTTPS at all.

Results are kept for up to six hours. If you've just replaced a certificate, you may see the old answer for a while.

## Where the details come from

This tool makes a real HTTPS request to the site to see if its certificate is trusted. The names and dates come from Certificate Transparency logs, the public record that browsers expect certificate authorities to write every new certificate to.

That has one side effect. If a certificate was issued today but isn't installed yet, the log already lists it. To see exactly what your server is sending right now, ask the server:

```bash
openssl s_client -connect example.com:443 -servername example.com </dev/null 2>/dev/null \
  | openssl x509 -noout -subject -issuer -dates
```

## Why does it work on my laptop but fail elsewhere?

This is the classic certificate puzzle, and the answer is nearly always a **missing intermediate certificate**. Your certificate is signed by an intermediate, which is signed by a root that devices already trust. The server has to send the first two. Many desktop browsers can find a missing intermediate by themselves, while `curl`, many API clients and some phones can't.

With Let's Encrypt, point your web server at `fullchain.pem`, not `cert.pem`:

```nginx
ssl_certificate     /etc/letsencrypt/live/example.com/fullchain.pem;
ssl_certificate_key /etc/letsencrypt/live/example.com/privkey.pem;
```

## Fixing other common errors

**The name doesn't match.** The certificate has to list the exact host name. One for `example.com` doesn't cover `www.example.com` unless both are on it. A wildcard for `*.example.com` covers `shop.example.com`, but not `example.com` itself or `a.shop.example.com`.

**You renewed, but visitors still see the old one.** The web server is holding the old file in memory. Reload it, for example with `sudo systemctl reload nginx`. If the site is behind a CDN or a load balancer, the certificate visitors see is the one installed there.

**It expired although renewal is automatic.** Run `sudo certbot renew --dry-run` and read the error. Often port 80 is closed, or the domain now points to a different server, so the certificate authority can't confirm you own it.

## Certificates are getting shorter

The industry has agreed to cut the maximum life of a public certificate in steps: 200 days since March 2026, 100 days from March 2027 and 47 days from March 2029. Renewing by hand once a year is no longer possible, so if any of your certificates are still replaced manually, set up automatic renewal now.
