## Overview

The early history of the *Loop* app is in [Development History](overview-version.md#development-history){: target="_blank"}.

The [*Loop* Releases](releases.md){: target="_blank"}  page lists releases since version 3.0 in reverse chronological order. For older release history, check out [*Loop* 2 and older](releases-version2.md){: target="_blank"} .

The current released version of the *Loop* app is always in the `main` branch of the LoopWorkspace repository.


### Relationship with *Tidepool Loop*

*Tidepool Loop* is an independent version of *Loop*. *Tidepool Loop* started with *Loop* code, added safety features, and additional FDA-cleared device integrations. Much of the *Tidepool Loop* improvements are also published as open source, which volunteers in the community are free to incorporate back into *Loop*. The device integrations for *Tidepool Loop* are generally closed source when required by device manufacturers.

*Tidepool Loop* and the *Loop* app use different version numbers:

| *Tidepool Loop* | *Loop* app |
|---|---|
| 1.0, cleared by the FDA | Similar to *Loop* 3, plus community features |
| 2.0, submitted to the FDA | Its open-source parts are being brought into `next-dev`, which will become *Loop* 4 |

* In 2019, the non-profit *Tidepool* organization partnered with the JAEB Foundation to review outcomes from volunteers using *Loop*
    * *Tidepool Loop* was cleared by the U.S. Food and Drug Administration (FDA) as an automated insulin delivery system
    * *Tidepool Loop* is available now, please see their website for more information: [*Tidepool Loop*](https://www.tidepool.org/tidepool-loop)
* In 2022, some of the *Tidepool* open-source code was brought into the *Loop* project by dedicated volunteers and eventually released as *Loop* 3
    * The traditional OS-AID process of community volunteers providing updates continued throughout
* In 2026, volunteers are once-again bringing in upgrades from *Tidepool* open-source code, laying the foundation for what will be *Loop* 4.
    * Look for upcoming information about `next-dev` branch - it is awesome, but still being tested
    * If you are interested, follow along in [zulipchat: Loop next-dev Status](https://loop.zulipchat.com/#narrow/channel/144182-development/topic/Loop.20next-dev.20Status/with/600761707)

### Development Branches and Breaking Changes

The next version of the *Loop* app is developed using branches. 

* The `dev` branch is used by the developers to push out changes for users to test before that code is released
    * Updates to `dev` are made via PRs to LoopWorkspace and are announced in zulipchat
        * You should only be on the `dev` branch if you are willing to be a tester, build frequently and pay close attention to each update
    * Sometimes there are breaking changes
        * A breaking change is when you can build the new branch over your existing app, but cannot go backwards without deleting your app from your phone
    * We are bringing in updates for Tidepool in a special branch `next-dev`
        * You can go back to `main` or `dev` from `next-dev` without deleting the app, see [Status for `next-dev` Branch](#status-for-next-dev-branch)
* In addition there are specific feature branches that enable users to test new pump and cgm managers or features for existing managers before they are added to the `dev` branch
* You should only test a development or feature branch if you are willing to be an active participant with the developers:
    * [Monitor announcements in zulipchat](https://loop.zulipchat.com/#narrow/channel/144182-development) 
    * Provide feedback
    * Build frequently to obtain the latest feature or bug-fix that is being tested
* If you are willing to help out - this is the way the next release of *Loop* is improved.

Please read this entire page before using any version of *Loop* other than the released code.

## Updates in `dev`

This section provides a permanent link for the overview of changes to `dev` compared to the current release: [`Loop v3.14.15`](releases.md#v31415-highlights){: target="_blank" }.

The `dev` branch is subject to frequent updates. Follow along in zulipchat for information about those updates.

* Although the [Status for `dev` Branch](#status-for-dev-branch) is not necessarily updated with every commit to `dev`, it provides a table of updates to `dev` between releases with additional information as needed
* For additional information, the commit history is found here: [LoopWorkspace dev branch commit history](https://github.com/LoopKit/LoopWorkspace/commits/dev/)

Those on the Dana pump must keep building the feature branch, `feat/all-managers`, which is kept up-to-date with the `dev` branch.

* Right now `feat/all-managers` is one step ahead of `dev`: it already has the v3.14.15 G7 hotfix, which has not yet been merged into `dev`

### Branches

In addition to the main and dev branches, which are tightly controlled and only updated through a formal pull request and approval process, there are also some feature branches. These branches are subject to more frequent updates, so users testing these branches should follow along in zulipchat for information.

* Starting with `dev` branch at v3.14.10, we stopped using the `update_dev_to_M.m.#` interim branches
    * Users have been forced to acknowledge they are on a `dev` branch for a while now
    * Updates will be merged directly into `dev` and the version will be bumped one more time before releasing `dev` to `main`
* The branches starting with `feat/` have one or more special features, like support for new pumps or CGM; they are kept up to date with changes in the `dev` branch
* As mentioned earlier, there is also a `next-dev` branch for early adopters of what will eventually be Loop version 4, but is currently tagged as v3.15.x

The graphic below shows the `main` and `dev` branches along with some feature branches. This is a snapshot in time. Always check [Table of Active Branches](#table-of-active-branches).

> ![Active branches for LoopWorkspace](img/loop-development-branches.png ){width="600"}
{align="center"}


??? tip "Updates in Progress (Click to open/close)"
    * There are feature branches for items like new pumps and new CGMs:
        * The feature branches typically are kept up to date with the `dev` branch

### Table of Active Branches

The table below lists active branches. 

* Note that updates may occur and be announced in zulipchat before updates propagate to *LoopDocs*
* Anyone using a feature branch needs to be alert and check zulipchat regularly

| <div style="width:140px"> branch | version # | <div style="width:140px">last updated | comments |
|:--|:--|:--|:--|
| `main` | 3.14.15 | 05 Dec 2026 | [released code](releases.md#v31415-highlights){: target="_blank" } |
| `dev` | 3.14.14 | 03 Dec 2026 | Matches the v3.14.14 release<br>Expect `next-dev` to be merged here soon<br>[Status for `dev` Branch](#status-for-dev-branch) |
| `next-dev` | 3.15.2 | subject to rapid change | [Status for `next-dev` Branch](#status-for-next-dev-branch)|
| `feat/all-managers` | 3.14.15 | 04 Dec 2026| This branch matches the v3.14.15 release, which is not yet in `dev`<br>It also provides `DanaKit @ a162b22` support, which adds the Dana-i2<br>**Please read** [Status for Dana Support](#status-for-dana-support)<br>**Please read** [Feature Branch: feat/all-managers](#feature-branch-featall-managers) |
| `feat/tandem-next-dev` | 3.15.2 | subject to rapid change | Tandem Mobi open beta<br>Must have a Tandem Mobi<br>Follow the [Tandem Mobi Open Beta topic](https://loop.zulipchat.com/#narrow/channel/144182-development/topic/Tandem.20Mobi.20Open.20Beta/with/640908737)<br>**Please read** [Tandem Mobi Open Beta](#tandem-mobi-open-beta) |

#### Tandem Mobi Open Beta

Tandem Mobi support is in open beta in the `feat/tandem-next-dev` branch.

* Add the `feat/tandem-next-dev` branch to your fork and build it; see [How to Build Feature Branches](#how-to-build-feature-branches)
* Read [Status for `next-dev` Branch](#status-for-next-dev-branch) before you build: `next-dev` is *Loop* 4 development code with changes beyond Tandem support
* Follow the [Tandem Mobi Open Beta topic](https://loop.zulipchat.com/#narrow/channel/144182-development/topic/Tandem.20Mobi.20Open.20Beta/with/640908737) on zulipchat for updates
* To add the pump, see [Tandem Mobi Setup](../setup/add-pump.md#tandem-mobi-setup)

#### Tandem Closed Beta Moved to `next-dev`

!!! warning "Tandem Closed Beta Testers: Switch Branches"
    The Tandem Mobi closed beta is now an open beta in the `feat/tandem-next-dev` branch of *Loop*.

    What to do:

    * Add the `feat/tandem-next-dev` branch to your fork and build it; see [How to Build Feature Branches](#how-to-build-feature-branches)
    * Read [Tandem Mobi Open Beta](#tandem-mobi-open-beta) for details
    * Follow the [Tandem Mobi Open Beta topic](https://loop.zulipchat.com/#narrow/channel/144182-development/topic/Tandem.20Mobi.20Open.20Beta/with/640908737) on zulipchat for updates

??? question "What is SHA? (Click to Open/Close)"
    SHA-1 means Secure Hash Algorithm 1. This is used to generate an alphanumeric code to identify which version of a repository is used. 

    Each time you save a change to your&nbsp;<span translate="no">GitHub repository</span>, a unique SHA-1 is created. That identifier is used to tell *GitHub* a specific change that you want applied or identifies a specific version for that <code>repository</code>. These work for any compatible <code>fork</code> from the original&nbsp;<span translate="no">GitHub repository</span>.

    The SHA-1 20-character value is abbreviated as SHA and typically only the first 7 or 8 characters are presented to identify the commit for a particular repository.

### How to Build Feature Branches

For full instructions on building different branches, review these pages:

* [Browser Build: Build a Version in Development](../browser/build-dev-browser.md#build-development-version){: target="_blank" }
    * For short-cut instructions on adding the feature branch: [Feature Branch](../browser/build-dev-browser.md#feature-branch){: target="_blank" }
* [Mac Xcode: Build a Version in Development](../build/build-dev-mac.md#build-other-branches){: target="_blank" }

#### Browser Build

Use the page linked above to add the desired branch name (from the table above) to your fork. In other words, where the directions indicate the `dev` branch, you substitute the branch name of interest.

#### Mac-Xcode Build 

For Mac Xcode build, you can use the [regular build script](../build/build-app.md#build-select-script){: target="_blank"} and choose `main`, `dev` or `next-dev` as a branch. For other branches, please see [Build other branches](../build/build-dev-mac.md#build-other-branches){: target="_blank"}.

### Version Number Plan

Please see [`Loop` Version Numbering](releases.md#loop-version-numbering) for the current method for version numbering for the `main` and `dev` branches.

- - -

### Status for `dev` Branch

This section provides an overview of changes since the last release, if any, but may lag the current state of the `dev` branch.

**WARNING**

* **Coming soon**: the `next-dev` branch will be merged into the `dev` branch
* If you don't want to test `next-dev` yet, be sure to switch to the `main` branch

- - -

### Status for `next-dev` Branch

The `next-dev` branch brings in updates from the open-source part of *Tidepool Loop* 2.0, along with features added by the *Loop* community. The document linked below gives an overview of what is new.

* [*Loop* DIY: What's new](https://github.com/LoopKit/LoopWorkspace/blob/next-dev/docs/loop-diy-whats-new.md)

The document linked above does not include more recent updates which you find discussed in zulipchat and highlighted below. But the document does provides a solid basis for understanding the new features.

!!! tip "Returning to Released Code"
    You can go back from `next-dev` to `main` or `dev` by building over your existing app. You do not need to delete the app.

    * Your pump connection is kept, including your current Omnipod Pod or Medtrum Patch
        * Exception: Tandem Mobi is only supported in the `feat/tandem-next-dev` branch; if you build any other branch, *Loop* cannot control your Mobi pump
    * Your glucose, carbs, insulin and dosing history are kept
        * Only details added by `next-dev`, such as when each reading was received, are dropped
    * Build v3.14.12 or newer so the settings saved by `next-dev`, including presets, are read correctly
    * For details, see [LoopWorkspace PR 565](https://github.com/LoopKit/LoopWorkspace/pull/565)

This is the open PR for `next-dev`: [PR 454](https://github.com/LoopKit/LoopWorkspace/pull/454)

Please follow along in [zulipchat: Loop next-dev Status](https://loop.zulipchat.com/#narrow/channel/144182-development/topic/Loop.20next-dev.20Status/with/600761707) 

#### Preset Behavior in *Loop* 4

The `next-dev` branch will eventually be released as *Loop* version 4. The preset (override) behavior is quite different than in *Loop* versions 2 and 3.

!!! tip "Preset Behavior is Different"
    The preset (override) behavior of the released version of *Loop* remembers the insulin needs factor at the time a dose is delivered throughout the duration of insulin activity.

    The new code no longer does that. As soon as the preset is cancelled, the ISF and CR return to their scheduled values. The old, often repeated, do not use extreme overrides because they mess up predictions, is no longer true.  You may need to adjust your preset values when you switch to the next-dev branch.

    In particular - tricks like changing the insulin needs factor of a currently running override, no longer work and should be forgotten.

### Status for Open Beta for Omnipod 5

The Open-Beta is completed for Omnipod 5. Support is found in the released version of the *Loop* app. Please switch your build to the Loop `main` branch. There is no need for a development branch to get Omnipod 5 support.

#### Please Update for Omnipod 5 Support

!!! warning "Earlier development code required a CGM with a heartbeat"
    * If you were an early adopter and built one of the early development branches, that required a CGM with a heartbeat
    * If your *Loop* app version is v3.14.3, the app will not wake up when your phone is locked using Omnipod 5
    * This constraint was relaxed in v3.14.8, but please update to the latest released version for other improvements

Support for Omnipod 5 is available in the released version.

If you have any trouble with Omnipod 5, or any of the Omnipod Types, report them at your favorite help site, [How to Find Help](../intro/loopdocs-how-to.md#how-to-find-help){: target="_blank" }.

### Status for Pod Keep Alive Support

!!! important "Omnipod Users: Update to v3.14.15"
    There were important fixes to Bluetooth connection timing in v3.14.11, and more fixes in v3.14.12. The v3.14.13, v3.14.14 and v3.14.15 releases keep all the Omnipod fixes from v3.14.12.

    * The release of v3.14.14 lets Pod setup recover after lost communication without sending the prime again, which could deliver an extra 2.6 U and fault the Pod

    * The release of v3.14.12 fixed a crash when an old Pod connection finished after a new one had taken over, and counts only the delivered insulin when a Pod faults partway through a bolus
    * The release of v3.14.12 also included a G7 change to fix multi-hour background gaps for Dexcom G7 users that became visible after the Pod Keep Alive change in v3.14.9
        * That G7 change caused missed readings for some users who also run the Dexcom app, so it was reverted in v3.14.13; G7 reconnects behave as they did in v3.14.11
        * Improved G7 reconnects were added back in v3.14.14, with the delay only after a reading
        * Some phones still missed readings, so v3.14.15 removed that delay; G7 reconnects again behave as they did in v3.14.13
    * The release of v3.14.11 fixed an issue for iPhone 16/17e users of Atlas (InPlay) Pods and fixed an excessive delay before offering to discard a Pod that cannot be deactivated and improved fidelity of acknowledging alerts on Pods
    * The combination of Eversense CGM (which wakes up the app every minute even while locked) and Omnipod Pods revealed an issue in v3.14.8 that is fixed in v3.14.11
        * In v3.14.8, the When Open would keep working while the phone was locked when the app woke up from the Eversense Bluetooth signal, even those the app was in the background
        * This was fixed in v3.14.11 and another improvement to *eager-connect* was added that speeds up reconnection to Pods
    * The Eversense fixes are important for any pump type
        * There were several issues in v3.14.8 that kept the Eversense CGM working through a variety of responses that previously caused glucose data to stop being provided
        * Eversense users need to update to v3.14.11 to enable newer Transmitters to connect properly

!!! tip "Update to v3.14.14 for iPhone 16/17e with Atlas DASH Pods"
    If your phone model is a 16 or 17e and you use Atlas DASH Pods:

    * Update to v3.14.14 or later for faster connection speed
        * Note that while the Pod Keep Alive selection can still be modified, you should be able to leave it at the default value of When Open
        * This works for all iPhone and BLE Pod models


The Pod Keep Alive code was completely revamped and cleaned up in v3.14.7 through v3.14.11.  See [OmnipodKit Information](#omnipodkit-information) for more details.

- - -

### Status for Medtrum Support

Medtrum support was added to the released code, `main`, v3.14.2 or later.

- - -

### Status for Eversense Support

Eversense support was added to the released code, `main`, v3.14.2 or later.

- - -

### Status for Dana Support

For Dana support, you must build a new feature branch, `feat/all-managers`.

!!! important "Build v3.14.15"
    The latest feat/all-managers matches the v3.14.15 release and includes its fixes, along with earlier fixes for connectivity.

    * If your build does not say v3.14.15, please rebuild
    * See [v3.14.15 Highlights](releases.md#v31415-highlights){: target="_blank" } and [v3.14.14 Highlights](releases.md#v31414-highlights){: target="_blank" } for what is included
    * DanaKit now supports the Dana-i2 ([DanaKit PR 67](https://github.com/bastiaanv/DanaKit/pull/67){: target="_blank" })
    * The earlier v3.14.7 version of feat/all-managers did not show the bolus progress display - that is fixed now

* Build instructions are found here: [How to Build Feature Branches](#how-to-build-feature-branches).
* See [Feature Branch: feat/all-managers](#feature-branch-featall-managers) for more information about the branch. 
* Keep reading here for Dana specific status.


!!! important "New Managers"
    The `feat/all-managers` branch is used to add new Pump Managers and CGM Managers which may have known or unknown bugs. Once the managers are deemed reliable, they are added to the `dev` branch and subsequently released.
    
    Please only use a feature branch if you are prepared to follow along in zulipchat and are willing to help test and resolve issues. This is critical when using new pump managers.

    * Please ensure you have the latest version of a given branch by synching before you build:
        * Browser Build: be sure you select `feat/all-managers` branch
            * The Build Loop action automatically syncs your fork when building
            * Be sure to install the resultant build from *TestFlight* onto your phone
        * Mac-Xcode: you can update your clone or download a fresh copy
            * if updating your clone, be sure to type `git pull --recurse` in your `LoopWorkspace` folder to include updates to all submodules
            * See [Mac-Xcode Build](#mac-xcode-build) for fresh download instructions

!!! important "Bluetooth Connection Issues for Dana and Medtrum"
    Both the Dana and Medtrum pumps are designed to stay in continuous Bluetooth commnication with the pump controller. This is quite different from the older Pod and Medtronic pumps.
    
    The behavior of your OS-AID system needs to properly handle bolus and temp basal rate events in progress if that communication is interrupted.  This can happen if someone walks away from their phone during a bolus or while a temp basal rate is in progress.

    These issues were fixed in MedtrumKit and the lessons learned will be applied to DanaKit.

    There are known issues for DanaKit, which is why that pump manager is not yet in the `dev` branch

    Please read the rest of this section to learn about how this might affect an older or current version of your OS-AID app.

#### Open Issue for DanaKit

!!! bug "DanaKit Bluetooth Comms Loss Not Fixed"

    #### DanaKit - Issue is still open

    The Medtrum Issue report led to testing for DanaKit. The bolus issue has a slightly different error signature. This two issues are still open, so Dana users need to be aware of them.

    [DanaKit Issue 36](https://github.com/bastiaanv/DanaKit/issues/36) reported that DanaKit did not properly handle a Temp Basal Rate (TBR) event if BLE comms was lost at the time the TBR completed.

    [DanaKit Issue 34](https://github.com/bastiaanv/DanaKit/issues/34)

    * When Bluetooth communication is interrupted during a bolus, the pump manager reports the bolus as finalized even if it is still being delivered
    * If this happens, you cannot cancel from the app
    * The OS-AID treats that bolus as finalized as soon as communication is lost

    This is less serious of a problem because the reported IOB matches what the pump was told to deliver. But of course, it will be fixed.

#### Issue Fixed Earlier

!!! success "Temp Basal Accounting Corrected"
    The accounting used by Loop requires specific feedback from the Pump Managers. This important information was not initially added to the Dana or Medtrum pump managers. Those both were developed first for Trio which uses a different algorithm and accounts for insulin dosing differently.

    This oversight is fixed for both Dana and Medtrum.

    * Medtrum was fixed on 17 Feb 2026
    * Dana was fixed on 26 Feb 2026

    If you were using Loop with one of these pumps before those dates, be aware that when you update your build, your settings may need to be adjusted.

    * For more information see the closed MedtrumKit Issue: [Loop and Medtrum Pump Manager: Basal Delivery Accounting is Not Correct](https://github.com/jbr7rr/MedtrumKit/issues/77#issuecomment-3915865502)
    * For more information see the closed DanaKit Issue: [Loop and DanaKit: Observe Pump Event Details in Loop](https://github.com/bastiaanv/DanaKit/issues/32#issuecomment-3937294107)

- - -

### Feature Branch: feat/all-managers

The `feat/all-managers` branch replaces several retired feature branches. If you need a feature branch for a Dana pump - you need to build this branch. Be sure to review the [Status For Dana Support](#status-for-dana-support) section.

If you previously used a feature branch for Medtrum or Eversense support, you can switch to the `main` branch, with updates coming in to the `dev` branch.

## OmnipodKit Information

When you build the `main` or `dev` (v3.14.2 or newer) branch or `next-dev` (v3.15.0 or newer) branch over an older build, your Pod is automatically transitioned to use a new Pump Manager: OmnipodKit. You will notice the user interface is a little different from the older managers (OmniKit and OmniBLE).

* Some layout adjustments
* Some new labels
* Some reworked sub-menus with added information or features
* Omnipod 5 Support provided along with Classic and DASH support
    * Released version v3.14.7 or newer (please build the latest v3.14.15 for important updates)
    * Starting with development versions v3.14.3

!!! warning "Update to v3.14.14 or later"
    The Pod Keep Alive feature was rewritten with various improvements and bug fixes implemented over the last few versions. Please update to v3.14.15 as soon as possible. 
    
    Even if you do not use an iPhone 16/17e model with Atlas DASH Pods, it is still worth updating.

    For those who do use an iPhone 16/17e model with Atlas DASH Pods, you will get better performance with v3.14.14 and should leave the Pod Keep Alive setting at the default value of "When Open".

One of the biggest things is that you can [Switch Pod Type](../pumps/omnipod.md#switch-pod-type){: target="_blank" } between Pods without deleting the pump manager. That means all your configuration choices for desired notifications and type of Insulin are maintained when you change Pod Type. With the `main` (v3.14.2) branch, only Eros and DASH are supported. With the `dev` (3.14.3 or newer) or `next-dev` ( 3.15.0 and newer) branches, Eros, DASH and Omnipod 5 are all supported.

!!! question "Why OmnipodKit?"
    When the initial work to add DASH to the supported pumps was started in 2021, a completely separate pump submodule was created distinct from the Classic (Eros) pump submodule. In other words, OmniBLE handled DASH and OmniKit handled Eros.

    A significant portion of the two repositories serve the same function. Whenever a fix or improvement was added to OmniBLE, it was duplicated and added to OmniKit. Having a universal pod manager saves significant developer resources.

    OmnipodKit provides the individual support needed for different *Pod Type* while using a single copy of code for most of the logic and user interface.

    The improvements that have been going on in the background landed in the new pump manager only - and were not replicated in the OmniKit or OmniBLE repositories.

    This will be a significant time saver for developers moving forward for updating code and adding support for new types of pods.

- - -

## Older updates

### Detailed updates from v3.14.14 to v3.14.15

This was a hotfix release made directly to `main` with [LoopWorkspace PR 607](https://github.com/LoopKit/LoopWorkspace/pull/607).

| Date | # of commits | Summary |
|:--|:-:|:--|
| 04 Dec 2026 | 2 | Update G7SensorKit to `c2d3c0a`: rescan after a 2-second wait instead of a start-delay reconnect ([G7SensorKit PR 148](https://github.com/LoopKit/G7SensorKit/pull/148))<br>Bump version to 3.14.15 |

The `dev` branch has not yet been brought into alignment with `main`. The `feat/all-managers` branch already has v3.14.15 (merged on 04 Dec 2026).

### Detailed updates from v3.14.13 to v3.14.14

This was a hotfix release made directly to `main` with [LoopWorkspace PR 600](https://github.com/LoopKit/LoopWorkspace/pull/600).

| Date | # of commits | Summary |
|:--|:-:|:--|
| 29 Nov 2026 | 7 | Update G7SensorKit to `305a891`: control responses before authentication, read every backfill record ([G7SensorKit PR 121](https://github.com/LoopKit/G7SensorKit/pull/121), [PR 122](https://github.com/LoopKit/G7SensorKit/pull/122))<br>Update TrueTime.swift to `a9fee6a`: NTP round-trip timeout, crash fix, iOS 15.0 deployment target ([TrueTime PR 5](https://github.com/LoopKit/TrueTime.swift/pull/5), [PR 6](https://github.com/LoopKit/TrueTime.swift/pull/6), [PR 4](https://github.com/LoopKit/TrueTime.swift/pull/4))<br>Update MedtrumKit to `a191a1f`: connect rework, suspended status, dose floor, base serial QR scan ([MedtrumKit PR 206](https://github.com/jbr7rr/MedtrumKit/pull/206), [PR 220](https://github.com/jbr7rr/MedtrumKit/pull/220), [PR 222](https://github.com/jbr7rr/MedtrumKit/pull/222), [PR 223](https://github.com/jbr7rr/MedtrumKit/pull/223))<br>Bump version to 3.14.14<br>Update OmnipodKit to `4f59a04`: test only ([OmnipodKit PR 227](https://github.com/loopandlearn/OmnipodKit/pull/227))<br>Update LibreTransmitter to `23df4dd`: Libre 2 EU pairing for 303 serials ([LibreTransmitter PR 68](https://github.com/LoopKit/LibreTransmitter/pull/68))<br>Update EversenseKit to `7b9a571`: report the actual alarm instead of weekly calibration ([EversenseKit PR 72](https://github.com/bastiaanv/EversenseKit/pull/72)) |
| 30 Nov 2026 | 1 | Update OmnipodKit to `f586724`: Pod setup recovery after lost communication, O5 reset fault decoding ([OmnipodKit PR 231](https://github.com/loopandlearn/OmnipodKit/pull/231), [PR 229](https://github.com/loopandlearn/OmnipodKit/pull/229)) |
| 01 Dec 2026 | 5 | Update CGMBLEKit to `fadca5c`: "Temporary sensor issue" for calibration state 18 ([CGMBLEKit PR 229](https://github.com/LoopKit/CGMBLEKit/pull/229))<br>Update G7SensorKit to `bc547f3`: G7 reconnect fixes from `next-dev` ([G7SensorKit PR 143](https://github.com/LoopKit/G7SensorKit/pull/143))<br>Update MedtrumKit to `558dd81`: keep a delivered bolus when a second one is sent ([MedtrumKit PR 221](https://github.com/jbr7rr/MedtrumKit/pull/221))<br>Update MinimedKit to `2187ed2`: read the RileyLink battery level on every refresh ([MinimedKit PR 42](https://github.com/LoopKit/MinimedKit/pull/42))<br>Update translations for LoopSupport, MedtrumKit and OmnipodKit ([LoopSupport PR 51](https://github.com/LoopKit/LoopSupport/pull/51), [MedtrumKit PR 228](https://github.com/jbr7rr/MedtrumKit/pull/228), [OmnipodKit PR 233](https://github.com/loopandlearn/OmnipodKit/pull/233)) |
| 03 Dec 2026 | 1 | Update G7SensorKit to `eead4fe`: stop identify links from making iOS pair with a new sensor ([G7SensorKit PR 146](https://github.com/LoopKit/G7SensorKit/pull/146)) |

[LoopWorkspace PR 606](https://github.com/LoopKit/LoopWorkspace/pull/606) brought the `dev` branch into alignment with `main` at v3.14.14 on 03 Dec 2026.

### Detailed updates from v3.14.12 to v3.14.13

This was a hotfix release made directly to `main` with [LoopWorkspace PR 588](https://github.com/LoopKit/LoopWorkspace/pull/588).

| Date | # of commits | Summary |
|:--|:-:|:--|
| 13 Nov 2026 | 3 | Update G7SensorKit to `a03a295`: revert the reconnect with a start delay from v3.14.12 ([G7SensorKit PR 120](https://github.com/LoopKit/G7SensorKit/pull/120), reverting [G7SensorKit PR 109](https://github.com/LoopKit/G7SensorKit/pull/109))<br>Bump version to 3.14.13 |

The `dev` branch was brought into alignment with `main` with [LoopWorkspace PR 589](https://github.com/LoopKit/LoopWorkspace/pull/589). The code in `dev` is identical to the released code.

### Detailed updates from v3.14.11 to v3.14.12

#### Summary of updates while preparing for v3.14.12

| Date | # of commits | Summary |
|:--|:-:|:--|
| 06 Nov 2026 | 2 | Create Certificates fails with a clear message when Match rejects the stored certificate and no renewal will run<br>the error points at deleting Match-Secrets ([LoopWorkspace PR 573](https://github.com/LoopKit/LoopWorkspace/pull/573)) |
| 09 Nov 2026 | 1 | Bump version to 3.14.12 ([LoopWorkspace PR 578](https://github.com/LoopKit/LoopWorkspace/pull/578)) |
| 10 Nov 2026 | 1 | Build with Xcode 27.1 in GitHub Actions, so the app runs full screen on the iPhone Duo inner display ([LoopWorkspace PR 567](https://github.com/LoopKit/LoopWorkspace/pull/567)) |
| 10 Nov 2026 | 1 | Update EversenseKit, G7SensorKit, Loop, LoopKit, MedtrumKit and OmnipodKit ([LoopWorkspace PR 580](https://github.com/LoopKit/LoopWorkspace/pull/580))<br>G7: reconnect with a start delay to fix multi-hour background gaps<br>Loop: status screen layout for iPhone Duo inner display<br>OmnipodKit: fix a crash from a replaced Pod connection; record a bolus cut short by a Pod fault<br>see [v3.14.12 Highlights](releases.md#v31412-highlights){: target="_blank" } for the full list |
| 10 Nov 2026 | 1 | Restore the weekly schedule to `4. Build Loop`, phase out `4. Build Loop Auto`, skip the fastlane update check ([LoopWorkspace PR 581](https://github.com/LoopKit/LoopWorkspace/pull/581)) |
| 11 Nov 2026 | 1 | Update translations from lokalise for EversenseKit, Loop, LoopKit, LoopSupport, MedtrumKit, MinimedKit and OmnipodKit, including updated Czech strings ([LoopWorkspace PR 582](https://github.com/LoopKit/LoopWorkspace/pull/582)) |

The `dev` branch was merged into `main` for the release with [LoopWorkspace PR 584](https://github.com/LoopKit/LoopWorkspace/pull/584). The released code is identical to `dev` commit `a31d16c`.

Refer to [LoopWorkspace dev branch commit history](https://github.com/LoopKit/LoopWorkspace/commits/dev/) for all commits.

### Detailed updates from v3.14.9 to v3.14.11

These updates were made in-place to the `dev` branch so there is not a single PR to be referenced.

#### Summary of updates while preparing for v3.14.11

| Date | # of commits | Summary |
|:--|:-:|:--|
| 11 Oct 2026 | 2 | Increment version number to v3.14.10 |
| 12 Oct 2026 | 1 | Update support files for automated testing with CircleCI |
| 12 Oct 2026 | 1 | Update OmnipodKit to bring in 3 fixes:<br>1. Deactivate Fix: Shorten time from 4 to less than 1 minute before  offering to Discard Pod in case of signal loss and update messages<br>2. Trio Eros Fix: Enable clean deletion of pump manager with Eros Pods<br>3. Alert Fix: automatic retry to clear Pod Beeping alerts if initial acknowledgement to pod was missed |
| 14 Oct 2026 | 1 | Update OmnipodKit: <br>reduce the likelihood of 203 Faults for the combination of iPhone 16/17e Plus Atlas<br>see [Update to `eager-connect` for iPhone 16/17e Plus Atlas](#update-to-eager-connect-for-iphone-1617e-plus-atlas) |
| 15 Oct 2026 | 1 | update LoopKit: share the Core Data model used by next-dev<br>- maintains next-dev information if user transitions to and from dev branch |
| 17 Oct 2026 | 1 | Update LoopSupport: send analytics to ingest.loopkit.org<br>maintain our own storage prior to using Amplitude for analysis |
| 21 Oct 2026 | 7 | Update EversenseKit, Loop, LoopKit, LoopOnboarding, LoopSupport, OmnipodKit<br>minimum deployment is iOS 17.6<br>implement Report a Problem method<br>update Pod Keep Alive language for OmnipodKit<br>fix certification issue for Eversense |
| 22 Oct 2026 | 4 | Enable user to view the Diagnostic Report before sharing it<br>update translations<br>Bump version to 3.14.11 in preparation for release<br>modify translation flags |

At this point, all commits were made to the `release/v3.14.11` branch. This was merged into `main` for the release.

| Date | # of commits | Summary |
|:--|:-:|:--|
| 22 Oct 2026 | 2 | Bump version to 3.14.11 in preparation for release<br>modify translation flags |
| 23 Oct 2026 | 1 | Update README |
| 24 Oct 2026 | 1 | Restore the Loop Report name as the subject when sharing the Diagnostic Report via email |

Refer to [LoopWorkspace dev branch commit history](https://github.com/LoopKit/LoopWorkspace/commits/dev/) for all commits.

#### Update to `eager-connect` for iPhone 16/17e Plus Atlas

This fix should reduce the likelihood of 203 Faults for the combination of iPhone 16/17e Plus Atlas DASH Pods.

##### Overview

Modify the *eager-connect* method for Bluetooth communication with Pods:

* This modification affects the handling of iPhone 16/17e with Atlas Pods when the app is in the background or the phone locked; other iPhone/Pod combinations are not affected
    * Before this change, the program manager was essentially keeping the 16/17e plus Atlas Pod Bluetooth in a *keep-connected* mode
    * After this change, the program manager allows the Bluetooth connection to close once messages are completed just like it does for other iPhone / Pod combinations

##### Background

The Bluetooth connection method for Pods has undergone several revisions driven by both the increased incidence of 203 Faults for Atlas DASH Pods and the very slow connection for iPhone 16/17e with Atlas Pods.

Loop Release v3.14.7 used the first modification from *keep-connected* to *ble-heartbeat* and was associated with a reduction in 203 Faults but did not provide relief for slow Bluetooth connection for users of iPhone 16/17e with Atlas Pods.

Loop Release v3.14.8 and v3.14.9 used the second modification of *eager-connect* which did provide relief for slow Bluetooth connection for users of iPhone 16/17e with Atlas Pods, however, these implementations essentially kept the 16/17e plus Atlas combination always connected to Bluetooth, which we believe makes 203 faults more common.

* We got several reports of the return of 203 Faults for users who updated from v3.14.7 to v3.14.8 or v3.14.9 for users of iPhone 16/17e with Atlas Pods
* Using those Loop Reports, the modification to the OmnipodKit pump manager (see link below) was proposed and tested

This update should provide the improvements for all iPhones and all Pod Types.

This fix to OmnipodKit came into the pump manager with [OmnipodKit PR 190 (to `dev`)](https://github.com/loopandlearn/OmnipodKit/pull/190). It was also backported to `next-dev`.



### Updates from v3.14.0 to v3.14.2

> Note - the numbering is "limited" to 3.14.x for Loop 3 because next-dev, which will be Loop 4, is using 3.15.x.

The updates developed in the `dev` branch before the release of v3.14.2:

*   [Update dev to 3.14.2](https://github.com/LoopKit/LoopWorkspace/pull/453)
*   [Update dev to 3.14.1](https://github.com/LoopKit/LoopWorkspace/pull/452)

### Updates from v3.12 to v3.14.0

The updates developed in the `dev` branch before the release of v3.14.0:

*   [Update dev to 3.13.1](https://github.com/LoopKit/LoopWorkspace/pull/422)

### Updates from v3.10 to v3.12

The updates developed in the `dev` branch before the release of v3.10.0:

*   [Update dev to 3.11.1](https://github.com/LoopKit/LoopWorkspace/pull/408)

### Updates from v3.8 to v3.10

The updates developed in the `dev` branch before the release of v3.10.0:

*   [Update dev to 3.9.5](https://github.com/LoopKit/LoopWorkspace/pull/394)
*   [Update dev to 3.9.4](https://github.com/LoopKit/LoopWorkspace/pull/367)
*   [Update dev to 3.9.3](https://github.com/LoopKit/LoopWorkspace/pull/358)


### Updates from v3.6 to v3.8

The updates developed in the `dev` branch before the release of v3.8.0, are provided in reverse chronological order.

#### v3.7.7

The changes are to maintenance scripts and to translations with no change to the function of the code:

* There are some updates to translated strings that people who use Loop in other languages may notice
    * The DanaKit pump translations now work
    * Parts of the Favorite Foods sections are now translated
    * Many common keys used in more than one submodule are linked so they only need to be translated one time to appear in the app
* With v3.6.2, the method to Add Identifiers when using Browser Build for the *Loop* app changed. 
    * The new method requires the time-sensitive capability be added manually
    * This change was captured in LoopDocs but not in testflight.md
    * The instructions found in testflight.md were updated
* For developers who might want to know, this update included
    * conversion to use String Catalogs for localization in the submodules with associated tweaks to Xcode configuration
    * updates to the CircleCI configurations

#### v3.7.6

* Updated some localization (strings translated to different languages)
    * Added scripts to make localization more streamlined
* Cleaned up some code
    * Fixed a bolus problem with iOS 26
    * Discarded some unneeded files
    * Updated to Xcode 16.4 for browser build and CircleCI quality testing

#### v3.7.5

* Added support for Dana-i and DanaRS-v3 pump models

#### v3.7.0 through v3.7.4

* `dev` v3.7.x was same as [`main` v3.6.x](releases.md#loop-v364).

### Updates from v3.4 to v3.6

All updates are reported in [`Loop 3.6.0`](releases.md#loop-v360){: target="_blank" }

Check [Version History](releases.md#loop-3-version-history) for minor updates found in 3.6.x.

### Updates from v3.2 to v3.4

Features new with v3.4, originally in the Updates in `dev` section before the release, have been inserted into the appropriate part of the *LoopDocs* website (indicated by the up-right arrow after the link). The links below are left to assist people in finding the features.

* [Support for Libre Sensors](../setup/add-cgm.md#libre){: target="_blank" }
* [Pump or CGM Simulator on Phone](simulator.md#pump-or-cgm-simulator-on-phone){: target="_blank" }
* [Algorithm Experiments](../setup/settings.md#algorithm-experiments){: target="_blank" }
    * [<span translate="no">Glucose Based Partial Application</span> Factor](../setup/features.md#glucose-based-partial-application-gbpa){: target="_blank" }
    * [<span translate="no">Integral Retrospective Correction</span>](../setup/features.md#integral-retrospective-correction-irc){: target="_blank" }
* [Favorite Foods](../setup/settings.md#favorite-foods){: target="_blank" }
* [<span translate="no">TestFlight Expiration Warning</span>](../operation/features/notifications.md#loop-app-expiration-notification){: target="_blank" }

- - -

## What are Git Branches?

There is a lot of discussion about *branches* with *Loop* but the concept is simple. Basically, they are all slightly different versions of *Loop*...kind of like different edits of the same book.

To really understand what branches are, we should probably explain a little more about the software and how development works.  You can watch a 30-minute long, classic Katie DiSimone [video explanation about branches](https://www.youtube.com/watch?v=cWqvYs4Azt0&t=4s) created when *Loop* Version 2.0 was newly released. Keep in mind while watching the video:


Details that are different:

* The way the code is organized has changed: see [LoopWorkspace](loopworkspace.md){: target="_blank" }
* The default branch name used to be `master` - but is now `main`
* `carthage` is no longer used to determine which submodules (frameworks) are pulled in to build Loop (see [LoopWorkspace](loopworkspace.md))

The information in this video is still generally useful with the last half focused on automatic-bolus - the automatic-bolus dosing strategy has now been incorporated into <span>*Loop* `main` branch</span>. *Loop* has moved on to using only one stable branch (`main`), with `dev` suggested for developers/testers.

### `Loop` GitHub Information

*Loop* developers own an account in *GitHub* called [LoopKit](https://github.com/LoopKit).  Within that account, the developers have several <code>repositories</code> that support *Loop* in particular. A repository&#8203; is like a book...let's think of it like a cookbook for now. Within the `LoopKit` account, there are `repositories` for Loop&#8203; itself, *LoopDocs*, and various other supporting "frameworks" that are <span>helper &#8203;repositories&#8203; for *Loop*</span> to build correctly. For example, Loop&#39;s &#8203;repository&#8203; has a lot of info about the app itself; the outward-facing things that you interact with. How information is put to you and taken in from you...that's in *Loop* <code>repository</code> code. But, there's more than just a user interface for Loop. *Loop* has to do a lot of complex work like Bluetooth communications, algorithm math, pump communications, etc. The *Loop* app has help from frameworks to do those other parts. `CGMBLEkit`&nbsp; for some of the transmitter parts of *Loop*, `RileyLink_ios` for the pump managers (talking to the pumps and decoding their information), `LoopKit` for the algorithm about carbs and insulin curves, etc.

When you build *Loop*, you actually start with LoopWorkspace which points to all the other repositories needed for a complete *Loop* app.

### *Loop* as a Cookbook

So let's imagine *Loop* as a cookbook. The developers are the authors/chefs of the recipes (code) in the cookbook. The authors spend countless hours testing new recipes, taste testing, and documenting improvements. They send the drafts to the editor, who makes suggestions and eventually, the cookbook is finalized. There are no grammar issues, and no typos, the photos are beautiful and the recipes are yummy. They publish the book and you see a gorgeous final product on the shelves. That is called a release&#8203, and it is the `main` branch. This book has been well-tested and is super stable. Every time you cook with those recipes, you know exactly what you're getting and lots of people have had a chance before you to make sure that it all tastes good. The `main` branch is stable and tested.

But then...the chefs/developers go on a trip. They are inspired by new cuisine and want to add new recipes to the old cookbook. (Things like Omnipod&#8203; support and the overrides are new "recipes" that were developed since the last `main` release, for example.) But, the process of developing a recipe is arduous. There was a lot of trial and error involved. Lots of tweaking ingredients (code). The editors try out the new recipes and offer feedback (similar to the [Issues List on GitHub](https://github.com/LoopKit/Loop/issues)). While the recipes are being developed, they have a version of the old cookbook that gets marked up...edited in pencil a lot. Scribbles and notes in the side. Revisions happen frequently because that's what testing new recipes is all about. These marked-up versions of the cookbook are called the `dev` branch. Short for "development" branch. Like the name sounds...this is where new developments are happening, new recipes, and tweaks.

After much testing and tweaking, eventually, the recipes get the flavors right (bugs in code are squashed) and enough people have provided feedback and careful observations of results...that the book goes to the publishing house for the next printing. The cookbook is republished with an updated edition number and new recipes are highlighted. When this happens in *Loop*,  <span>Loop&#39;s `main` branch</span> is updated with the new features coming from `dev` (aka, the `dev` branch is merged into the `main` branch). When that happens, the `main` branch gets another `release` version. At this point, `dev` and `main` are identical. They remain so until the development team for *Loop*&nbsp; starts working on the next batch of improvements, which could be in the next hour or even days later, but then the cycle starts again.  The developers will start editing the code again and dropping those edits in the `dev` branch for further development.

## What's going on in the `dev` branch?

The `dev` branch is where the next version of *Loop* is being developed and tested.

If you choose to build *Loop* using a `dev` branch, you need to be aware that the `dev` branch may update code frequently and unannounced in the traditional sense that most users in the  *Looped* group or *Instagram* would see. Developers are not helped by people being in a `dev` branch if those users mistakenly think of it as a stable `main` branch with lots of detailed docs to go with it. People should only use a `dev` branch build if they EDUCATE themselves on the expectations and how to properly manage `dev` information and updates. People using the `dev` branch should also have regular access to a computer to be able to rebuild quickly if a new bug/fix is identified.

If you choose to use a `dev` build, you can stay abreast of developments in a number of ways...but they will all require you to do some legwork and keep yourself informed. This is not a situation where you should expect a fancy *Loopdocs* page updated regularly with current "`dev` updates"...that's just not the way the `dev` branch works (at least normally). There is, however, an attempt to organize the current status of development in the [Updates in `dev`](#updates-in-dev) section.

### Subscribe to the Zulipchat channels

Use [Zulipchat](https://loop.zulipchat.com) forums for *Loop*.  
This forum has several streams of conversations (`streams`) depending on interest. I highly recommend following all the streams so you do not miss conversations.  You can select by stream and by topic within a stream to focus on a given conversation.  

!!! tip "Zulip Chat Streams"
    - If you are using the **dev** branch, you **must** be in the **[#development](https://loop.zulipchat.com/#narrow/stream/144182-development)** stream.  
    - If you want to know when **LoopDocs** gets updated, follow the **[#documentation](https://loop.zulipchat.com/#narrow/stream/270362-documentation)** stream.  
    - **Code changes** are called commits in GitHub.  
      The **[#github](https://loop.zulipchat.com/#narrow/stream/144191-github)** stream will have an automated post whenever a new commit is made and it will give a brief line description of the commit.

![img/zulipchat.png](img/zulipchat.png){width="650"}
{align="center"}

You can also go directly to the git commit history for each of the branches if you'd like. Note that `LoopWorkspace` is the card-catalog for all the books (repositories) used by Loop.

- [`LoopWorkspace` **`main`** branch: git commit history](https://github.com/LoopKit/LoopWorkspace/commits/main)
- [`LoopWorkspace` **`dev`** branch: git commit history](https://github.com/LoopKit/LoopWorkspace/commits/dev)

If you click on the commit, you can see exactly what changes to the code were made. It's an interesting learning experience. In red is the old code, and in green is the updated code. The line numbers and file names of the edited code are also there to help.)

![img/commit.png](img/commit.png){width="550"}
{align="center"}

I don't expect many of you would understand exactly what the edits mean, or how the new code might function. However, I bring up the topic of git commit history so that you can use that to realize just how often the `dev` branch is updated. Go ahead and look at the number and frequency of commits in that branch.  That's why no one would want to maintain a documentation list of the changes in the `dev` branch. It's just too much of a moving target.

### Watch the `Loop Repository` and `Issues List`

Open the [`Loop repository`](https://github.com/LoopKit/Loop) and subscribe to the `Issues`. 

You can choose to watch the `repository` so that you get emails when new `Issues` are reported. This is a good way to find out if other people are reporting odd behavior that you are wondering about. If you use `dev` and wonder about something you are seeing in *Loop*, you can check [`Issues` list](https://github.com/LoopKit/Loop/issues) to see if others are noticing the same. If so, you can help by capturing information and reporting it. Not super helpful to just say "Yeah, me too..." but better if you can attach screenshots, `Issue Reports` from *Loop* settings, and a thorough description of the problem you are seeing. Be a part of the solution by thoughtfully providing information to help debug.

![img/watching.png](img/watching.png){width="650"}
{align="center"}

### Become familiar with your data sources

Another useful thing if you'll be on `dev` branches undergoing a lot of active change...know how *Loop* works and where to look for additional information about what you are seeing. For example, if you see an IOB value that looks odd, you should know to look at the insulin deliveries stored in the *Health* app.

### Generate an Issue Report and a Critical Event Log

!!! tip "Issue Report vs Loop Issue"
    The action in the *Loop* app where you select `Issue Report` generates a human-readable LoopReport file that you can share which has a lot of useful information.

    The `Loop Issue` mentioned in [Watch the `Loop Repository` and `Issues List`](#watch-the-loop-repository-and-issues-list) is a website at GitHub where known Issues with the *Loop* app are kept in permanent storage.

    The names are similar, but the activity is quite different.

Know how to generate an `Issue Report` and `Export a Critical Event Log` when you see a problem so you can provide that if asked. 

* An `Issue Report` is a log file generated by the *Loop* app that has a lot of information the developers can parse to figure out what *Loop* was doing when you were having a problem. Some items go back 84 hours (pump and cgm messages), others are limited to a few hours (decision arrays) and some items are overall status (build version number and phone model / iOS).
* A `Critical Event Log` contains a zip of 7 individual zips. Each zip is for one day and contains the complete set of data used for Loop decision making. The event log goes back 7 full days.

To issue these reports:

* `Loop Settings` and then scroll almost to the bottom and select `Issue Report` and thenm share
* `Loop Settings` and then scroll almost to the bottom and select `Export a Critical Event Log` and then share

### Create a Debug Report

This 6-minute long, classic Katie DiSimone video shows how to [capture debugging logs](https://youtu.be/Ac4MguvUO7M). If you are testing a new branch, this is a valuable skill to assist developers in identifying problems. In addition to showing you how to generate and save the debug text information, the video explains how to create a <code>gist</code> with the debug information using your *GitHub* account and file an official Issue on the *Loop* *GitHub* <code>repository</code>. This may be required in some cases.  But start by chatting directly on [Zulipchat](https://loop.zulipchat.com) with the developer. What you are experiencing may already be known. If the developers need you to open a new `Issue`, they will say so on *Zulipchat*.


## `Repositories` and Code

If you're a developer looking for direct links to the **code and documentation** in *GitHub*:

* [`LoopWorkspace`](https://github.com/LoopKit/LoopWorkspace)
* [`LoopDocs`](https://github.com/LoopKit/Loopdocs)

For more information on **how to contribute code to the *Loop* project**, please review:

  * [How to Contribute to Open Source](https://opensource.guide/how-to-contribute/)
  * the [LICENSE](https://github.com/LoopKit/Loop/blob/main/LICENSE.md)
  * the  [CODE_OF_CONDUCT](https://github.com/LoopKit/Loop/blob/main/CODE_OF_CONDUCT.md)

If you want to contribute **code improvements**, please join [*Loop Zulipchat*](https://loop.zulipchat.com) and be sure to subscribe to all the channels. Meet the developers and testers who make this app, and learn about what is coming next.
