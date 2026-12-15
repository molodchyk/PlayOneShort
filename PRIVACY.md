# Play One Short for YouTube privacy policy

Effective 15 December 2026 · Version 1.0.0

Play One Short adds playback controls to desktop YouTube Shorts and can stop a clip at its end.

## What stays in Chrome

On a Shorts page the extension reads the current URL, clip and timestamp, player elements, playback events, time, duration and speed. It checks which control has focus to handle unmodified Space and arrow shortcuts. It does not log keystrokes or keep a record of videos, URLs, searches, comments or playback.

The storage permission saves five on/off preferences in chrome.storage.local within the current Chrome profile. The current clip state exists only in memory.

## Access and transfers

A content script runs on https://www.youtube.com/* so it can notice navigation to and from Shorts without a full reload. It works on the active Shorts player. It does not request access to browser history, other websites or a list of tabs.

The extension makes no network requests of its own. Normal playback and navigation still use YouTube. The extension has no backend, accounts, analytics, advertising, tracking, remote code or sale of user data. It does not share data with the developer or other parties for advertising, credit decisions or unrelated purposes. Incognito access is disabled.

## Your choices

Turn off controls individually, use Reset settings or switch playback controls off in the popup. Leave the clip to discard its playback state. Uninstalling the extension removes its Chrome extension storage.

## Limited Use

The use of information received from Google APIs follows the [Chrome Web Store User Data Policy](https://developer.chrome.com/docs/webstore/program-policies/user-data), including the Limited Use requirements. Data is used only for the feature described above.

For questions, use the [project issue tracker](https://github.com/molodchyk/PlayOneShort/issues). Issues are public. Please leave out private browsing data and personal information.
