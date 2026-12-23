# Cebu Education Tour Portfolio

A luxurious, responsive individual online portfolio for the Cebu Education Tour requirement.

## Included

- Tour overview and introduction
- Individual journal/reflection entries
- Photo gallery
- YouTube vlog section
- Certificate and supporting-document area
- Responsive mobile navigation
- Scroll reveal animations

## Before submitting

1. Replace `Your Name` in `index.html`.
2. Add your real YouTube channel/vlog URL in `script.js`.
3. Replace placeholder Unsplash photos with your actual tour pictures.
4. Replace the certificate mockups with images or PDFs of your certificates.
5. Replace the journal placeholder paragraphs with your own reflections.
6. Update the tour year, destination, and prepared-by details.

## Preview

Open `index.html` in a browser, or run a local server:

```powershell
python -m http.server 5500
```

Then visit `http://localhost:5500`.

## Adding multiple photos to a journal entry

In `index.html`, find a journal button containing `data-gallery="..."`. Add photo paths separated by `|`, for example:

```html
<button class="journal-image" data-gallery="assets/day1-1.jpg|assets/day1-2.jpg|assets/day1-3.jpg">
```

Place the photos inside `assets/journal/` and use those paths in the `data-gallery` value.
