# Afwadh Vezhapilly Basheer

[Portfolio](https://afwadh4701.github.io/) · [Résumé](./Afwadh_Vezhapilly_Basheer_Robotics_Resume.pdf) · [LinkedIn](https://www.linkedin.com/in/afwadh/)

I build mobile robot controllers, machine vision systems and embedded hardware. My dissertation compared two planners in simulated agricultural terrain.

## Case studies

- [Rover navigation and the 24 comparisons](projects/rover-navigation/index.html)
- [Tracking a moving cup](projects/machine-vision/index.html)
- [Automatic and manual fan control](projects/fan-controller/index.html)
- [Webots e-puck controllers](projects/webots/index.html)
- [Image processing in MATLAB](projects/image-processing/index.html)
- [Letter sorting gantry](projects/letter-sorting/index.html)
- [Food classification and calorie prediction](projects/food-recognition/index.html)

## Ask me

Visitors can choose a question or type a topic. The site matches it to answers I wrote from my case studies and résumé. It keeps the last six exchanges in the open page and sends no questions to a server. The cup and fan drawings in the project list lead to the original footage and hardware photographs.

## Local preview

From the repository root, run `python3 -m http.server 8000 --bind 127.0.0.1` or `py -m http.server 8000 --bind 127.0.0.1` on Windows. Open [the local site](http://127.0.0.1:8000/). The checked-in pages also open directly from disk. The site uses local fonts and static HTML. Searches run in the browser.

## Maintenance

- Edit project text and evidence in `content.js`. Keep existing slugs stable. The old `#project/slug` form resolves to the same case through the homepage script.
- Edit contact details, education, internships, questions and skill mappings in `src/profile.js`. Each related skill uses the exact slug of a project.
- For a new project, add one object following the existing structure. Use a verified repository name under my account, or null for an unpublished team case. Give the project an appropriate icon and thumbnail in `src/icons.js` and the thumb function in `build.js`. Store its labelled, shareable media in `media/`. Record each gallery image’s width and height in pixels in `src/dimensions.json`. Update the project list here and test the new page on a small screen.
- The experiment explorer uses `src/conditions.json`. Each row contains ID, label, DWA and TEB seconds, DWA and TEB goal error in metres, DWA and TEB path length in metres and the equal run count per planner. Keep the recorded precision. The source comparisons are in the [navigation analysis folder](https://github.com/Afwadh4701/agricultural-robot-navigation-ros/tree/main/analysis).
- Run `node build.js` with Node.js 20 or later from the repository root after editorial or template changes. No dependencies or bundler are required. Commit the generated homepage, case pages, robots file and sitemap alongside the sources. CSS and browser behaviour live in `style.css` and `portfolio.js`.
- Open the seven routes, compare the source tables, test search, keyboard focus and mobile navigation, and check all asset paths. Keep the résumé filename stable. Font licences are in `type/`.

GitHub Pages serves the repository root. The build script is for maintainers. Visitors need only a browser.
