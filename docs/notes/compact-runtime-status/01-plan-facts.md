# Compact app status — scope and fact brief

Copyright © 2026 Christopher Snow.

The owner requests a uniform lower-right runtime/offline badge across the labs. The published Video Lab has one native App status disclosure, exposing independent release and full offline readiness and preserving the two app entries; its persistent closed text chips consume header space. The existing FFmpeg/ffprobe notebook editor owns execution status and logs. There is no header execution control to add or redesign.

Adapt the official Pico Embedded Systems Lab's 24 px Material cloud-download icon, 15 px overlaid badge, and status palette. Keep App status's single-line name, version/offline status announcements, existing update cue, panel actions, scoped service-worker readiness, and native summary keyboard/touch behavior. Never conflate a failed release check or learner command with unavailability of a previously verified copy. Retain updates and actual download cancellation, failure and recovery semantics.

Use the app-owned React component/style only; the synchronised platform stays untouched. Add real-browser tests for all viewport dimensions/themes and actual worker transfer/failure/pause/recovery/removal, with real FFmpeg offline command completion and learner error. Re-run existing update/offline and runtime tests. Reader, sceptic and independent checker should inspect the production build, and report actual findings and limitations.

## Independent reader and sceptic findings

The independent review of b7bdf68d2 demonstrated with two actual asset builds that the first implementation's update dot masked both a verified complete current copy and a subsequent corrupted-cache failure. Preserve the 15 px lower-right status unconditionally and render the distinct 10 px release update dot at the upper-right of the icon. A paused update is not a failure of a verified current copy. Both state descriptions remain accessible and the App status panel remains the way to prepare and recover.
