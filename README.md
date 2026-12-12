# Personal WebPage

## Updating content

All the content lives in the `data/` folder. Edit those files; you don't need to touch the HTML or CSS.

| File | What it holds |
| --- | --- |
| `data/profile.js` | Name, intro line, photo, résumé, email, links (GitHub, LinkedIn, SERC profile) and the About paragraphs |
| `data/news.js` | Dated updates (section stays hidden while empty) |
| `data/about.js` | The "Currently" block and quick facts in About |
| `data/research.js` | Research intro line and entries (`featured: true` highlights one) |
| `data/experience.js` | Teaching, internships, jobs |
| `data/publications.js` | Papers (shows "Coming soon" while empty) |
| `data/education.js` | Degrees, CGPA / percentages and coursework by semester |
| `data/projects.js` | Project cards |
| `data/achievements.js` | Achievements, grouped |
| `data/skills.js` | Skill groups shown under About |

Tips:

- Text goes inside quotes, and items in a list are separated by commas.
- In text you can write `**bold**`, `*italic*` and `[link text](https://…)`.
- Empty fields (`""`) are hidden, and a section with no entries disappears (except Publications, which shows "Coming soon").
- To replace the photo or résumé, put the new file in `media/` and update the path in `data/profile.js`.

If a section disappears after an edit, there's usually a missing comma or quote in the file you just changed.

## Files

- `index.html`: page layout (sections and empty slots)
- `scripts/render.js`: fills the page from `data/`
- `scripts/main.js`: theme toggle, mobile menu, scroll effects
- `styles/main.css`: all styling
