# Hostname-root crawler policy

These files belong in the `Abhay2doit/Abhay2doit.github.io` user-site repository.
They cannot be served at the hostname root by the portfolio project repository.

1. Create or open the user-site repository and review these files in its own PR.
2. Publish its root with GitHub Pages after review.
3. Confirm `https://abhay2doit.github.io/robots.txt` returns HTTP 200 with this
   plain-text policy and the portfolio sitemap URL.

The minimal index is noindex and links to the existing portfolio. Project routes
remain under `/abhyuday-portfolio/`; no canonical or custom-domain migration is
needed. Publishing these files inside the portfolio's `dist` directory would
not fix the hostname-root policy.

The policy permits access without introducing a new training opt-out or opt-in.
There was previously no root policy, so crawling was already unrestricted.
