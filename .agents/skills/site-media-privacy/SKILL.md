---
name: site-media-privacy
description: Prepare a client's customer photos and videos for a public website. Covers converting and compressing, stripping GPS/EXIF, reviewing for people, children, house numbers and plates, blur-vs-remove decisions, owner sign-off and an independent second check. Use when the owner hands over job photos, testimonial videos, a media folder or Google Maps photos, or when asked to "process pictures", "privacy review" or "blur".
---

# Customer media and privacy

This was the strongest part of the last build. Copy it as-is.

## Setup

- **Originals are an archive, never an upload source.** They stay untouched, outside the repo tree (they carry GPS, children, house numbers). All work happens on a `(web)` copy, also outside the repo.
- Write the owner's rules into PROJECT.md › Media and privacy before reviewing. Typical rules: no children; no house numbers or license plates; crew only from behind; consent needed per client.
- Remove vs blur: **remove** when a person is the subject; **blur** when the problem is a small detail in a photo of the work.

## Convert

- Photos: HEIC/JPG → WebP at 2400px long edge, EXIF and XMP stripped. Verify the strip (count how many originals had GPS and say so).
- Video: H.264 MP4 (720p for the web), metadata stripped.
- Write a compression report (counts, sizes before/after).
- Missing tools on this Mac: no ImageMagick, no `timeout`, and ffmpeg may lack `drawtext` and a WebP encoder. Check before promising, and use Pillow or `sips` as fallbacks.

## Review

1. **By eye** on numbered contact sheets: every file has an ID shown on the sheet.
2. **Machine detection** on all files: faces, humans, text/OCR (Apple Vision works locally).
3. **Videos:** one frame every 2 seconds plus detection; blur fixed spans and re-check frames on both sides of each span. Flag the **audio as unchecked**: spoken surnames and addresses stay in it even when captions omit them.
4. Apply the owner's rules. Record each decision in a table: file, issue, action (remove/blur/keep), reason.
5. Blurs: use rectangles, not feathered ellipses (a face showed through one), and cover every instance (all framed photos on a wall, not only the left-hand ones).

## Owner sign-off

A plain-text, pasteable email listing exactly what is removed or blurred and why, plus a one-paragraph GPS explanation. Answer labeling questions from the evidence before asking. Every claim must match what was checked (see `site-content` › Owner emails). Show it to the user; don't send it.

## Second check

- An **independent second session** re-checks every blur and remove call and a sample of the exteriors (use `site-delegate` for the brief).
- **A slip triggers a sweep of the whole set.** If anything was missed once (a house number on siding), rerun text detection over every file, not just the one set.

## Signed-in scraping (Google Maps etc.)

Only under the user's explicit rule. Observe, take only the photos needed, and end the session with sign-out proof (screenshots of the account chooser and the service, signed out).

## Hand-off to upload

The upload uses the `site-content` imports, from the `(web)` folder only. Put the decision table and the final counts in a report file the upload session reads in full.
