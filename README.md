# Centered on North website concept

A concept redesign for Centered on North, the Pilates and wellness studio at 435 W North Avenue in Chicago. Built by Jason Kemp as a pitch. It is not the studio's live site. Nothing here books a class or charges a card.

The idea is simple. A new visitor should be able to see how to start, what it costs and when classes run from the first screen, and reserve a class or request a private session without hunting through menus. Mindbody stays in place behind the site.

## What is in the folder

```
index.html        All pages in one file. Each page is a <section data-view="...">.
css/site.css      All styles. Colors and fonts are set at the top in :root.
js/site.js        Schedule data, booking demo, forms, staff inbox, page switching.
img/              Photos (webp) and two "before" screenshots.
README.md         This file.
```

No build step and no framework. Open `index.html` in a browser or serve the folder with any static host.

The look is built from three things: the studio's own photography run full width, the studio's aqua used as whole blocks of color, and a zigzag reformer spring as the one repeating mark. Each class has its own color in the weekly schedule. The parking map on the Visit page is an inline SVG sketch drawn from the studio's written parking notes, so check it against the street before launch.

Pages use plain hash links so no server setup is needed: `#home`, `#classes`, `#private`, `#wellness`, `#pricing`, `#team`, `#events`, `#visit`. The demo staff inbox is at `#admin` and is not linked from the menu.

## How to edit the common things

- **Class times, instructors and class descriptions:** the `DATA` block at the top of `js/site.js`. Each line in `week` is day, start time, class, instructor. Times were read from the studio's public Mindbody schedule for November 22 to 28, 2026, which was a holiday week.
- **Prices:** the price tables in `index.html`. Search for the dollar amount. Prices appear on the page for that service and again on the Pricing page, so change both.
- **Mindbody link:** search for `mindbodyonline.com` in `index.html` and in `js/site.js`.
- **Phone, address, directions link:** search for `255-8883` and `435 W North` in `index.html`.
- **Opening hours:** not on the site yet. The studio's current site does not list them, so they were left off until the owner confirms. Add them to the Visit page and the footer.
- **Colors and fonts:** the `:root` block at the top of `css/site.css`.
- **Class colors:** `--c1` to `--c7` in `css/site.css`, matched to class names in the `COLORS` block in `js/site.js`.
- **Start here panels:** the three `<article data-panel="...">` blocks on the home page in `index.html`.

## Photos to replace before launch

Every photo below was taken from the studio's own public website for this preview only. Before launch, swap each for an original file supplied by the owner, keeping the same file name and roughly the same shape.

| File | Shows | Action |
| --- | --- | --- |
| `img/studio-reformers.webp` | Three people on reformers (homepage hero, full width, 2000px wide) | replace with owner-supplied photo before launch |
| `img/group-class.webp` | Two people with Pilates rings | replace with owner-supplied photo before launch |
| `img/private-session.webp` | Instructor guiding a client | replace with owner-supplied photo before launch |
| `img/reformer-stretch.webp` | Side stretch on a reformer | replace with owner-supplied photo before launch |
| `img/stretch-therapy.webp` | Stretch therapy on a table | replace with owner-supplied photo before launch |
| `img/sarah-cohen.webp` | Sarah Cohen, wide portrait on the homepage | replace with owner-supplied photo before launch |
| `img/team-sarah.webp` | Sarah Cohen | replace with owner-supplied photo before launch |
| `img/team-lynne.webp` | Lynne Alberding | replace with owner-supplied photo before launch |
| `img/team-kathrine.webp` | Kathrine Kitzinger | replace with owner-supplied photo before launch |
| `img/team-jeremy.webp` | Jeremy Brown | replace with owner-supplied photo before launch |
| `img/team-kari.webp` | Kari Schwager | replace with owner-supplied photo before launch |
| `img/team-shannon.webp` | Shannon Hershman | replace with owner-supplied photo before launch |
| `img/team-amy.webp` | Amy Young | replace with owner-supplied photo before launch |
| `img/before-home-mobile.webp` | Screenshot of the current homepage | delete at launch with the About this concept panel |
| `img/before-classes-mobile.webp` | Screenshot of the current schedule page | delete at launch with the About this concept panel |

The studio logo is not used. The name is set in type.

## What is real and what is a demo

Real: the address, phone number, prices, class names, class descriptions, instructor names and bios (all from the studio's website and its public Mindbody schedule), the Mindbody link, the Instagram link, the BASI link and the directions link.

Demo: class booking and every form. They save to the visitor's own browser (localStorage) and appear in the demo inbox at `#admin`. Nothing is sent anywhere. The inbox has no login. In production the forms would post to a real backend and the inbox would sit behind a staff login. Jason has used Supabase auth for this on a past build.

The site never shows class availability because the concept cannot see it.

## Put it on GitHub Pages

1. Create a new public repository on GitHub, for example `centered-on-north`.
2. From this folder:
   ```
   git init
   git add .
   git commit -m "Centered on North website concept"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/centered-on-north.git
   git push -u origin main
   ```
3. Add an empty file named `.nojekyll` at the top level and push it. This tells GitHub Pages to serve the files as they are.
4. On GitHub open Settings, then Pages. Under Build and deployment choose Deploy from a branch, pick `main` and `/ (root)`, and save.
5. After a minute the site is live at `https://YOUR-USERNAME.github.io/centered-on-north/`.

All paths are relative, so it works from a project address like that one.

## Launch checklist

- [ ] Owner confirms prices, the Class20 offer, opening hours, team list and which email receives requests.
- [ ] Replace every photo in the table above with owner-supplied originals.
- [ ] Remove the "About this concept" panel, the concept note in the top bar and footer, and the two before screenshots.
- [ ] Remove `<meta name="robots" content="noindex, nofollow">` from `index.html`.
- [ ] Add LocalBusiness schema (name, address, phone, hours, geo, sameAs) to `index.html`.
- [ ] Connect the class list to the studio's Mindbody account so times and cancellations stay current, and send Reserve to Mindbody checkout for the chosen class.
- [ ] Swap the demo forms for a real backend and put the staff inbox behind a login.
- [ ] Add a real page title and description, a favicon from the owner's brand files and a social share image.
- [ ] Point centeredonnorth.com at the new host and redirect the old page addresses (`/class-schedule`, `/new-index-1`, `/our-team`, `/what-we-offer`, `/gift-certificates`, `/faq`, `/connect`).
- [ ] Test on a phone: book a class, send each form, tap Call and Directions.
