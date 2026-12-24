# Ethan Carter Creative Portfolio

A premium, responsive personal portfolio and CV website for the fictional creative developer and UI designer **Ethan Carter**.

## University assignment

This project was created for **CMS 220 – Web Programming 1**. It is a frontend-only university demonstration website built with HTML5, CSS3, and Vanilla JavaScript.

## Technologies used

- HTML5
- CSS3
- Vanilla JavaScript
- CSS custom properties
- CSS Grid and Flexbox
- IntersectionObserver
- localStorage

## Features

- Dark and light themes with saved preference and system preference fallback
- Theme applied before first paint to reduce incorrect-theme flash
- Sticky navigation with active page states
- Responsive hamburger menu
- Custom desktop cursor with follower effect
- Scroll reveal animations
- Animated skill bars triggered when visible
- Subtle page transitions between local pages
- Project cards with custom SVG thumbnails
- Client-side contact form validation
- Back-to-top button
- Keyboard focus styles and reduced-motion support

## Pages overview

- `index.html` — Home page with hero, selected projects, skills preview, and contact call to action
- `about.html` — Biography, education, experience, technical skills, soft skills, and career timeline
- `contact.html` — Contact details and a validated demonstration form

## Project structure

```text
creative-portfolio/
├── index.html
├── about.html
├── contact.html
├── css/
│   ├── style.css
│   ├── responsive.css
│   └── animations.css
├── js/
│   ├── main.js
│   ├── animations.js
│   └── contact.js
├── assets/
│   ├── images/
│   ├── icons/
│   └── fonts/
└── README.md
```

## How to run locally

1. Open the `creative-portfolio` folder.
2. Start a simple local server, for example:

```bash
python -m http.server 5500
```

3. Visit `http://localhost:5500` in a browser.

You can also open `index.html` directly, but a local server is more reliable for testing navigation and assets.

## Group members

| Student name | Responsibilities |
| --- | --- |
| [Student 1 name] | [To be completed by the group] |
| [Student 2 name] | [To be completed by the group] |

## Additional technologies

- Google Fonts (`Syne` and `Outfit`) for editorial typography
- Inline SVG icons for the theme toggle, logo, and project artwork

No frontend frameworks, CSS libraries, or JavaScript libraries are used.
