## Checking a DNS change

You've edited a record and want to know if it's live. Look the domain up here. The answer comes from Cloudflare's public DNS, so it's a view from outside your own network, without whatever your computer or router has remembered.

If you still see the old value, the record's TTL is probably the reason. TTL is how long, in seconds, other servers may keep the answer. With a TTL of 3600, the old value can live on for up to an hour after you change it. No amount of refreshing speeds that up.

**Planning a move?** Lower the TTL to 300 at least a day before. Make the change, check it, then raise the TTL again.

To compare what different servers say, ask them directly:

```bash
dig example.com A +short                      # your usual DNS server
dig @1.1.1.1 example.com A +short             # Cloudflare
dig @8.8.8.8 example.com A +short             # Google
dig @ns1.yourdns.com example.com A +short     # your own nameserver, always current
```

If your own nameserver has the new value and the others don't, just wait. If it has the old value, the change wasn't saved, or you edited it at a company that no longer runs your DNS. The **NS** records in the result show who does.

## Email problems you can spot here

**No mail arrives.** Look at the MX records. They should name your email provider's servers and nobody else's. An old MX record left over from a previous provider will quietly take some of your mail. The lowest number is tried first.

**Your mail goes to spam.** Check three TXT records:

| Record | Where to look it up | What you should see |
|---|---|---|
| SPF | `example.com` | One record starting `v=spf1` |
| DMARC | `_dmarc.example.com` | A record starting `v=DMARC1` |
| DKIM | `selector._domainkey.example.com` | A long key. Your provider tells you the selector. |

You can only have **one** SPF record. If you use two services, combine them: `v=spf1 include:_spf.google.com include:sendgrid.net ~all`. Two separate records count as an error and SPF fails. SPF also stops working if checking it takes more than 10 further lookups, which happens when you've added many services over the years.

## Why is there no CNAME for my domain?

A CNAME can't share a name with other records, and your main domain always has NS and SOA records. So CNAMEs belong on names like `www.example.com`, and the main domain uses A and AAAA records. Some DNS companies let you enter a CNAME for the main domain anyway and turn it into A records, sometimes calling it ALIAS, ANAME or flattening. That's why you see A records here.

If your site uses Cloudflare's proxy, the A records show Cloudflare's addresses and not your server's. That's how it's meant to work. The location shown for an address belongs to the network that owns it, so for a CDN it says little about where your server is.
