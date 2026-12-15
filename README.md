# Password Generator

A browser-based password generator written in HTML, CSS and JavaScript. Select uppercase letters, lowercase letters, numbers and symbols, and choose a length from 4 to 20 characters (default 20).

## Run locally

```sh
python -m http.server 8000
```

Open http://localhost:8000. No package installation is required.

## Security behavior

- Uses browser Web Crypto `getRandomValues` with rejection sampling instead of `Math.random()`.
- Includes each selected character class and shuffles the result with secure random draws.
- Rejects invalid lengths or empty character selections.
- Clipboard access requires a supported secure context (HTTPS or localhost); failures are reported.

This is an educational tool, not a password manager or a security audit. Prefer long, unique passwords and never commit generated passwords to source control.
