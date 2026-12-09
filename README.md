# Personal portfolio

A responsive, single-page portfolio built with React, Vite, and Tailwind CSS. Includes About, Projects, and Contact sections, keyboard focus styles, a skip link, and reduced-motion support.

## Development

Install Node.js 24 LTS (recommended), then run:

```sh
npm install
npm run dev
```

- `npm run lint` — check JavaScript and React code.
- `npm run build` — create the production site in `dist/`.
- `npm run preview` — serve the production build locally.

## Make it yours

Edit `src/data/portfolio.js` for your name, introduction, skills, projects, email, and social links. Empty project URLs render as text; add a URL to make a title a link. Add an email to enable the contact button. Starter projects are sample content, not claims about your work.

Update the title and description in `index.html`. Change the layout in `src/App.jsx` and colors or shared styles in `src/index.css`. Put static files in `public/` and reference them using `import.meta.env.BASE_URL + "filename"` for repository-subpath compatibility, or import assets from `src/`.

## GitHub Pages

1. Push this project to a GitHub repository with a `main` branch.
2. Open **Settings → Pages → Build and deployment** and select **GitHub Actions** as the source.
3. The included `.github/workflows/deploy.yml` installs dependencies, lints, builds, and deploys on pushes to `main`. You can also run it manually from Actions.

The Vite base is `./`, so assets work on both user sites and repository sites such as `https://username.github.io/AboutMe/`. Navigation uses section anchors and requires no server routing. If your default branch differs, update the workflow branch filter. Deployment requires a GitHub repository and Pages enabled; this local setup does not publish the site automatically.
