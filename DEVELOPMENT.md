# Portfolio development guide

This is a static HTML/CSS/JavaScript portfolio. No package installation or build step is required.

## Local development
Clone the repository, switch to the feature branch, and open index.html in a browser (or serve the folder with a local static server).

## Structure
- index.html: homepage and project cards
- css/styles.css: shared styles and theme colors
- js/main.js: theme toggle and category filtering
- projects/: independent interactive demos

To add a project, create a folder under projects and add an article to the homepage. Use relative links so GitHub Pages works under /portfolio/.

## Publishing
Review the feature branch and merge it into main when ready. In repository Settings > Pages, choose Deploy from a branch, main, and / (root). The original portfolio repository is separate and should remain unchanged.

## Review checklist
Check navigation, filters, theme persistence, mobile layout, Magic 8 Ball responses, and paint drawing, undo, erase, clear and PNG export. The demos are new implementations, not recovered original Khan Academy source code. No employer or client data should be added to public projects.
