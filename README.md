# Play One Short for YouTube

Watch a single Short at your own pace. Scrub or skip five seconds, change speed and replay when you choose. This runs alongside the desktop player without opening a different URL.

## Using the extension

Open a desktop YouTube Shorts link. The control panel appears to the left when space allows. On a narrow window, expand **One Short**. Use **−5** or **+5**, the seek bar, the speed picker or the central play button. The minus in the corner minimizes the panel.

With keyboard controls on, Left and Right seek and Space plays or pauses. Text fields, focused controls and modifier shortcuts are excluded. When **Stop at the end** is on, the panel offers **Replay**. The popup lets you switch each feature off or reset the defaults.

Shared links support a time in seconds, a value such as `1m4s`, or a `start` parameter. The extension respects a playback position that YouTube has already set. It does not force the regular player, remove Shorts from the feed, change playlists or manage site-wide autoplay.

## Scope and limits

The desktop Shorts viewer on www.youtube.com is the target. Native player changes, ads and competing extensions can change playback. Loop corrections are bounded to avoid a fight with other scripts. A hidden or unrecognized player may be left alone.

## Build and load in Chrome

Use Node.js 22 or newer and Chrome 120 or newer. From a clean checkout run

```sh
npm ci
npm run package
```

Open `chrome://extensions`, turn on Developer mode, choose **Load unpacked** and select `build/chrome`. Refresh an already open page before testing. The Chrome ZIP is in `dist/`. The extension UI and store descriptions are available in English and German.

## Checks and source layout

- `npm test` exercises the feature logic with the Node test runner.
- `npm run check` also builds and checks manifest access, scripts, icons, localization and uninstall URL registration in the bundled worker.
- `npm run package` runs the checks and creates a ZIP of the reviewed runtime files.
- `npm run check:store` checks the store copy, links, screenshots and promotional image dimensions.
- `src/app` contains entry points, `src/features` contains behavior, `src/platform` contains Chrome integration and `src/ui` contains common page controls.
- [Manual verification](docs/reviewer-notes.md) and [store copy](store-listing/chrome-web-store/listing/en.txt).

## Privacy

The storage permission saves five on/off preferences in chrome.storage.local within the current Chrome profile. The current clip state exists only in memory. Playback controls process clip information locally. Normal playback and navigation still use YouTube. See the [privacy policy](PRIVACY.md).

When you uninstall, Chrome opens an optional feedback form on molodchyk.com. You can close it without answering. Only submitted answers go to the developer via Formspree.

## License

[Source code](https://github.com/molodchyk/PlayOneShort) is available under [GNU GPL version 3 only](LICENSE).

## Support

If this extension saves you time and you want to support its development:

[![Buy Me a Coffee](https://img.shields.io/badge/Buy%20Me%20a%20Coffee-support-FFDD00?logo=buymeacoffee&logoColor=000)](https://buymeacoffee.com/molodchyk)
[![Patreon](https://img.shields.io/badge/Patreon-support-F96854?logo=patreon&logoColor=fff)](https://www.patreon.com/OMolodchyk)
