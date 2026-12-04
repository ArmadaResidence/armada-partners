# partners.armadaresidence.com → the Armada Residence website's partners pages

The legacy B2B site (built for `b2b.armadaresidence.com`; its export is `legacy-sites/b2b.zip` in
ArmadaResidence/armadaresidence-website) moved into the Armada Residence website on 9 Oct 2026 (`/partners/`). This
repository keeps `partners.armadaresidence.com` working: GitHub Pages serves `index.html` (and `404.html` for any other
path), which redirects to `https://armadaresidence.com` keeping the whole query string:

| old path (`/ar/…` Arabic, `/en/…` English) | new page |
|---|---|
| `/`, `index.html` | `/partners/` |
| `groups-umrah.html` | `/partners/groups-umrah/` |
| `corporate.html` | `/partners/corporate/` |
| `meetings-events.html` | `/partners/meetings-events/` |
| `enquiry.html` (`?request=…` kept) | `/partners/enquiry/` |
| `airport-road.html`, `al-shafa-road.html` | `/partners/#hotels` |
| `assets/doc/Armada-Residence-Fact-Sheet-2026(-AR).pdf` | `/docs/` (same file) |
| anything else | `/partners/` |

`/en/…` and `?lang=en` open the English twin (`/en/partners/…`); a path with `.html`, a trailing slash or neither
matches. Without JavaScript a meta refresh and a plain link go to `/partners/`. GitHub Pages cannot answer a
server-side 301: like `club.` (ArmadaResidence/armada-club) and `discovertaif.` (ArmadaResidence/armada-discovertaif),
this is a `location.replace` + meta refresh with a canonical to the partners page and `noindex`.

DNS (Hostinger): `partners` CNAME `armadaresidence.github.io`. Keep `CNAME` and the custom domain with HTTPS enforced.
