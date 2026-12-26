<h2 id="whois">What the WHOIS details tell you</h2>

A lookup shows more than the age. This is how to read the other fields:

| Field | What it means |
|---|---|
| Registrar | The company the domain is registered with. This is who to contact about abuse or a transfer. |
| Updated | The last change to the record. A renewal or a nameserver change counts. |
| Name servers | Who runs the domain's DNS. It often reveals the host or CDN. |
| `client transfer prohibited` | A lock that stops the domain being moved away. It's normal, and good to have on your own domains. |
| `client hold` or `server hold` | The domain is switched off and won't load. Common causes are an unverified contact email or an unpaid bill. |
| `redemption period` | It expired and is in the last stage where the owner can still get it back. |
| `pending delete` | It will be released within days. |

**You won't see the owner's name here.** Since European privacy law changed in 2018, registries hide most personal details. To reach an owner, use the contact form on their website, or the contact option on the registrar's own WHOIS page, which passes your message on.

**Some domain endings aren't covered.** Lookups work for `.com`, `.net`, `.org`, `.app`, `.dev`, `.ai`, `.in`, `.uk`, `.fr` and more than a thousand others. A few country registries, including `.de`, `.io`, `.co` and `.eu`, don't list a public lookup service, so those return an error. For them, use the registry's own website.

<h2 id="expiry">What happens when a domain expires</h2>

The expiry date is when the registration runs out, not when the domain becomes free. For `.com` and most other international endings it goes like this:

1. **Grace period, up to 45 days.** The website and email usually stop working, but the owner can still renew at the normal price. How long this lasts depends on the registrar.
2. **Redemption period, 30 days.** The owner can still get it back, for an extra fee that is often much higher than a renewal.
3. **Pending delete, 5 days.** Nobody can renew it now.
4. **Released.** Anyone can register it. Popular names are taken within seconds by companies that watch for them.

Many registrars also auction expired domains during the first stage, so a name you're waiting for may never reach the last one.

**Protecting your own domain:** turn on auto-renew, keep the payment card up to date, and make sure the account uses an email address that isn't on the same domain. If the domain lapses, that inbox stops working, and so do the reminders.

**Buying an old domain:** age alone doesn't make it valuable. Look it up in the [Wayback Machine](https://web.archive.org/) first to see what it was used for. A name that spent years as a spam site can bring that history with it.

<h2 id="api">Using the lookup from your own code</h2>

The checker above calls a simple JSON endpoint, and your scripts can call it too. No key is needed.

```bash
curl -X POST https://jsonformatterspro.com/api/domain-age/ \
  -H "Content-Type: application/json" \
  -d '{"domain": "example.com"}'
```

```json
{
  "domain": "example.com",
  "createdDate": "1995-08-14T04:00:00",
  "updatedDate": "2026-08-14T08:01:43",
  "expiryDate": "2027-08-13T04:00:00",
  "age": { "years": 31, "months": 4, "days": 22 },
  "daysUntilExpiry": 229,
  "registrar": "RESERVED-Internet Assigned Numbers Authority",
  "nameServers": ["elliott.ns.cloudflare.com", "hera.ns.cloudflare.com"],
  "status": ["client delete prohibited", "client transfer prohibited"],
  "dnssec": "signedDelegation"
}
```

Dates are in UTC. The age counts a year as 365 days and a month as 30, so for old domains it can be a few days off the calendar. If something goes wrong you get an `error` message with a 400, 404 or 500 status.

Call it from a server or a script. It doesn't allow requests from other websites' pages, so a browser will block those. It's a free service without an uptime promise, so please keep the number of requests reasonable and save the results on your side. For heavy use, query the registries' RDAP services directly.
