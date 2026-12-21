# Saksham Goswami — Terminal Portfolio

My personal portfolio styled as an interactive terminal, live at **[saksham375.github.io](https://saksham375.github.io)**.

Built on top of [LiveTerm](https://github.com/PROxZIMA/proxzima.github.io) by [PROxZIMA](https://proxzima.dev) and customized with my own profile, commands, and content (MIT licensed — original license retained).

## Features

- **Interactive terminal UI** — type `help` to see every command, with tab completion and command history
- **`sumfetch`** — quick profile card with links to my resume, email, GitHub, and LinkedIn
- **`projects`** — live cards for my public GitHub repositories (via the GitHub API)
- **`about`** — renders my GitHub profile README inline (with GitHub contribution calendar)
- **Resume** — `resume` opens `public/resume.pdf` at [saksham375.github.io/resume.pdf](https://saksham375.github.io/resume.pdf)
- **Extras** — `banner`, `weather <city>`, `quote`, `theme [name]` (8 themes in `themes.json`), `history`, greeting commands (`hi`, `hii`, `hey`), and standard shell-style commands
- **Fun commands** — `neofetch`, `coffee`, `flip`, `roll [sides]`, `ask <question>`, `joke`
- **Responsive** — works on desktop and mobile with light/dark themes

## Tech Stack

- **Framework:** Next.js 14 (Pages Router), React 18, TypeScript
- **Styling:** Tailwind CSS 3
- **Content:** `react-markdown`, `remark-gfm`, `rehype-raw`, `react-syntax-highlighter`, `react-github-calendar`, `axios`

## Getting Started

Requires Node.js 20+.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build   # static export -> ./out
npm run lint
```

> **Dependency note:** `.npmrc` sets `legacy-peer-deps=true` because `react-github-calendar@3.3.1` declares React 17 peer dependencies while the site runs on React 18. `npm install` / `npm ci` pick this up automatically; the production build works with it.

`next.config.js` uses `output: 'export'`, so `npm run build` generates a fully static site in `out/` that can be hosted on GitHub Pages or any static host. `out/` is gitignored.

## Customization

- **`config.json`** — profile, social links, email, resume URL, homepage, ASCII banner, terminal prompt, and light/dark color palette
- **`themes.json`** — color themes available through the `theme` command
- **`public/resume.pdf`** — the file served at `/resume.pdf`
- **`src/utils/bin/`** — terminal commands (`commands.tsx`, `api_commands.tsx`, `sumfetch.tsx`, `themeToggle.ts`)
- **`src/components/`** — terminal shell, input, history, repo cards, banners

## Deployment

Pushing to `main` triggers the GitHub Actions workflow in `.github/workflows/deploy.yml`, which builds the static export and publishes `out/` to GitHub Pages. To enable it on a fork, go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.

## Credits & License

- Template: [LiveTerm](https://github.com/PROxZIMA/proxzima.github.io) © 2022 PROxZIMA
- Customizations: © 2026 Saksham Goswami

Licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.
