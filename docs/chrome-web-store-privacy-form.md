# Chrome Web Store privacy fields

```text
[privacy]
single_purpose:
Give the viewer control over playback of a single desktop YouTube Short, including seeking and pausing at its end.

permission.storage:
Stores five local switches for playback controls, keyboard shortcuts, the panel, shared timestamps and end behavior.

host_permission:
The content script is limited to https://www.youtube.com/*. YouTube can enter the Shorts viewer without a page reload. The extension identifies the current Shorts URL and active player there to handle timestamps, playback controls and the loop flag.

remote_code:
no

privacy_policy_url:
https://github.com/molodchyk/PlayOneShort/blob/main/PRIVACY.md

data_usage.personally_identifiable_information:
no

data_usage.health_information:
no

data_usage.financial_payment_information:
no

data_usage.authentication_information:
no

data_usage.personal_communications:
no

data_usage.location:
no

data_usage.web_history:
yes

data_usage.user_activity:
yes

data_usage.website_content:
yes

certification.no_sell_or_transfer:
yes

certification.no_unrelated_use:
yes

certification.no_creditworthiness:
yes
```

## Optional uninstall survey

Chrome opens the feedback page on molodchyk.com after removal. Its URL fragment contains only the product, browser family, extension version and Chrome UI language. The separate web form sends these fields and the answers to Formspree only on submission. A reply email is optional. See the [privacy policy](../PRIVACY.md#optional-feedback-after-removal).

## Scope of local data handling

On a Shorts page the extension reads the current URL, clip and timestamp, player elements, playback events, time, duration and speed. It checks which control has focus to handle unmodified Space and arrow shortcuts. It does not log keystrokes or keep a record of videos, URLs, searches, comments or playback. Playback controls process clip information locally. Normal playback and navigation still use YouTube.
