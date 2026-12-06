---
id: 3
date: 2026-12-06
tool: OpenCode
model: big-pickle (opencode)
stage: debugging
---

## Prompt summary
Reported broken symbols ("????") in language texts after update.

## Exact prompt
TODO: paste exact prompt reporting mojibake/???? issue.

## Complete response
TODO: paste complete response. Summary: identified PowerShell encoding corruption and rebuilt locale JSON files as UTF-8; fixed broken symbols in HTML.

## Output used
UTF-8 JSON rewrites and HTML symbol fixes.

## Problems found
Mojibake in RU/KK/TR/KO JSON and some HTML punctuation.

## Changes made
Rebuilt `src/i18n/ru.json`, `kk.json`, `tr.json`, `ko.json`; fixed HTML dash/copyright issues.

## Verification sources
Python checks for key parity, missing keys, mojibake markers; manual text sampling.
