# Moonveil Grimoire
A Hogwarts Legacy RP Server — static website

This package contains the complete current website, ready for GitHub Pages, including all HTML pages, styling, scripts, original crest, background artwork, searchable rules, role directory and editor, and the five-step joining process. No build or package installation is needed.

## Publish with GitHub Pages

1. Create a new GitHub repository (for example, `moonveil-grimoire`). For free GitHub Pages hosting, use a public repository. Review the content first; Pages is publicly visible.
2. Extract the ZIP, then upload the **contents** directly into the repository. The `index.html` file must be at the root, not nested in another folder.
3. Commit your upload to the `main` branch.
4. In the repository, select Settings → Pages. Under Build and deployment, select Deploy from a branch. Select `main` and `/(root)`, then Save.
5. GitHub will show the website URL after deployment. You can also preview the website locally by opening `index.html` in a browser.

Reference: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## Editing

| File | Purpose |
| --- | --- |
| index.html | Home and five-step joining process |
| lore.html | Lore |
| rules.html | Community rules (searchable) |
| laws.html | In-character laws |
| school.html | School and houses |
| faq.html | Frequently asked questions |
| roles.html | Player-facing role availability directory |
| roles-data.js | All role names, categories and availability |
| roles-editor.html | Visual editor for role drafts |
| roles-editor.js | Editor functionality |
| roles.js | Role listing and filtering |
| style.css | Shared layout and visual appearance |
| config.js | Discord invite URL and Discord login backend URL |
| site.js | Shared interactions and Discord buttons |
| hero.png | Castle background |
| moonveil-crest.png | Logo/icon |

## Discord and launcher

- Set `discordInvite` in `config.js` to your real Discord invite URL.
- The Discord Login button requires a secure backend that handles Discord OAuth and establishes a session. GitHub Pages only serves static files, so the login will remain unconnected until you deploy and configure such a backend. Set `discordLogin` to the actual backend's OAuth start URL after setup.
- Do not put Discord client secrets, API keys, bot tokens, or private user records into any website file.
- The homepage describes downloading the launcher and completing the whitelist. It does not yet distribute the launcher or process whitelist applications.

## Role availability

Edit `roles-data.js` directly, or visit `roles-editor.html` on your hosted website. The visual editor lets you change role names, groups, descriptions, and individual statuses and add new roles. Status values are `open`, `closed`, and `pending` (not confirmed).

After editing, export the replacement `roles-data.js` file, upload it in place of the old one, and commit. The website will publish the updated role availability after GitHub Pages redeploys. The editor stores a local draft only; visitors cannot use it to change the published role list.

The ZIP is an independent snapshot. Future changes made to the original ChatGPT-hosted site will not automatically synchronize with your GitHub repository.
