# Editorial operations

Fixture mode serves the complete local edition without credentials. The same server models accept projected Sanity data. Use a dedicated development project or dataset for editorial verification. The published reader currently expects a public dataset.

1. Set `CONTENT_SOURCE=sanity`, `SANITY_PROJECT_ID` and `SANITY_DATASET` in the preview environment. Add the preview origin to the project's allowed CORS origins with credentials. Give editors individual Sanity accounts with the appropriate dataset permissions.
2. Open `/studio`. Create the fixed site settings, homepage and brand story documents. Create three hero scenes with approved photographs, then reference them from the homepage in display order. Create menu and journal categories before their items. Select homepage features and navigation in the singleton documents.
3. Enter Russian copy and both translations. The Studio warns on missing KK or EN entries. The reader falls back to Russian and logs missing field paths. Stable Latin slugs, prices in KZT, coordinates, dates and images are shared. Leave unverified business details empty. Keep demonstration locations marked as such. A scene can reference an approved Cloudinary video public ID when the environment sets `CLOUDINARY_CLOUD_NAME`.
4. Set a least-privilege server reader token in `SANITY_API_READ_TOKEN`. Open Presentation from Studio. The preview endpoint validates Sanity's preview URL secret. An authenticated draft request uses the selected perspective, uncached content and visual editing overlays. Incomplete collection rows may be omitted from preview while editors finish them. Use the exit button to clear browser draft mode.
5. Set `SANITY_REVALIDATE_SECRET` to a high-entropy secret. Configure a signed Sanity POST webhook at `/api/revalidate` for published creates, updates and deletes with projection `{_type}`. Public data is cached for 900 seconds and valid notifications expire the content tag. Check a publish and an unpublish in the development dataset.

The automated suite verifies fixtures, schema contracts, translations and request boundaries. End-to-end Sanity authentication, Presentation, content publication and signed delivery require the development project. The preview workflow has no production write operation. Supply real project values through environment settings.

### Location photography and visit details

Use the main location image for a wide establishing view. Add interior photographs in display order. The gallery is optional, and each image needs a localized caption that describes the view. On the public detail page, the visit information sits under the wide image. Provide verified localized address and opening hours as available. The directions link appears on non-demo locations with valid coordinates.

### Demo collection references

The fixture collection includes Americano, flat white and cortado in RU, KK and EN. Copy describes the drink styles from [The Starbucks espresso guide](https://about.starbucks.com/stories/2025/espresso-explained/) and [the Starbucks At Home flat white guide](https://athome.starbucks.com/recipe/flat-white). The entries are demonstrations. Publish the brand’s actual recipes, availability, prices and approved imagery only after verification.
