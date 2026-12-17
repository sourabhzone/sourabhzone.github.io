# Portfolio

Live site: https://sourabhzone.github.io

## Adding and removing photos

Each category has its own folder inside `images/`:

| Folder | Shown on the site as |
|---|---|
| `images/star-trails/` | Star trails |
| `images/sunsets/` | Burning horizon |
| `images/blooms/` | Jacaranda |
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
