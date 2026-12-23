# Jason Zhang’s portfolio

Personal website for [Yanzhe (Jason) Zhang](https://zyzcfzs.github.io/). The home page opens with an illustrated Dallas sunset. Visitors can browse 11 projects, open a project for details, read about work and education, view a résumé, or get in touch.

## Preview locally

Extract the ZIP and open `index.html` in a modern browser. The portfolio uses plain HTML, CSS and JavaScript. It has no install step, build process or API keys.

To try the clipboard button in a local server environment, run the following command from the extracted directory.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [the local preview](http://127.0.0.1:8000/) and stop the server with Ctrl+C. The site still shows and selects the email address if clipboard access is unavailable.

## Publish on GitHub Pages

1. Open [zyzcfzs/zyzcfzs.github.io](https://github.com/zyzcfzs/zyzcfzs.github.io) and keep the current version in Git history for rollback.
2. Copy the **contents** of the extracted ZIP into the root of the `main` branch. Replace the existing homepage and résumé. Keep `assets/`, `.nojekyll`, `README.md`, `index.html`, `style.css`, `script.js` and `Resume.pdf` together at the top level. Preserve capitalization. The old Jekyll configuration and image folder are unnecessary for this version.
3. Commit and push the changes. Under **Settings → Pages → Build and deployment**, choose **Deploy from a branch**, then **main** and **/ (root)**. Select **Save** if you changed these settings.
4. Check the Pages deployment in **Actions** and open [https://zyzcfzs.github.io/](https://zyzcfzs.github.io/). Refresh once and try the résumé, filters and links.

The ZIP itself is a transport file. Publishing the ZIP alone leaves Pages without an entry page. See [GitHub’s publishing source guide](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

## Update the content

| File | What to change |
| --- | --- |
| `index.html` | Introduction, project entries, work history, schools, credentials, links and social preview metadata |
| `style.css` | Colors, typography, spacing, card artwork, layout breakpoints and animation styles |
| `script.js` | Filters, project dialogs, mobile navigation, clipboard, sky animation and music |
| `Resume.pdf` | Public résumé with the phone number omitted. Review contact details before replacing it. |
| `assets/` | Locally bundled artwork, icons, typefaces and license notices |

### Add a project

1. Duplicate one `<article class="project">` inside `#grid`. Choose `games`, `apps` or `analytics` for `data-category`.
2. Edit the heading, summary, `.more-info` paragraph and tools line. Update each destination and accessible label. Keep only the links relevant to the project.
3. For new artwork, use a 2:1 image in `assets/`. Give the card art a unique class, for example `class="art garden"`, then add this rule to the stylesheet.

```css
.art.garden { background: url("assets/garden.webp") center / cover no-repeat; }
```

The first six entries appear by default. Change `featuredCount` in the script or reorder the HTML to choose the featured projects. Category filters search the entire gallery. With JavaScript disabled, all descriptions and direct links remain available.

### Project sources

| Project | Repository | Demo |
| --- | --- | --- |
| Puffin Dash | [bird](https://github.com/zyzcfzs/bird) | [Play](https://zyzcfzs.github.io/bird/) |
| Ringside Boxing | [boxing](https://github.com/zyzcfzs/boxing) | [Play on desktop](https://zyzcfzs.github.io/boxing/) |
| Coin Toss | [coin](https://github.com/zyzcfzs/coin) | [Open](https://zyzcfzs.github.io/coin/) |
| Folio | [notes](https://github.com/zyzcfzs/notes) | Open the repository’s index.html locally |
| Nova Drop | [tetris](https://github.com/zyzcfzs/tetris) | [Play](https://zyzcfzs.github.io/tetris/) |
| Klondike Solitaire | [solitaire](https://github.com/zyzcfzs/solitaire) | [Play](https://zyzcfzs.github.io/solitaire/) |

Each project runs separately from this portfolio. The demo addresses are maintained in the individual repositories. Updating the portfolio leaves those deployments independent. The remaining entries cover the Oracle, American Airlines and St. Philip’s projects, the [DFW booking app](https://github.com/zyzcfzs/Database-Project) and the [AI news generator](https://121-group3.netlify.app/).

## Design and accessibility

The visual theme pairs an evening Dallas skyline with illustrated project covers inspired by 16-bit games. Space Grotesk gives the headings a geometric shape and DM Sans keeps longer descriptions easy to read. The main palette uses midnight blue (`--page`), warm white (`--paper`) and peach (`--peach`), with spacing based on multiples of 4 and 8 pixels.

The background uses a static WebP image with canvas stars, fireflies and water reflections. Pause it from the lower right of the scene. The animation stops offscreen and starts paused for visitors who prefer reduced motion. Music is an optional synthesized chord loop that starts only after pressing the speaker control. Tab through links and controls, use Enter or Space on buttons and press Escape to dismiss a project or the mobile menu.

The two artwork sheets, `play.webp` and `work.webp`, each contain two columns and three rows. CSS displays one illustration at a time. Local SVG files and inline symbols replace remotely hosted logos. The pixel illustrations represent the projects and organizations and are unofficial. No remote font, icon, image or analytics service is required to render this page.

DM Sans and Space Grotesk are bundled under the SIL Open Font License 1.1. Retain the notices in [DMSans-OFL.txt](assets/fonts/DMSans-OFL.txt) and [SpaceGrotesk-OFL.txt](assets/fonts/SpaceGrotesk-OFL.txt).
