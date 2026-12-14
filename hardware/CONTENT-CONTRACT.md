# Hardware content conventions

Keep one maintained source for every hardware fact or attachment. Use the
existing product/accessory directories and English customer-facing Markdown.
Preserve source URLs, document revisions, licensing and the distinction between
specifications, inspection and measured validation. Do not fill unknown fields
with assumed support or certification claims.

A new public page is registered in its product's `products/<board>/hardware-map.json`
(`{schema_version: 1, product, routes, assets}`) with its source, route and
document identity; routes stay under `<board-id>/`, originals under
`docs/<board-id>/`, and every source inside `products/<board>/`. Register
downloadable assets and images there as well; never maintain a second editable
copy merely to preserve a URL. `../content/hardware-map.json` maps the shared
accessory section only.

Accessories are listed per product in `products/<board>/accessories.json`
(`{schema_version: 1, product, updated, accessories}`). Each entry has an `order`
number that sorts the website list; an accessory listed by several boards must
be identical in each file. `accessories/accessories.json` keeps the shared note. Website
generation and styling are implemented in developer.

Training is author material and do not enter product navigation.
Run `npm test` from the mo-docs root and use developer's integrated preview for
page, link, media and mobile/desktop verification.
