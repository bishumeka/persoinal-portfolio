# Personal Portfolio — Bishaw Mekitachew

A responsive personal portfolio for Bishaw Mekitachew, a third-year Computer Science student at Wolaita Sodo University. It introduces who I am, showcases four academic projects with downloadable reports, lists my skills, and gives visitors a way to get in touch.

## Technologies

- **HTML5** — a single-page layout with semantic sections
- **CSS3** — custom properties (variables) for colors, fonts, spacing and themes, plus flexbox, grid and a media query for responsive layout
- **Vanilla JavaScript** — no frameworks or libraries
- **Git and GitHub** — version control

## Folder structure

```
Personal portfolio/
├── index.html
├── README.md
├── css/
│   ├── base.css      reset, CSS variables, light/dark theme, typography, shared styles
│   └── style.css     navigation, hero, about, projects, contact, footer, responsive rules
├── js/
│   └── script.js     mobile menu, theme toggle, copy email, contact form
├── images/
│   ├── hero-person.webp
│   ├── hero-brush.webp
│   └── project-1.png … project-4.png
└── files/
    ├── course-scheduling-database.pdf
    ├── employee-management-system.pdf
    ├── ride-sharing-database.pdf
    └── student-grade-management.pdf
```

## Running the website locally

No build step or installation is needed.

**Option 1 — open the file:** double-click `index.html` to open it in your browser.

**Option 2 — local server (recommended):** from the project folder run

```
python -m http.server 8000
```

(use `python3` if `python` is not found), then visit `http://localhost:8000`. The copy-email button uses the browser Clipboard API, which browsers may only allow on `https` or `localhost`; when it is unavailable the address is shown instead so it can be copied by hand.

## Main features

- **Responsive layout** for mobile, tablet and desktop. At 768px wide and below, the navigation collapses into a Menu button.
- **Mobile menu** that opens and closes with the button or keyboard, closes when a link is chosen or Escape is pressed, and updates its accessibility state.
- **Dark / light theme** switch. With no saved choice the site follows your system theme; once you pick a theme it is remembered in your browser. Both themes use the same hero images.
- **Copy email** button that copies the portfolio email address to the clipboard.
- **Contact form** with browser validation (name, valid email, message). It opens your own email app with the subject and message already filled in. The form does not send anything itself, so the message is only sent once you send it from your email app.

## Project reports

Each project card has a **View Project File →** link that opens the report as a PDF in a new tab. The same files are in the `files/` folder:

| Project | Report |
|---|---|
| Course Scheduling & Timetable Database | [files/course-scheduling-database.pdf](files/course-scheduling-database.pdf) |
| Employee Management System | [files/employee-management-system.pdf](files/employee-management-system.pdf) |
| Ride-Sharing Database System | [files/ride-sharing-database.pdf](files/ride-sharing-database.pdf) |
| Student Grade Management System | [files/student-grade-management.pdf](files/student-grade-management.pdf) |
