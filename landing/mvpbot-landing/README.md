# MVPBot Landing Page

Static landing page for MVPBot, built with HTML5, CSS3, and Vanilla JS.

## Folder Structure
- `index.html`: Main HTML file.
- `css/styles.css`: All styles using CSS variables and modern layout.
- `js/`: Modular JavaScript.
  - `main.js`: Entry point.
  - `animations.js`: Setup for Lenis, GSAP, AOS.
  - `forms.js`: Modal and form submission logic.
  - `utils.js`: Token calculation logic.
- `assets/`: Empty template folders for your images, lottie, illustrations, and fonts.

## Running Locally

Because this project uses ES6 modules (`type="module"` in `index.html`), it MUST be served via a local web server (opening `index.html` directly via `file://` protocol will break JS modules due to CORS policies in modern browsers).

1. Using Python: `python3 -m http.server`
2. Using Node/NPM: `npx serve` or `npx live-server` 
3. VS Code: Use the "Live Server" extension.

## Customizing

- **Brand Colors**: Open `css/styles.css` and update the `:root` variables.
- **Form Submission**: Open `js/forms.js` and change the `endpoint` URL variable to your form handler (e.g., Formspree URL).
- **Lottie Animations**: Replace the `.abstract-orb` element in `index.html` with your Lottie container as commented, and uncomment lottie lines in `js/animations.js`.
