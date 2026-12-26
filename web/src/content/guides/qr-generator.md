## How to make a QR code

1. Pick what the code is for: text, a URL, an email address, a phone number or WiFi details.
2. Type the content. For a link, include `https://` so phones open it instead of searching for it.
3. Choose a size and colour, then click **Generate QR Code**.
4. Test it with your phone's camera before you share it, then download the PNG.

The code is drawn in your browser. What you type isn't sent to a server, and the image points straight at your content. There's no redirect in the middle, so it doesn't expire and it can't be switched off later.

That also means a printed code can't be edited. If the link might change, encode an address you control, such as `example.com/menu`, and change where that page leads.

## What to type for each kind of code

| Kind | What the code contains | What a phone does |
|---|---|---|
| URL | `https://example.com/menu` | Offers to open the page |
| Email | `mailto:hello@example.com` | Starts a new email |
| Phone | `tel:+441632960123` | Offers to call |
| WiFi | `WIFI:T:WPA;S:CafeGuest;P:latte2026;;` | Offers to join the network |
| Text | Any text | Shows the text |

For email and phone you only need to type the address or number, and the tool adds the `mailto:` or `tel:` part.

In the WiFi format, `T` is the security type (`WPA` also covers WPA2, and `nopass` means an open network), `S` is the network name and `P` is the password. Both semicolons at the end belong there. If the name or password contains `\`, `;`, `,`, `:` or `"`, put a backslash in front of that character. Remember that anyone who scans the code can read the password.

## Getting a code that scans the first time

- **Keep the content short.** More text means more, smaller squares. A 25-character link is far easier to scan than a 300-character one full of tracking parameters.
- **Use a dark colour on the white background.** Pale yellow or light grey often fails, especially in dim light.
- **Leave the white border alone.** Scanners use that margin to find the code. Cropping it is a common reason a good code stops working.
- **Print it big enough.** A useful rule is one tenth of the scanning distance: about 2 cm wide for a flyer held in the hand, and 20 cm for a poster read from 2 metres away.
- **Use the 512px size for print.** Enlarging a 128px image makes the edges soft.

## How much fits in a QR code

This generator uses error correction level L, which fits the most data. The hard limit is 2,953 bytes of ordinary text, and plain English uses one byte per letter while an emoji uses four. Codes that full are hard to scan, so aim for under 300 characters.

Level L can recover from roughly 7% damage. It's fine on screens and clean print, but it leaves no room for a logo placed over the middle.
