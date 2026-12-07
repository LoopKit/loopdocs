## Overview

!!! abstract "Summary"
    - Check your iPhone against the [Compatible Device](#compatible-device) list
        * Update to the newest *iOS* your phone supports
    - Make sure the phone has good battery life
    - Turn off automatic updates

!!! question "FAQs"
    - **"Can I use an Android phone?"** No. See the [AndroidAPS documentation](https://androidaps.readthedocs.io/en/latest/).
    - **"Can I use an iPad?"** It has not been tested. The *Loop* app is designed and tested for the iPhone.
    - **"Does my iPhone need a cell plan?"** No. The *Loop* app talks to your CGM and pump directly, without the internet. A cell plan helps if others follow you with *Dexcom Follow* or <code>Nightscout</code> when you are away from Wi-Fi.
    - **"What watches work with the *Loop* app?"** The *Loop* app works with *Apple Watch*; see [Watch Hardware and OS Requirements](../operation/features/watch.md#watch-hardware-and-os-requirements). Support for some *Garmin* and *Pebble* watches is being developed; it is not in the released app.

## Which Devices Are Compatible?

The *Loop* app runs on an iPhone. By default, it saves your glucose, insulin and carbohydrate records to the *Apple Health* app. It also keeps its own records: 7 days in *Loop* 3 and 90 days in *Loop* 4.

Keep your iPhone on the newest *iOS* it supports. Newer *iOS* versions have security fixes, and the *Loop* app, CGM apps and companion apps need them.

!!! warning "Check Your CGM App's Phone Requirements"
    Your CGM maker decides which phones and *iOS* versions its app supports, and those lists change over time. Before you buy a phone or update *iOS*, check your CGM maker's compatibility list. A phone on the list below may not work with your CGM app.

### Compatible Device

These iPhones are compatible with the *Loop* app. Use the latest release of the *Loop* app.

| iPhone | *iOS* |
|---|---|
| iPhone 18, all variants | 27 |
| iPhone 17, all variants (including 17e) | 26, 27 |
| iPhone 16, all variants | 18, 26, 27 |
| iPhone 11, 12, 13, 14 and 15, all variants | 18, 26, 27 |
| iPhone SE (2nd generation, 2020, or newer) | 18, 26, 27 |

!!! note "iPhone 16 and iPhone 17e with Omnipod DASH"
    Older versions of the *Loop* app had trouble with some DASH pods on the iPhone 16 and iPhone 17e. The latest release works well. See [Keep Alive: Atlas or InPlay DASH pod](../faqs/omnipod-faqs.md#keep-alive-atlas-or-inplay-dash-pods){: target="_blank" }.

### Not Supported

**These phone models are no longer supported:**

- iPhone XS and XR, all variants
- iPhone X, all variants
- iPhone 8 and older

## Find Your *iOS*

To find your *iOS* version, go to Settings, General, About and look at the `iOS Version` line.

![phone current iOS display](img/ios.svg){width="300"}

Do not use a beta *iOS* version. (If you are not sure what that means, you are not using one.)

### Developer Mode - *Mac* Build Only

If you build with *Xcode* on a *Mac*, the phone (and watch) must have Developer Mode turned on. The steps are in [Build the *Loop* App: Developer Mode](../build/build-app.md#developer-mode). You do not need Developer Mode if you use [Build with Browser](../browser/bb-overview.md).

## Battery Health

Make sure your phone's battery is in good health. Your phone becomes a critical health device, and it needs to keep working.

* Make sure a charger and cord are in your diabetes supplies
* Consider buying a battery pack, keep it charged, and add it to your travel bag

!!! tip "Low Power Mode"
    Some people report that the *Loop* app keeps working with the phone locked in [Low Power Mode](https://support.apple.com/en-us/HT205234); others get red loops. Test it on your phone if you want to use it. Otherwise, avoid Low Power Mode.

## Use Automatic Time

Set the phone to automatic time. Do not change the time on the phone that controls your insulin, for example to get ahead in a game.

Read [The *Loop* Phone Must be on Automatic Time](../faqs/time-faqs.md#the-loop-phone-must-be-on-automatic-time).

## Turn Off Automatic Updates

*Apple* releases *iOS* updates often. Many include important security fixes.

**Install each *iOS* update soon after the all-clear is given for using it with the *Loop* app.**

If your *Mac* cannot build for the latest *iOS*, switch to [Build with Browser](../browser/bb-overview.md).

!!! important "Update While Awake and Aware"
    Turn off automatic install of updates, so an update does not happen in the middle of the night. Update when you are awake and can check the *Loop* app afterward.

    * **Major updates**, for example *iOS* 26 to *iOS* 27: wait for the all-clear. It usually comes after the first bug-fix release, such as *iOS* 27.1, and may need a new version of the *Loop* app.
    * **Minor updates**, for example *iOS* 27.1 to *iOS* 27.2: update at your earliest convenience.

### Why Turn off Automatic Updates?

* Once you install an *iOS* update, you cannot go back
    * Some *iOS* updates require updates to *Xcode* and *macOS* before you can build the *Loop* app with a *Mac* again
    * Rarely, an *iOS* update has stopped the *Loop* app from working until it was updated and rebuilt
* With automatic updates off, you choose when to update and are not caught without your *Loop* app
* Search the internet for the steps for your phone:
    1. Let your phone download updates automatically
    1. Choose to install updates manually

When an *iOS* update comes out, check the [_<span translate="no">Loop and Learn</span>_ Version Updates](https://www.loopandlearn.org/version-updates) page before you install it. It is usually updated faster than *LoopDocs*. Within a few days, it posts the all-clear or, rarely, a warning to wait.

## Next Step: Compatible Pump

Next, check that you have a [Compatible Insulin Pump](pump.md).
