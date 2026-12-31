# R K Mobile — Website

Mobile-first single-page website for **R K Mobile** in Laukaha, Bihar. Built with plain HTML, CSS, and vanilla JavaScript — ready for GitHub Pages with relative paths.

## Shop Details

- **Phone / WhatsApp:** +91 8210550830
- **Email:** r.ktraders4565@gmail.com
- **Address:** Main Road, Laukaha, Near Bihar Gramin Bank, Laukaha, Bihar, India
- **Directions:** [Google Maps](https://www.google.com/maps/search/?api=1&query=R%20K%20Mobile%2C%20Main%20Road%2C%20Near%20Bihar%20Gramin%20Bank%2C%20Laukaha%2C%20Bihar%2C%20India)

## Files

```
index.html          Single-page semantic markup and SEO tags
style.css           Design system, responsive layout, and reduced-motion styles
script.js           Touch pause for hero phone and 2-section one-time reveal
assets/
  owner.webp        Owner portrait (replace temporary placeholder with real photo)
  favicon.png       Browser tab and touch icon
README.md           Setup and deployment guide
```

## Replace the Owner Photo

Currently, `assets/owner.webp` is a temporary placeholder because no photo file was attached when the site was generated.

To put the real owner photo in place (without altering the face):
1. Crop or export the real photo as WebP (recommended around `640×760` or similar `4:5` portrait ratio, well-lit, head near the top).
2. Save it over `assets/owner.webp`.
3. Refresh the page — `object-fit: cover; object-position: top center;` keeps the face properly framed without filters or distortion.

## Deploy on GitHub Pages

1. Push all files (`index.html`, `style.css`, `script.js`, `README.md`, and `assets/`) to a GitHub repository.
2. Open **Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**, choose `main` (root `/`), and click **Save**.
4. Your site will be live shortly at `https://<your-username>.github.io/<repo-name>/`.

## Credit

Powered by [AddreX Solution](https://alokkumariitm.github.io/addrex-solution/index.html).
