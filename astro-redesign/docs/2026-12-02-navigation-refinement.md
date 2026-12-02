# Navigation refinement — 2 December 2026

## Design decision

Preserve the existing homepage brand placement, approved art, desktop destination set and direct Desk entry. Replace the small mobile dropdown on both homepage and secondary pages with one shared, deliberately composed ivory directory. Three main routes distinguish software, human services and creator campaigns; supporting links remain quieter. This directory belongs to the same Inter, warm-paper and plum system as the rest of the website.

Primary material: current `Hero.astro`, `SiteNavigation.astro`, route configuration, and `DESK_PRODUCT_AND_HOMEPAGE_BASELINE.md`. No new capability, price or delivery claim was added.

## Research

Current first-party navigation structures inspected:

- [Instrument](https://www.instrument.com/): compact primary links with an explicit larger menu and separated supporting destinations.
- [Red Antler](https://www.redantler.com/): concise destination labels, with additional company routes grouped separately.
- [Pentagram](https://www.pentagram.com/): short primary navigation and a distinct supporting directory.

These informed hierarchy and destination economy. Their colors, fonts and brand compositions were not transplanted. Research inspection used rendered web text; it is not a claim of completed visual browser comparison.

## Implementation

`PrimaryNavigation.astro` is shared by both headers. A native `<dialog>` supplies top-layer rendering, focus containment, Escape dismissal and focus return. This avoids the hero's overflow clipping the menu. Opening locks body scrolling; closing restores its previous value. Resizing above the mobile breakpoint closes the dialog. All links are normal anchors. A no-JavaScript fallback remains available.

The directory scrolls inside the available dynamic viewport, accounts for safe areas and keeps links at least 44px tall. Its entry uses only opacity and a 12px translation over 240ms, with the existing `--desk-ease` curve. Keyboard opening and reduced-motion preference bypass the movement. No framework or motion dependency was added.

## Verification boundary

Source review confirms the old duplicate menu scripts are removed and the hero body/artwork is untouched. Browser verification and the integrated build are owned by the main implementation pass. The first isolated browser attempt was blocked by an existing browser-profile lock; do not treat this note as a visual-QA pass.


## Integrated browser checks

Root verified the menu on320×568,390×844 and768×1024. Dialog opened without horizontal overflow; short-screen menu scrolled; keyboard Enter put focus on Close; Escape restored focus and body scroll; resizing to desktop closed the menu. The final production build and deployed checks are recorded in the companion demo/navigation report.
