## How to add the tags to your site

1. Fill in the title and description. The rest is optional, and empty fields are left out.
2. Click **Generate Meta Tags** and copy the result.
3. Paste it inside the `<head>` of that page. If the page already has a `<title>` or description, replace the old one so there's only one of each.
4. Do this for each page separately. The same title on every page gives Google and your readers no way to tell them apart.

## Which tags actually matter?

| Tag | What it does |
|---|---|
| `<title>` | The most important one. It's the headline in search results and the text on the browser tab. |
| `description` | Often shown under the headline. It doesn't raise your ranking, but it helps people decide to click. |
| `canonical` | Tells search engines which address is the main one when a page can be reached at several. |
| `robots` | Leave it on "index, follow". `noindex` takes the page out of search results. |
| `og:` tags | The title, text and picture shown when someone shares the link on Facebook, LinkedIn, WhatsApp or Slack. |
| `twitter:` tags | The same for X. If they're missing, X uses the `og:` ones. |
| `viewport` | Makes the page fit phone screens. |
| `keywords` | Google has ignored it for many years. You can leave it empty. |

## Writing a title and description people click

Put what the page is about first and your brand last. "Fix a Slow Laptop: 7 Things to Check | Northside Repairs" works. "Northside Repairs | Home | Welcome to Our Website" wastes the space.

Google cuts titles by width, not by a character count, and about 60 characters usually fits. For descriptions, around 155 usually fits on a computer and less on a phone, so put the useful part first.

Google may also show something different from what you wrote. It often picks a sentence from the page that matches the search better. That isn't an error. It happens less when the description really does sum up the page.

## Sharing image checklist

- 1200 x 630 pixels works on all the big platforms.
- `og:image` needs a full address that starts with `https://`. A relative path like `/images/cover.png` won't load.
- The image has to be public. If it's behind a login or blocked by `robots.txt`, the preview comes out blank.
- Keep text and faces near the middle, because some apps crop to a square.

## I changed the tags but the preview is still old

Social networks save the preview the first time a link is shared. Ask them to fetch it again with Facebook's [Sharing Debugger](https://developers.facebook.com/tools/debug/) or LinkedIn's [Post Inspector](https://www.linkedin.com/post-inspector/). Google updates after it next visits the page, and you can ask for a visit with URL Inspection in Search Console.

If the preview never appears, view the source of the live page and look for the tags. When they're added by JavaScript after the page loads, most social networks don't see them, because they don't run scripts. The tags have to be in the HTML the server sends.
