# [Company Name] corporate website

Static HTML/CSS/JS. No build step, frameworks, plugins or paid themes.

## Files
index, about, services, solutions, contact, privacy (.html); assets/styles.css, assets/main.js, assets/favicon.svg; robots.txt; sitemap.xml.

## 1. Edit content
- Replace every `[Company Name]`, `[Email address]`, `[Phone number]`, `[Company address]` and other bracketed placeholder (use find and replace across all files).
- Only add facts, certifications, clients or achievements you can substantiate.
- Colours: change the variables at the top of `assets/styles.css` (`--ink`, `--gold`, `--bg`).
- Navigation and footer are repeated in each HTML file; edit them in all six.
- Replace `https://www.example.com` with your real domain in all HTML files, `sitemap.xml` and `robots.txt`.
- Add a logo or images in `assets/` with `alt` text and `width`/`height`; use WebP and `loading="lazy"`.

## 2. Contact form (Formspree free plan)
1. Create a free account at formspree.io and make a new form.
2. Copy its endpoint, e.g. `https://formspree.io/f/abcd1234`.
3. In `contact.html`, replace `https://formspree.io/f/YOUR_FORM_ID` in the form `action`.
4. Publish, send a test message and confirm it arrives. Free plan limits and spam settings are in your Formspree dashboard.
Alternatives: Web3Forms or Getform; change only the `action` URL (and add their access key field if required). The script sends the form with fetch and shows a status message; without JavaScript the form posts normally. A honeypot field (`_gotcha`) reduces spam.

## 3. Publish (free options)
- Netlify: drag the folder onto app.netlify.com/drop.
- Cloudflare Pages or GitHub Pages: upload the files to a repository and enable Pages.
- Any web host: upload all files to the web root via FTP.
Then connect your domain, enable HTTPS, and submit `sitemap.xml` to Google Search Console.

## 4. Before launch
- Have `privacy.html` reviewed by a legal professional. Add a cookie banner if you add analytics or tracking.
- Update the page titles, meta descriptions and Open Graph tags per page.
- Add an Open Graph image (`og:image`) once you have artwork.
- Test with Lighthouse and on real phones and tablets.

## Built-in features
Semantic HTML, skip link, keyboard-visible focus, ARIA live form status, reduced-motion support, system fonts (no external requests), canonical tags, JSON-LD Organization data, responsive breakpoints at 900px and 700px.
