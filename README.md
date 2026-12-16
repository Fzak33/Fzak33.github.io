# Faris Zakarneh · Portfolio (Pacman arcade theme)

![Screenshot of the portfolio start screen](assets/screenshot.webp)

My personal portfolio as a Flutter Developer, styled like a retro arcade game:
**LEVELS** are projects, **POWER-UPS** are skills, **HIGH SCORES** is experience, and **INSERT COIN** is contact.
It is a static site (HTML + CSS + a little vanilla JavaScript), mobile-first, with no build step, so it runs on GitHub Pages as it is.
The design rules are in [DESIGN.md](DESIGN.md).

## Edit the content
All text, projects, skills, experience and links live in **`js/data.js`**. You never need to touch the layout.

- **Add a project:** copy the `Aqeel` object inside `projects: [...]` and change its fields.
  Put its screenshots in `assets/projects/<project-name>-1.webp`, `-2.webp` and so on, with their real `width` and `height`.
  Phone screenshots are shown in a phone frame automatically.
- **Store and source links:** `links.play`, `links.appStore` and `links.source`. Leave a link empty (`""`) to hide its button.
- **Update the CV:** replace `assets/cv.pdf`.
- **Change the photo:** replace `assets/me.webp` (square) and `assets/me-og.jpg` (the image shown when the link is shared).

## Run it locally
Open `index.html` in a browser, or serve the folder:

```
npx serve .
```

## File structure
```
index.html        page structure and SEO tags
css/style.css     design tokens and layout
js/data.js        all content (edit this)
js/main.js        builds the page from data.js
assets/           photo, CV, project screenshots, README screenshot
favicon.svg       small pixel icon (replace it if you like)
DESIGN.md         design system
```
