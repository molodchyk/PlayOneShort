# Play One Short for YouTube · reviewer notes

Version 1.0.2 · Chrome 120 or later · English and German

Give the viewer control over playback of a single desktop YouTube Short, including seeking and pausing at its end. No extension account, payment or separate service is needed. Incognito mode is disabled.

## Functional check

1. Open a desktop YouTube Short. Expand **One Short** if needed.
2. Pause, seek, skip in both directions and change speed. Check that the URL stays on the Short.
3. Seek near the end and play. Verify the replay button. Replay the clip.
4. Type a sentence with spaces in a text field without submitting it. Shortcuts should stay out of the way.
5. Turn off the end behavior, then disable playback controls. Reset from the popup and visit a normal watch page.
6. If YouTube presents an access check or restricts content, use another ordinary public clip after resolving access normally.

## Optional uninstall check

In a temporary profile, remove the extension. Confirm that Chrome opens the feedback page for Play One Short for YouTube on molodchyk.com. Check the icon, version 1.0.2 and interface language. The link must contain only product, source, version and lang in its fragment. Close the page without submitting. Installing, updating or starting Chrome should never open this page.

## Limits

The desktop Shorts viewer on www.youtube.com is the target. Native player changes, ads and competing extensions can change playback. Loop corrections are bounded to avoid a fight with other scripts. A hidden or unrecognized player may be left alone.

## Access

A content script runs on https://www.youtube.com/* so it can notice navigation to and from Shorts without a full reload. It works on the active Shorts player. It does not request access to browser history, other websites or a list of tabs. Playback controls process clip information locally. Normal playback and navigation still use YouTube. See the [privacy policy](../PRIVACY.md) and [Chrome disclosure](chrome-web-store-privacy-form.md).
