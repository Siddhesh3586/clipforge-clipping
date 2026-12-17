# ClipForge 🎬

A modern, mobile-first website for a **video clipping agency** — turning
podcasts, livestreams and long videos into viral Reels, Shorts and TikToks.
Built with **HTML, CSS and vanilla JavaScript** — no frameworks, no build step.

## ✨ Features

- Dark premium theme with animated gradient headline
- Floating 9:16 clip cards, marquee strip, scroll-reveal animations
- Animated hero counters (clips delivered, views, turnaround)
- Services, portfolio with view counts, 3-step process
- Pricing plans (Starter / Growth / Pro) in ₹
- Testimonials and FAQ accordion
- Booking form with validation and success message
  (demo: leads are saved in the browser's `localStorage`)
- Mobile menu + sticky mobile CTA button
- Lightweight transform/opacity animations, respects `prefers-reduced-motion`

## 🚀 Run locally

Just open `index.html` in your browser.

## 🌐 Live site

Deployed with GitHub Pages from the `main` branch (root folder).

## 🗂️ Project structure

```
clipforge-clipping/
├── index.html   # Page structure
├── style.css    # Dark theme, animations, responsive layout
├── script.js    # Menu, reveal animations, counters, FAQ, booking form
└── README.md
```

## 🔧 Customize

- **Brand name:** replace `ClipForge` in `index.html`.
- **Prices:** edit the pricing section in `index.html`.
- **Colours:** change `--brand`, `--brand2` and `--pink` in `style.css`.
- **Real leads:** connect the booking form to a backend or form service
  (e.g. Formspree, Firebase) so enquiries reach your inbox.

Made by Siddhesh.
