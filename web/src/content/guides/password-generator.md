## How the passwords are made

Each character is picked with `crypto.getRandomValues()`, the random source browsers provide for security work, not the predictable `Math.random()`. It all happens in your browser. The password isn't sent anywhere or saved, so copy it into your password manager before you generate another.

## How long should a password be?

Length matters more than anything else. With all four character types on, this tool picks from 88 characters, and each one adds about 6.5 bits of randomness.

| Length | All four types | Letters and numbers | Lowercase only |
|---|---|---|---|
| 8 | 52 bits | 48 bits | 38 bits |
| 12 | 78 bits | 71 bits | 56 bits |
| 16 | 103 bits | 95 bits | 75 bits |
| 20 | 129 bits | 119 bits | 94 bits |

Every extra bit doubles the number of guesses an attacker needs. Around 75 bits is comfortable for a normal account. For a password manager, your main email or a server, go to 100 or more. The default of 16 with everything switched on already does that.

Notice that 16 letters and numbers beat 12 characters with symbols. If a site rejects symbols, turn them off and add a few characters instead.

## Common questions

### A site says my password needs a number, but the generator didn't include one

Characters are picked at random from the whole set, so a 16-character password has about a 14% chance of containing no digit. Click **Generate** again until the site is happy. For the same reason, a password without a digit isn't weaker than the others.

### When should I exclude ambiguous characters?

When a person will have to read or type the password, like a WiFi password on a wall or a code read out over the phone. Leaving out `0`, `O`, `1`, `l` and `I` costs a small fraction of a bit per character. For anything you paste, leave it off.

### Do I need to change my passwords every few months?

Not on a schedule. The current guidance from NIST, the US standards body, tells sites not to force regular changes, because people respond by picking weaker, predictable ones. Change a password when there's a reason: the site had a breach, you reused it somewhere else, or you typed it into a page you no longer trust.

### Can I use this for API keys and secrets?

Yes, with 32 characters or more. Turn symbols off, since characters like `$`, `#` and `&` have special meanings in shell scripts, `.env` files and URLs and tend to cause confusing bugs. On a server you can also run `openssl rand -base64 32`.

## What a strong password can't fix

A random password protects you from guessing. It doesn't help if you type it into a fake login page, or if you use it on two sites and one of them leaks. Use a different password for every account, let a password manager remember them, and turn on two-factor authentication for your email first. Whoever controls your inbox can reset almost everything else.
