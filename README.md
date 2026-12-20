# Leandro Duhart · Developer Portfolio (prototype)

Personal website of **Leandro Gastón Duhart**, a full-stack developer from Argentina working with .NET and modern web technologies. The site is meant for recruiters, clients and teams who want to get to know my profile, my experience and the things I build.

> **Status:** prototype in progress. Some sections still hold sample content that is being replaced with real information.

## Pages

| Page | What it shows |
| --- | --- |
| `index.html` | Home: animated intro, short presentation and a preview of every section |
| `technologies.html` | Tech stack: backend, databases, frontend, UX/UI and DevOps tools |
| `experience.html` | Work experience and how I like to work in a team |
| `projects.html` | Personal portfolio with screenshots that open full size |
| `about-me.html` | Background, studies and the passions I mix with code |
| `whats-next.html` | What I am learning and exploring next |

## Built with

- HTML5, CSS3 and vanilla JavaScript
- [Bootstrap 5.3](https://getbootstrap.com/) for layout, navbar, carousels and modals
- [Font Awesome](https://fontawesome.com/) icons and Google Fonts
- [Playwright](https://playwright.dev/) for end-to-end tests

No build step: it is a static site.

## Run it locally

Any static server works. With Python:

```bash
python -m http.server 8501
```

Then open <http://localhost:8501>.

## Tests

```bash
npm install
npx playwright install chromium
npm test
```

Playwright starts the local server on port 8501 by itself (or reuses one that is already running) and checks the intro animation, scrolling and the links between pages.

## Project structure

```
├── index.html, *.html     # One page per section
├── content/
│   ├── images/            # Pictures and screenshots
│   ├── scripts/           # Intro animation, navbar, bubbles, screenshot viewer
│   └── styles/            # Global styles, variables and per-page CSS
└── tests/                 # Playwright tests
```

## Contact

- Email: [leandro.duhart@gmail.com](mailto:leandro.duhart@gmail.com)
- LinkedIn: [in/leandro-duhart](https://www.linkedin.com/in/leandro-duhart/)
