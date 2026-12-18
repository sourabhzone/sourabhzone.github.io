# Portfolio

Live site: https://sourabhzone.github.io

## Adding and removing photos

Each category has its own folder inside `images/`:

| Folder | Shown on the site as |
|---|---|
| `images/concerts/` | Live concerts |
| `images/vehicles/` | Machines |
| `images/portraits/` | Faces |
| `images/landscapes/` | Wide open |
| `images/star-trails/` | Star trails |
| `images/sunsets/` | Burning horizon |
| `images/aerials/` | From above |
| `images/golden-hour/` | Last light |
| `images/weddings/` | Two people, one frame |

- **Add a photo:** open the folder on GitHub, click *Add file, then Upload files*, drop your images, commit.
- **Remove a photo:** open the file on GitHub, click the bin icon, commit.
- The site updates about a minute after each commit. No code changes needed.
- Tip: export photos about 2000 px on the long side (JPG, under 1 MB each) so the site stays fast.

## Choosing the display (cover) image of a category

Pick either way:

1. **Rename** the photo so its name starts with `cover`, for example `cover-milkyway.jpg`.
2. **Or** edit `categories.json` and set `"cover"` to the exact file name, for example `"cover": "IMG_2041.jpg"`.

If you do neither, the first photo (alphabetical) is used. `categories.json` also controls each category's title, label and order; use `|` in a title to force a line break.

## Adding a new category

1. Add a block to `categories.json` with a new `id`.
2. Create the folder `images/<id>/` and upload photos into it.

## Videos

The **Videos** section shows everything in the `videos/` folder, plus any links you list.

- **Upload a video file:** put `.mp4`, `.webm` or `.mov` files in `videos/`. The card title comes from the file name (`goa-sunset.mp4` shows as "Goa sunset").
- **Thumbnail:** upload a picture with the same name (`goa-sunset.jpg`) next to the video. Without one, the video's first frame is used.
- **Size limits:** GitHub's web upload accepts files up to 25 MB, and any file over 100 MB is refused. For longer or bigger videos, upload to YouTube or Vimeo and add a link instead.
- **YouTube / Vimeo link:** edit `videos.json` and add to the list, for example:

```json
{ "links": [ { "title": "Goa monsoon reel", "url": "https://www.youtube.com/watch?v=VIDEO_ID" } ] }
```

Links to other sites (such as Instagram reels) open in a new tab instead of playing on the page.

## Landing photo

The big photo on the landing screen is `images/hero.jpg`. Replace that file (keep the name) to change it. A wide photo, about 2000 px across, works best.

## Google Drive folder (optional)

A Drive folder called **Portfolio Images** has one sub-folder per category, named exactly like the folders in `images/` (`concerts`, `vehicles`, `portraits`, `landscapes`, `star-trails`, `sunsets`, `aerials`, `golden-hour`, `weddings`).

Connect it either with a free Apps Script link (`drive.scriptUrl`, using `drive-script.gs` in this repo, no Google Cloud account needed) or with a Google API key (`drive.apiKey`). Once one of them is filled in and the Drive folder is shared as "Anyone with the link", every photo you drop in a sub-folder appears on the site in that category, and disappears when you delete it. Drive photos are shown together with the ones in this repo. To pick a cover from Drive, name the file starting with `cover` or put its exact file name in `categories.json`.

## Likes

Visitors can double tap (or double click) anywhere on the site to like it, or tap the heart in the corner. The count is shared by everyone and stored in the Apps Script (`drive-script.gs`), so that script must be deployed with **Who has access: Anyone**. Inside a category gallery, double tapping a photo likes that photo instead, and every photo shows its own count in the bottom-right corner. Each browser can add one like per photo and one for the site. To reset the counts, open the script's Project settings and edit the `likes` (site) or `k_...` (photos) script properties.
