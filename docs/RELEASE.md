# Deployment and maintenance

## Environments

Import the GitHub repository into the approved Vercel team as a Next.js project. Use the repository root, Node 24, the pinned pnpm version, `pnpm install --frozen-lockfile` and `pnpm build`. Confirm the approved production branch and branch protections before enabling Git deployment. Use `development/m-coffee` for preview deployments. Record the Vercel deployment URL and Git commit SHA together. [Vercel GitHub integration](https://vercel.com/docs/git/vercel-for-github)

| Setting                               | Review environment                                             | Production                                                |
| ------------------------------------- | -------------------------------------------------------------- | --------------------------------------------------------- |
| `SITE_URL`                            | Review origin for canonical and sitemap checks                 | Approved public HTTPS origin                              |
| `CONTENT_SOURCE`                      | `fixture` for visual review or `sanity` for integration review | `sanity` with approved published content                  |
| `SANITY_PROJECT_ID`, `SANITY_DATASET` | Dedicated development project or dataset                       | Approved published dataset                                |
| `SANITY_API_READ_TOKEN`               | Least-privilege reader for visual editing                      | Server-side reader only when editorial preview is enabled |
| `SANITY_REVALIDATE_SECRET`            | Secret for the development webhook                             | Separate production webhook secret                        |
| `CLOUDINARY_CLOUD_NAME`               | Optional for approved video tests                              | Set if approved hero scenes use hosted video              |

Set secrets through environment settings. The public Sanity adapter reads published documents from a public dataset. Confirm that the chosen dataset is appropriate for this contract. Vercel preview responses include a noindex header. Connect Studio and the signed webhook using the [editorial setup guide](CMS.md).

## Release verification

1. Verify GitHub Actions for the candidate SHA and build that SHA as a review deployment. Check the three locale entry points, product detail disclosures, branch and journal detail routes, missing pages, and locale-preserving navigation. Confirm canonicals, sitemap and crawler rules at the intended origin.
2. Sign in to Studio with an editorial account. Confirm that draft edits are visible to editors and absent for ordinary visitors. Check visual overlays, perspective changes, refresh after edits and exit from preview. Publish and unpublish an approved test record in the development dataset. Compare the signed webhook result and public cache refresh with the published state.
3. Obtain approval for RU, KK and EN copy, menu entries, addresses, hours, contacts, coordinates and usage rights for the final imagery. Replace illustrative fixtures and check that live records and screenshots match the approved edition. Verify MapLibre attribution, marker selection, directions and the list fallback from the review origin. Validate Cloudinary playback, posters and reduced motion if video is enabled.
4. Repeat mobile performance and accessibility checks against the hosted candidate. Record the deployment URL, commit, reviewed content revision, CI result, approval and known limitations. Mark the release ready and promote only after production authorization.

## Rollback and operations

Record the previous healthy production deployment before promotion. If the promoted release fails, use the Vercel dashboard to roll back to that deployment. Recheck core routes, canonical and security headers, and whether the restored app can read the current CMS schema. A deployment rollback restores application code and routing. For an editorial issue, correct or restore the affected content through Sanity and verify cache refresh separately. A first public release needs an agreed fallback before promotion because there is no previous production deployment to restore. [Vercel Instant Rollback](https://vercel.com/docs/instant-rollback)

Check GitHub Actions after dependency or content-contract changes. Review the three locales and public cache after publishing major editorial changes. Retest deployed preview authentication, media and map requests after changes to environment variables or the Content Security Policy. Keep credential rotation and editor access in the account owner's service dashboards.
