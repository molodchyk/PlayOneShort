# Play One Short for YouTube privacy policy

Effective 15 December 2026 · Version 1.0.2

Play One Short adds playback controls to desktop YouTube Shorts and can stop a clip at its end.

## What stays in Chrome

On a Shorts page the extension reads the current URL, clip and timestamp, player elements, playback events, time, duration and speed. It checks which control has focus to handle unmodified Space and arrow shortcuts. It does not log keystrokes or keep a record of videos, URLs, searches, comments or playback.

The storage permission saves five on/off preferences in chrome.storage.local within the current Chrome profile. The current clip state exists only in memory.

## Access and transfers

A content script runs on https://www.youtube.com/* so it can notice navigation to and from Shorts without a full reload. It works on the active Shorts player. It does not request access to browser history, other websites or a list of tabs.

Playback controls process clip information locally. Normal playback and navigation still use YouTube. The extension has no accounts, analytics, advertising, tracking, remote code or sale of user data. It does not share data with the developer or other parties for advertising, credit decisions or unrelated purposes. Incognito access is disabled.

## Your choices

Turn off controls individually, use Reset settings or switch playback controls off in the popup. Leave the clip to discard its playback state. Uninstalling the extension removes its Chrome extension storage.

## Optional feedback after removal

When you uninstall, Chrome opens [molodchyk.com](https://molodchyk.com/extensions/uninstall/#product=play-one-short&source=chrome) in a new tab. You can close it without answering. Like any website visit, loading the page sends a web request to the site and its host, Cloudflare. The part of the address after # contains only an identifier for the extension, browser family, extension version and Chrome interface language. The browser keeps that part out of the initial web request. The page uses it to show the right form and language. The link contains no user ID, settings or browsing data.

Only if you submit the form does Formspree receive those four fields, your selected reason and anything you enter in the optional comment, feature request or reply email fields. Formspree delivers your response to the developer to investigate problems, improve the extension and reply if requested. Please leave out private details. See [Formspree’s privacy policy](https://formspree.io/legal/privacy-policy/).

## Limited Use

The use of information received from Google APIs follows the [Chrome Web Store User Data Policy](https://developer.chrome.com/docs/webstore/program-policies/user-data), including the Limited Use requirements. Data is used only for the feature described above.

For questions, use the [project issue tracker](https://github.com/molodchyk/PlayOneShort/issues). Issues are public. Please leave out private browsing data and personal information.
