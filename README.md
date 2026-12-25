# Om Kumar Gupta — Portfolio

A multi-page personal website built with **HTML, CSS and vanilla JavaScript**.
No framework, package manager, API key, backend or build process is required.

## Run locally

Open `index.html` directly, or run:

```sh
python3 -m http.server 8000
```

Then visit http://localhost:8000.

## File map

- `index.html`: a compact introduction and links to the main pages.
- `about.html`: academics, technical skills, activities and credentials.
- `projects.html`: the three selected projects (Mahesh Enterprises, InterviewIQ.AI and TTU Estimator).
- `mahesh-enterprises.html`, `interviewiq.html`, `ttu-estimator.html`: individual project explanations.
- `project-monitoring.html`: internship project explanation, linked from Experience.
- `experience.html`: internship experience.
- `contact.html`: social profile and email links, without a fake contact form.
- `resume.html`: a printable public résumé.
- `style.css`: shared styles, layout, colours and responsive media queries.
- `script.js`: copyright year and the résumé's print button.
- `assets/logo.svg`: the original OG initials logo. Social icons are simple inline SVGs.

## How it works

HTML is responsible for content and navigation. Each page is a real document, so a normal hyperlink loads a different HTML file and the browser back button works. All pages use the same stylesheet to keep the appearance consistent. CSS Grid and Flexbox arrange the layout; media queries adapt it to small screens. JavaScript only updates the footer year and calls the browser's print dialog. No data goes to a server.

## Project scope

This site features three projects: Mahesh Enterprises, InterviewIQ.AI and TTU Estimator. Project Monitoring System is included in the internship section instead of duplicating it as a fourth featured project. Internship source links are intentionally omitted to avoid drawing attention to internal material. Project pages link to each repository and its public application. Mahesh uses a reference catalogue and isolated fictional shop operations; InterviewIQ opens the full mock interview application with Google sign-in, résumé upload, AI questions and response reports (live credit purchases disabled); TTU uses fictional editable transport-cost assumptions. The sample business data is not suitable for real shop records or company estimates, and InterviewIQ is a practice tool, not a hiring assessment.

## Deploy

Publish the repository root as a static site on the existing Vercel project. Use plain HTML, no build command or output directory. Run locally and check every page before pushing the tested changes to the production branch. The existing stable portfolio address (https://omkrgupta.vercel.app/) can remain in the résumé while Vercel deploys future updates. Verify the production deployment succeeds; a push alone does not guarantee the hosted site has updated.
