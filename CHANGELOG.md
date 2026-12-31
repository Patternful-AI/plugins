# Changelog

Versions follow the plugin's manifests (`node scripts/sync-version.mjs <version>` sets them all).

## 0.3.2

- The `patternful` skill names `find_workflows`' own settings, `goal` and `media`.
- The `patternful-polish-video` skill says it cuts the dead air at both ends of a video.

## 0.3.1

- Cursor: the plugin has its logo, and the README installs it from Cursor's marketplace.

## 0.3.0

- Four skills: restyle a video, swap the person in a video, text behind a person, and a 3D model from pictures.

## 0.2.1

- Results show in the conversation: once a set of runs has finished, the skills call `show_results`, which shows the pictures, clips and sounds as one card with Download. Each result's link is still given too.

## 0.2.0

The first public release.

- 34 skills: product photos, mockups, seamless patterns, ads, graphic design, photo editing, video, voice, music, sound and video editing.
- Manifests for Claude, Claude Code, Codex and Cursor, and the ChatGPT directory package in `openai/`.
- Each skill quotes the price before a run and waits for a yes; in Review mode a run above your approval threshold waits for your go-ahead on Patternful.
