# Christmas collection asset manifest

The Christmas collection is intentionally unpublished. No draft reaches checkout, inventory, or product search.

For every approved artwork, prepare:

- `static/media/christmas/<slug>/listing.webp` — 1600 × 2000 px minimum, sRGB WebP.
- `static/media/christmas/<slug>/detail.webp` — 2000 px long edge, detail or installed product photograph.
- `static/media/christmas/<slug>/social.jpg` — 1200 × 630 px approved social crop.
- Optional mural panels only after configuration is final, as `panel-1.webp` through `panel-9.webp`.

Owner publish checklist:

1. Confirm artwork ownership and product photography approval.
2. Confirm actual format, dimensions, price, inventory SKU, and magnetic-surface guidance.
3. Add an explicit available catalog entry only after steps 1–2.
4. Add inventory separately; never reuse Halloween prices, capacity, or SKU values.
5. Verify a test-mode Stripe session and reservation before enabling checkout.

Never place customer uploads, production files, private orders, source PSD/AI files, or ZIP archives in `static/`.
