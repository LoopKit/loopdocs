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
| 2.0, submitted to the FDA | Its open-source parts are in the `dev` branch (v3.17.0 and newer), which will become *Loop* 4 |

* In 2019, the non-profit *Tidepool* organization partnered with the JAEB Foundation to review outcomes from volunteers using *Loop*
    * *Tidepool Loop* was cleared by the U.S. Food and Drug Administration (FDA) as an automated insulin delivery system
    * *Tidepool Loop* is available now, please see their website for more information: [*Tidepool Loop*](https://www.tidepool.org/tidepool-loop)
* In 2022, some of the *Tidepool* open-source code was brought into the *Loop* project by dedicated volunteers and eventually released as *Loop* 3
    * The traditional OS-AID process of community volunteers providing updates continued throughout
* In 2026, volunteers are once-again bringing in upgrades from *Tidepool* open-source code, laying the foundation for what will be *Loop* 4.
    * The `dev` branch is awesome, but still being tested, see [Status for `dev` Branch](#status-for-dev-branch)
    * If you are interested, follow along in [zulipchat: Loop dev](https://loop.zulipchat.com/#narrow/channel/144182-development/topic/Loop.20dev/with/647568663)

### Development Branches and Breaking Changes

The next version of the *Loop* app is developed using branches. 

* The `dev` branch is used by the developers to push out changes for users to test before that code is released
    * Updates to `dev` are made via PRs to LoopWorkspace and are announced in zulipchat
        * You should only be on the `dev` branch if you are willing to be a tester, build frequently and pay close attention to each update
    * Sometimes there are breaking changes
        * A breaking change is when you can build the new branch over your existing app, but cannot go backwards without deleting your app from your phone
    * The `dev` branch is now development code for *Loop* 4, and it is now quite different from `main` (*Loop* 3)
        * You can go back from `dev` to `main` without deleting the app, see [Status for `dev` Branch](#status-for-dev-branch)
* In addition there are specific feature branches that enable users to test new pump and cgm managers or features for existing managers before they are added to the `dev` branch
* You should only test a development or feature branch if you are willing to be an active participant with the developers:
    * [Monitor announcements in zulipchat](https://loop.zulipchat.com/#narrow/channel/144182-development) 
    * Provide feedback
    * Build frequently to obtain the latest feature or bug-fix that is being tested
* If you are willing to help out - this is the way the next release of *Loop* is improved.

Please read this entire page before using any version of *Loop* other than the released code.

## Updates in `dev`

This section provides a permanent link for the overview of changes to `dev` compared to the current release: [`Loop v3.14.18`](releases.md#v31418-highlights){: target="_blank" }.

The `dev` branch is now development code for *Loop* 4 (v3.17.0 and newer). It is now quite different from `main`. See [Status for `dev` Branch](#status-for-dev-branch).

The `dev` branch is subject to frequent updates. Follow along in zulipchat for information about those updates.

* Although the [Status for `dev` Branch](#status-for-dev-branch) is not necessarily updated with every commit to `dev`, it provides a table of updates to `dev` between releases with additional information as needed
* For additional information, the commit history is found here: [LoopWorkspace dev branch commit history](https://github.com/LoopKit/LoopWorkspace/commits/dev/)

### Branches

In addition to the main and dev branches, which are tightly controlled and only updated through a formal pull request and approval process, there are also some feature branches. These branches are subject to more frequent updates, so users testing these branches should follow along in zulipchat for information.

* The `dev` branch is development code for *Loop* 4; *Loop* 3 updates are made to `main` as releases

The graphic below shows the `main` and `dev` branches along with some feature branches. This is a snapshot in time. Always check [Table of Active Branches](#table-of-active-branches).

> ![Active branches for LoopWorkspace](img/loop-development-branches.png ){width="600"}
{align="center"}

### Table of Active Branches

The table below lists active branches. 

* Note that updates may occur and be announced in zulipchat before updates propagate to *LoopDocs*
* Anyone using a feature branch needs to be alert and check zulipchat regularly

| <div style="width:140px"> branch | version # | <div style="width:140px">last updated | comments |
|:--|:--|:--|:--|
| `main` | 3.14.18 | 31 Dec 2026 | [released code](releases.md#v31418-highlights){: target="_blank" }<br>Includes Dana support, see [Dana Pump](../pumps/dana.md){: target="_blank" } |
| `dev` | 3.17.0 | 30 Dec 2026 | *Loop* 4 development code<br>Now quite different from `main`<br>Includes Dana support<br>Includes Tandem Mobi support (open beta)<br>[Status for `dev` Branch](#status-for-dev-branch) |
| ~~`feat/all-managers`~~ | - | no longer maintained | **Use `main` instead**<br>Dana, Medtrum and Eversense are in the released code<br>Build `main` over your existing app; your pump and CGM connections are kept |
| ~~`feat/tandem-next-dev`~~ | - | no longer maintained | **Use `dev` instead**<br>Tandem Mobi (open beta) is in `dev`, see [Status for Tandem Mobi Support](#status-for-tandem-mobi-support) |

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

For Mac Xcode build, you can use the [regular build script](../build/build-app.md#build-select-script){: target="_blank"} and choose `main` or `dev` as a branch. Do not choose `next-dev`: that branch was renamed to `dev`. For other branches, please see [Build other branches](../build/build-dev-mac.md#build-other-branches){: target="_blank"}.

### Version Number Plan

Please see [`Loop` Version Numbering](releases.md#loop-version-numbering) for the current method for version numbering for the `main` and `dev` branches.

* *Loop* 3 releases in `main` continue with 3.14.x
* The `dev` branch for *Loop* 4 starts at v3.17.0
    * This keeps the convention: release versions are even and development versions are odd
    * Versions 3.15.x were used by `next-dev` and *SportMode* test builds; skipping them makes issue reports from `dev` easy to tell apart
* The build number is 59
    * Every branch reported build 58 from September 2026 until this change
    * watchOS does not replace a watch app that has the same build number, so testers coming from those builds kept their old watch app

- - -

### Status for `dev` Branch

<a id="status-for-next-dev-branch"></a>

The `dev` branch is development code for *Loop* 4. Until 06 December 2026, it was called `next-dev`. Then it was renamed to `dev` and the version was bumped to 3.17.0 (59). The old `dev` branch is archived as `dev-3.14`.

!!! warning "`dev` is Now Quite Different from `main`"
    If you built `dev` to test *Loop* 3 updates, the next time you build `dev` you get *Loop* 4 development code.

    * If you don't want to test *Loop* 4 yet, switch to the `main` branch
    * **Tandem Mobi testers: switch to `dev` now**; the `feat/tandem-next-dev` branch is no longer maintained
        * Build `dev` over your existing app; your Tandem Mobi connection and configuration are kept
    * The build number is now 59, so the watch app updates for testers coming from builds that showed build 58

The `dev` branch brings in updates from the open-source part of *Tidepool Loop* 2.0, along with features added by the *Loop* community. The document linked below gives an overview of what is new.

* [*Loop* DIY: What's new](https://github.com/LoopKit/LoopWorkspace/blob/dev/docs/loop-diy-whats-new.md)

The document linked above does not include more recent updates which you find discussed in zulipchat and highlighted below. But the document does provide a solid basis for understanding the new features.

!!! tip "Returning to Released Code"
    You can go back from `dev` to `main` by building over your existing app. You do not need to delete the app.

    * Your pump connection is kept, including your current Omnipod Pod or Medtrum Patch
        * Exception: Tandem Mobi is only supported in the `dev` branch; if you build `main`, *Loop* cannot control your Mobi pump
    * Your glucose, carbs, insulin and dosing history are kept
        * Only details added by *Loop* 4, such as when each reading was received, are dropped
    * Build v3.14.12 or newer so the settings saved by *Loop* 4, including presets, are read correctly

!!! tip "Browser Build in `dev`"
    The `dev` branch has no automatic build; start `4. Build Loop` by hand at least once a month. See [Build `dev` with Browser: One-Time Changes](../browser/build-dev-browser.md#one-time-changes){: target="_blank" }.

Please follow along in [zulipchat: Loop dev](https://loop.zulipchat.com/#narrow/channel/144182-development/topic/Loop.20dev/with/647568663) 

#### Preset Behavior in *Loop* 4

The `dev` branch will eventually be released as *Loop* version 4. The preset (override) behavior is quite different than in *Loop* versions 2 and 3.

!!! tip "Preset Behavior is Different"
    The preset (override) behavior of the released version of *Loop* remembers the insulin needs factor at the time a dose is delivered throughout the duration of insulin activity.

    The new code no longer does that. As soon as the preset is cancelled, the ISF and CR return to their scheduled values. The old, often repeated, do not use extreme overrides because they mess up predictions, is no longer true.  You may need to adjust your preset values when you switch to the `dev` branch.

    In particular - tricks like changing the insulin needs factor of a currently active override, no longer work and should be forgotten.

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

Dana support was added to the released code, `main`, v3.14.15 or later.

* Dana is also in the `dev` branch

* If you were building the `feat/all-managers` branch for Dana, switch to `main`; your pump connection is kept
* For how the pump behaves during a bolus, see [Dana Pump Behavior During a Bolus](../pumps/dana.md#dana-pump-behavior-during-a-bolus){: target="_blank" }

#### Recent Fixes for Dana

These fixes are included in the v3.14.15 release (`main`) and in the `dev` branch.

* **Pump status no longer stale**: the *Loop* app sometimes could not save the Dana pump's state, so after a restart it could show old pump status, such as a suspended pump as not suspended
* **No crash during bolus progress**: the *Loop* app could crash shortly after a bolus started while the bolus progress display was on screen
* **Bolus and basal amounts sent exactly**: some amounts were sent to the pump 0.01 U low, for example a 1.15 U bolus was delivered as 1.14 U
* **Disconnect alert**: the "Pump is disconnected" alert is now cleared correctly when the pump reconnects
* **Overlapping Bluetooth requests**: a second request while one is in progress no longer overwrites the first one's response

- - -

### Status for Tandem Mobi Support

<a id="tandem-mobi-open-beta"></a>

Tandem Mobi support is in open beta in the `dev` branch.

* Build the `dev` branch; see [Build with Browser: `dev`](../browser/build-dev-browser.md){: target="_blank" } or [Build with Mac: `dev`](../build/build-dev-mac.md){: target="_blank" }
* Read [Status for `dev` Branch](#status-for-dev-branch) before you build: `dev` is *Loop* 4 development code with changes beyond Tandem support
* If you were building `feat/tandem-next-dev`, switch to `dev`: the `feat/tandem-next-dev` branch is no longer updated
    * Build `dev` over your existing app; your Tandem Mobi connection and configuration are kept
* Follow the [Tandem Mobi Open Beta topic](https://loop.zulipchat.com/#narrow/channel/144182-development/topic/Tandem.20Mobi.20Open.20Beta/with/640908737) on zulipchat for updates
* To add the pump, see [Tandem Mobi Setup](../setup/add-pump.md#tandem-mobi-setup)

## OmnipodKit Information

When you build the `main` (v3.14.2 or newer) or `dev` branch over an older build, your Pod is automatically transitioned to use a new Pump Manager: OmnipodKit. You will notice the user interface is a little different from the older managers (OmniKit and OmniBLE).

* Some layout adjustments
* Some new labels
* Some reworked sub-menus with added information or features
* Omnipod 5 Support provided along with Classic and DASH support
    * Released version v3.14.7 or newer (please build v3.14.14 or newer for important updates)
    * Starting with development versions v3.14.3

!!! warning "Update to v3.14.14 or later"
    The Pod Keep Alive feature was rewritten with various improvements and bug fixes implemented over the last few versions. Please update to v3.14.14 or newer as soon as possible.
    
    Even if you do not use an iPhone 16/17e model with Atlas DASH Pods, it is still worth updating.

    For those who do use an iPhone 16/17e model with Atlas DASH Pods, you will get better performance with v3.14.14 and should leave the Pod Keep Alive setting at the default value of "When Open".

One of the biggest things is that you can [Switch Pod Type](../pumps/omnipod.md#switch-pod-type){: target="_blank" } between Pods without deleting the pump manager. That means all your configuration choices for desired notifications and type of Insulin are maintained when you change Pod Type. With `main` v3.14.2 through v3.14.6, only Eros and DASH are supported. With `main` v3.14.7 or newer and with `dev`, Eros, DASH and Omnipod 5 are all supported.

!!! question "Why OmnipodKit?"
    When the initial work to add DASH to the supported pumps was started in 2021, a completely separate pump submodule was created distinct from the Classic (Eros) pump submodule. In other words, OmniBLE handled DASH and OmniKit handled Eros.

    A significant portion of the two repositories serve the same function. Whenever a fix or improvement was added to OmniBLE, it was duplicated and added to OmniKit. Having a universal pod manager saves significant developer resources.

    OmnipodKit provides the individual support needed for different *Pod Type* while using a single copy of code for most of the logic and user interface.

    The improvements that have been going on in the background landed in the new pump manager only - and were not replicated in the OmniKit or OmniBLE repositories.

    This will be a significant time saver for developers moving forward for updating code and adding support for new types of pods.

- - -

## Update History

### `next-dev` Becomes `dev` (v3.17.0)

On 06 December 2026, the `next-dev` branch was renamed to `dev` and the old `dev` branch was archived as `dev-3.14`. These are the last updates to `next-dev` and the first to the new `dev`.

??? abstract "PRs for the last `next-dev` and first `dev` updates (click to open)"

    | Date | PR | Summary |
    |:--|:-:|:--|
    | 04 Dec 2026 | [608](https://github.com/LoopKit/LoopWorkspace/pull/608) | Update G7SensorKit: rescan after a 2-second wait, the same change as in v3.14.15 ([G7SensorKit PR 149](https://github.com/LoopKit/G7SensorKit/pull/149))<br>Update GlookoService: send insulin for pumps that give no serial number, such as Medtrum<br>Update CGMBLEKit: calibration state 18 is a temporary sensor issue ([CGMBLEKit PR 233](https://github.com/LoopKit/CGMBLEKit/pull/233))<br>Update Loop: presets fixes for training text, the 110% example and time-in-range colors ([Loop PR 2708](https://github.com/LoopKit/Loop/pull/2708))<br>Update OmnipodKit: Omnipod 5 reset fault decoding, setup recovery after lost communication, translations ([OmnipodKit PR 232](https://github.com/loopandlearn/OmnipodKit/pull/232)) |
    | 05 Dec 2026 | [610](https://github.com/LoopKit/LoopWorkspace/pull/610) | Merge the old `dev` into `next-dev` before the rename: GitHub Actions updates (Xcode 27.1 build, certificate setup checks) and the Loop, LoopKit, CGMBLEKit, LibreTransmitter, LoopSupport and MinimedKit updates from the *Loop* 3 releases |
    | 06 Dec 2026 | [609](https://github.com/LoopKit/LoopWorkspace/pull/609) | Update GlookoService: a refused entry no longer holds up the rest<br>Update OmnipodKit: record the resume when recovering an unacknowledged resume ([OmnipodKit PR 235](https://github.com/loopandlearn/OmnipodKit/pull/235))<br>Update TidepoolService: upload pump events in batches of 1000 ([TidepoolService PR 54](https://github.com/LoopKit/TidepoolService/pull/54)) |
    | 06 Dec 2026 | [612](https://github.com/LoopKit/LoopWorkspace/pull/612) | Point branch references at `dev` after the rename |
    | 06 Dec 2026 | [613](https://github.com/LoopKit/LoopWorkspace/pull/613) | Bump version to 3.17.0 (59)<br>Update LoopKit: swipe to dismiss settings cards, picker values fit their width ([LoopKit PR 712](https://github.com/LoopKit/LoopKit/pull/712), [PR 713](https://github.com/LoopKit/LoopKit/pull/713))<br>Update GlookoService: sign in to accounts with two-step verification |
    | 06 Dec 2026 | [614](https://github.com/LoopKit/LoopWorkspace/pull/614) | Bring `dev` up to date with the v3.14.15 release and add Dana support<br>Add the DanaKit submodule on its `loop-dev` branch, which builds with *Loop* 4 and includes the fix for overlapping Bluetooth requests ([DanaKit PR 63](https://github.com/bastiaanv/DanaKit/pull/63))<br>Add DanaKit tests and translation scripts |
    | 06 Dec 2026 | [615](https://github.com/LoopKit/LoopWorkspace/pull/615) | Add the TandemKit submodule for Tandem Mobi support (open beta), on its `loop-dev` branch, which builds with *Loop* 4<br>Add TandemKit tests and translation scripts |
    | 07 Dec 2026 | [617](https://github.com/LoopKit/LoopWorkspace/pull/617) | Update MedtrumKit: bring in the Medtrum fixes already in `main`, including the connect rework, patch change handling, dose floor and QR scan of the base serial number ([MedtrumKit PR 15](https://github.com/LoopKit/MedtrumKit/pull/15)) |
    | 09 Dec 2026 | [620](https://github.com/LoopKit/LoopWorkspace/pull/620) | Update Loop: share Therapy Settings as plain text, record the installed build in version history and dosing decisions, keep Live Activities across background relaunches, upload existing overrides and CGM events when a remote data service is added, and performance improvements ([Loop PR 2722](https://github.com/LoopKit/Loop/pull/2722), [PR 2686](https://github.com/LoopKit/Loop/pull/2686), [PR 2704](https://github.com/LoopKit/Loop/pull/2704), [PR 2713](https://github.com/LoopKit/Loop/pull/2713))<br>Update LoopKit: remote actions to switch, save and delete therapy profiles, dose syncing and chart label fixes, and performance improvements ([LoopKit PR 707](https://github.com/LoopKit/LoopKit/pull/707))<br>Update LoopAlgorithm: performance changes needed by Loop<br>Update NightscoutService: upload the build in devicestatus as `loop.build` ([NightscoutService PR 50](https://github.com/LoopKit/NightscoutService/pull/50))<br>Update LoopSupport: send version history with issue reports<br>Update TidepoolService: keep workout uploads and alert delays within Tidepool limits |
    | 14 Dec 2026 | [625](https://github.com/LoopKit/LoopWorkspace/pull/625) | Update TandemKit: fix a Bluetooth data race ([TandemKit PR 687](https://github.com/jwoglom/TandemKit/pull/687), [PR 688](https://github.com/jwoglom/TandemKit/pull/688)) |
    | 14 Dec 2026 | [622](https://github.com/LoopKit/LoopWorkspace/pull/622) | Update GitHub Actions: a new `Weekly Build` action runs every Saturday and calls `4. Build Loop`, certificates are checked only when a build needs them, and `zzz Phasing Out` is removed (see [Browser Build in `dev`](../browser/build-dev-browser.md#one-time-changes)) |
    | 14 Dec 2026 | [626](https://github.com/LoopKit/LoopWorkspace/pull/626) | Update Loop: inline wheel for glucose alert levels, a glyph and subtitle for Algorithm Experiments, watch carb entries respect the future-time limit, the watch shows the age of the last loop, Log Dose date label fix ([Loop PR 2712](https://github.com/LoopKit/Loop/pull/2712), [PR 2716](https://github.com/LoopKit/Loop/pull/2716), [PR 2721](https://github.com/LoopKit/Loop/pull/2721), [PR 2735](https://github.com/LoopKit/Loop/pull/2735), [PR 2676](https://github.com/LoopKit/Loop/pull/2676))<br>Update LoopKit: device log times and faster settings history ([LoopKit PR 725](https://github.com/LoopKit/LoopKit/pull/725), [PR 724](https://github.com/LoopKit/LoopKit/pull/724))<br>Update OmnipodKit: ask before pairing a Pod whose certificate is not Insulet's, show expiration minutes on the last day, standard temp basal pickers, no RileyLink Setup screen after an Eros Pod is deactivated, dose and fault handling fixes ([OmnipodKit PR 202](https://github.com/loopandlearn/OmnipodKit/pull/202), [PR 218](https://github.com/loopandlearn/OmnipodKit/pull/218), [PR 234](https://github.com/loopandlearn/OmnipodKit/pull/234), [PR 239](https://github.com/loopandlearn/OmnipodKit/pull/239), [PR 236](https://github.com/loopandlearn/OmnipodKit/pull/236), [PR 237](https://github.com/loopandlearn/OmnipodKit/pull/237))<br>Update LibreTransmitter: Libre 2 Gen 2 sensor support ([LibreTransmitter PR 72](https://github.com/LoopKit/LibreTransmitter/pull/72))<br>Update G7SensorKit: keep a failed sensor's status until it is replaced ([G7SensorKit PR 153](https://github.com/LoopKit/G7SensorKit/pull/153))<br>Update EversenseKit, MinimedKit and TidepoolService: logging, code owners and settings upload |
    | 18 Dec 2026 | [628](https://github.com/LoopKit/LoopWorkspace/pull/628) | Update GitHub Actions: remove `Weekly Build`, which *GitHub* also disabled, so `dev` has no automatic build; when *GitHub* has no free build computer, the run summary says so and suggests when to try again (see [Browser Build in `dev`](../browser/build-dev-browser.md#one-time-changes)) |
    | 22 Dec 2026 | [633](https://github.com/LoopKit/LoopWorkspace/pull/633) | **Fix for switching pumps**: a suspend left over from the old pump no longer continues after the switch, which could make *Loop* give too much insulin; updates Loop, LoopKit, MinimedKit and OmnipodKit together ([LoopKit PR 729](https://github.com/LoopKit/LoopKit/pull/729), [PR 736](https://github.com/LoopKit/LoopKit/pull/736), [PR 737](https://github.com/LoopKit/LoopKit/pull/737), [Loop PR 2747](https://github.com/LoopKit/Loop/pull/2747), [PR 2754](https://github.com/LoopKit/Loop/pull/2754), [MinimedKit PR 54](https://github.com/LoopKit/MinimedKit/pull/54), [PR 55](https://github.com/LoopKit/MinimedKit/pull/55), [OmnipodKit PR 243](https://github.com/loopandlearn/OmnipodKit/pull/243), [PR 247](https://github.com/loopandlearn/OmnipodKit/pull/247))<br>Update Loop, LoopKit and LoopAlgorithm: bring in *Tidepool* changes, including preset history that keeps the name each preset had when it ran, insulin and carb charts that keep going without recent glucose, and a refused bolus no longer recorded as delivered ([Loop PR 2739](https://github.com/LoopKit/Loop/pull/2739), [LoopKit PR 726](https://github.com/LoopKit/LoopKit/pull/726), [LoopAlgorithm PR 21](https://github.com/LoopKit/LoopAlgorithm/pull/21))<br>Update Loop: a fingerstick entered when the CGM is down runs the loop right away, the recommended bolus sent to *Nightscout* is rounded to what the pump can deliver ([Loop PR 2740](https://github.com/LoopKit/Loop/pull/2740), [PR 2749](https://github.com/LoopKit/Loop/pull/2749))<br>Update LoopKit: syncing pump events can no longer delete a newer dose ([LoopKit PR 727](https://github.com/LoopKit/LoopKit/pull/727))<br>Update OmnipodKit: fix a crash when the phone clock is moved back ([OmnipodKit PR 246](https://github.com/loopandlearn/OmnipodKit/pull/246))<br>Update G7SensorKit: find the sensor when switching from the *Dexcom* app to direct pairing, faster pairing, translation fixes ([G7SensorKit PR 156](https://github.com/LoopKit/G7SensorKit/pull/156), [PR 137](https://github.com/LoopKit/G7SensorKit/pull/137), [PR 157](https://github.com/LoopKit/G7SensorKit/pull/157))<br>Update GlookoService and LoopSupport: improve the reports used for troubleshooting ([GlookoService PR 2](https://github.com/Nutcasey/GlookoService/pull/2), [LoopSupport PR 47](https://github.com/LoopKit/LoopSupport/pull/47)) |
    | 28 Dec 2026 | [638](https://github.com/LoopKit/LoopWorkspace/pull/638) | Prepare *Loop* for building with *Xcode* Cloud |
    | 29 Dec 2026 | [641](https://github.com/LoopKit/LoopWorkspace/pull/641) | Update the *Xcode* Cloud build script: optional automatic updates without changing the fork |
    | 30 Dec 2026 | [646](https://github.com/LoopKit/LoopWorkspace/pull/646) | Update Loop: show the expiration date in apps built with *Xcode* Cloud, fix a crash after adding a Medtronic pump from the status screen, alerts appear in their own window and in the right order, keep the time left when alerts are rescheduled after a mute change, Live Activity display picker fix ([Loop PR 2765](https://github.com/LoopKit/Loop/pull/2765), [PR 2760](https://github.com/LoopKit/Loop/pull/2760), [PR 2702](https://github.com/LoopKit/Loop/pull/2702), [PR 2762](https://github.com/LoopKit/Loop/pull/2762), [PR 2763](https://github.com/LoopKit/Loop/pull/2763), [PR 2768](https://github.com/LoopKit/Loop/pull/2768), [PR 2717](https://github.com/LoopKit/Loop/pull/2717)) |
    | 30 Dec 2026 | [648](https://github.com/LoopKit/LoopWorkspace/pull/648) | Update the *Xcode* Cloud build script: use the customizations in `build_loop.yml`, and stop the build if one cannot be downloaded or applied |

### Detailed updates from v3.14.17 to v3.14.18

This release was made directly to `main` with [LoopWorkspace PR 649](https://github.com/LoopKit/LoopWorkspace/pull/649). It changes only the build and the version number, not the *Loop* app.

??? abstract "Updates from v3.14.17 to v3.14.18 (click to open)"

    | Date | # of commits | Summary |
    |:--|:-:|:--|
    | 31 Dec 2026 | 4 | Update the *Xcode* Cloud build script: use the customizations in `build_loop.yml`, and stop the build if one cannot be downloaded or applied<br>Update `build_loop.yml`: add a notice about customizations<br>Bump version to 3.14.18 |

The `dev` branch already had these changes, from [LoopWorkspace PR 648](https://github.com/LoopKit/LoopWorkspace/pull/648).

### Detailed updates from v3.14.16 to v3.14.17

This release was made directly to `main` with [LoopWorkspace PR 644](https://github.com/LoopKit/LoopWorkspace/pull/644). It is the first release that includes building with *Xcode* Cloud, which was added to `main` with [LoopWorkspace PR 639](https://github.com/LoopKit/LoopWorkspace/pull/639).

??? abstract "Updates from v3.14.16 to v3.14.17 (click to open)"

    | Date | # of commits | Summary |
    |:--|:-:|:--|
    | 28 Dec 2026 | 1 | Prepare *Loop* for building with *Xcode* Cloud |
    | 29 Dec 2026 | 5 | Update Loop: show the expiration date in apps built with *Xcode* Cloud; fix a crash when the app opens ([Loop PR 2775](https://github.com/LoopKit/Loop/pull/2775), [PR 2776](https://github.com/LoopKit/Loop/pull/2776))<br>Update the *Xcode* Cloud build script: optional automatic updates without changing the fork<br>Update `fastlane/testflight.md`: describe automatic updates with *Xcode* Cloud<br>Add `CODEOWNERS`, as in `dev`<br>Bump version to 3.14.17 |

The `dev` branch already had the *Xcode* Cloud changes, from [LoopWorkspace PR 638](https://github.com/LoopKit/LoopWorkspace/pull/638) and [PR 641](https://github.com/LoopKit/LoopWorkspace/pull/641). It also had the crash fix, from [Loop PR 2658](https://github.com/LoopKit/Loop/pull/2658). It got the expiration date fix on 30 December 2026, with [LoopWorkspace PR 646](https://github.com/LoopKit/LoopWorkspace/pull/646).

### Detailed updates from v3.14.15 to v3.14.16

This release was made directly to `main` with [LoopWorkspace PR 637](https://github.com/LoopKit/LoopWorkspace/pull/637). It changes only the *GitHub* build actions and their instructions.

??? abstract "Updates from v3.14.15 to v3.14.16 (click to open)"

    | Date | # of commits | Summary |
    |:--|:-:|:--|
    | 27 Dec 2026 | 2 | Update GitHub Actions: `4. Build Loop` needs one Mac instead of three and checks certificates only when a build fails because of them; when *GitHub* has no computer free, the run says so<br>Update `fastlane/testflight.md`: do not rely on automatic builds<br>Bump version to 3.14.16 |

The `dev` branch already had these build action changes, from [LoopWorkspace PR 622](https://github.com/LoopKit/LoopWorkspace/pull/622) and [PR 628](https://github.com/LoopKit/LoopWorkspace/pull/628).

### Detailed updates from v3.14.14 to v3.14.15

This release was made directly to `main` with [LoopWorkspace PR 607](https://github.com/LoopKit/LoopWorkspace/pull/607).

??? abstract "Updates from v3.14.14 to v3.14.15 (click to open)"

    | Date | # of commits | Summary |
    |:--|:-:|:--|
    | 04 Dec 2026 | 2 | Update G7SensorKit to `c2d3c0a`: rescan after a 2-second wait instead of a start-delay reconnect ([G7SensorKit PR 148](https://github.com/LoopKit/G7SensorKit/pull/148))<br>Bump version to 3.14.15 |
    | 05 Dec 2026 | 1 | Add the DanaKit submodule to add Dana support (same content as `feat/all-managers`)<br>DanaKit on `loop-3-dev` includes: save pump state when a dose has no insulin type, fix a crash during bolus progress, send exact bolus and basal amounts, clear disconnect alerts on reconnect, handle overlapping connection requests ([DanaKit PR 72](https://github.com/bastiaanv/DanaKit/pull/72), [PR 73](https://github.com/bastiaanv/DanaKit/pull/73), [PR 74](https://github.com/bastiaanv/DanaKit/pull/74))<br>Update Scripts: add DanaKit to the translation and fork scripts |

The old `dev` branch was not brought into alignment with `main` at v3.14.15 before it was archived as `dev-3.14`.

### Detailed updates from v3.14.13 to v3.14.14

This was a hotfix release made directly to `main` with [LoopWorkspace PR 600](https://github.com/LoopKit/LoopWorkspace/pull/600).

??? abstract "Updates from v3.14.13 to v3.14.14 (click to open)"

    | Date | # of commits | Summary |
    |:--|:-:|:--|
    | 29 Nov 2026 | 7 | Update G7SensorKit to `305a891`: control responses before authentication, read every backfill record ([G7SensorKit PR 121](https://github.com/LoopKit/G7SensorKit/pull/121), [PR 122](https://github.com/LoopKit/G7SensorKit/pull/122))<br>Update TrueTime.swift to `a9fee6a`: NTP round-trip timeout, crash fix, iOS 15.0 deployment target ([TrueTime PR 5](https://github.com/LoopKit/TrueTime.swift/pull/5), [PR 6](https://github.com/LoopKit/TrueTime.swift/pull/6), [PR 4](https://github.com/LoopKit/TrueTime.swift/pull/4))<br>Update MedtrumKit to `a191a1f`: connect rework, suspended status, dose floor, base serial QR scan ([MedtrumKit PR 206](https://github.com/jbr7rr/MedtrumKit/pull/206), [PR 220](https://github.com/jbr7rr/MedtrumKit/pull/220), [PR 222](https://github.com/jbr7rr/MedtrumKit/pull/222), [PR 223](https://github.com/jbr7rr/MedtrumKit/pull/223))<br>Bump version to 3.14.14<br>Update OmnipodKit to `4f59a04`: test only ([OmnipodKit PR 227](https://github.com/loopandlearn/OmnipodKit/pull/227))<br>Update LibreTransmitter to `23df4dd`: Libre 2 EU pairing for 303 serials ([LibreTransmitter PR 68](https://github.com/LoopKit/LibreTransmitter/pull/68))<br>Update EversenseKit to `7b9a571`: report the actual alarm instead of weekly calibration ([EversenseKit PR 72](https://github.com/bastiaanv/EversenseKit/pull/72)) |
    | 30 Nov 2026 | 1 | Update OmnipodKit to `f586724`: Pod setup recovery after lost communication, O5 reset fault decoding ([OmnipodKit PR 231](https://github.com/loopandlearn/OmnipodKit/pull/231), [PR 229](https://github.com/loopandlearn/OmnipodKit/pull/229)) |
    | 01 Dec 2026 | 5 | Update CGMBLEKit to `fadca5c`: "Temporary sensor issue" for calibration state 18 ([CGMBLEKit PR 229](https://github.com/LoopKit/CGMBLEKit/pull/229))<br>Update G7SensorKit to `bc547f3`: G7 reconnect fixes from `next-dev` ([G7SensorKit PR 143](https://github.com/LoopKit/G7SensorKit/pull/143))<br>Update MedtrumKit to `558dd81`: keep a delivered bolus when a second one is sent ([MedtrumKit PR 221](https://github.com/jbr7rr/MedtrumKit/pull/221))<br>Update MinimedKit to `2187ed2`: read the RileyLink battery level on every refresh ([MinimedKit PR 42](https://github.com/LoopKit/MinimedKit/pull/42))<br>Update translations for LoopSupport, MedtrumKit and OmnipodKit ([LoopSupport PR 51](https://github.com/LoopKit/LoopSupport/pull/51), [MedtrumKit PR 228](https://github.com/jbr7rr/MedtrumKit/pull/228), [OmnipodKit PR 233](https://github.com/loopandlearn/OmnipodKit/pull/233)) |
    | 03 Dec 2026 | 1 | Update G7SensorKit to `eead4fe`: stop identify links from making iOS pair with a new sensor ([G7SensorKit PR 146](https://github.com/LoopKit/G7SensorKit/pull/146)) |

[LoopWorkspace PR 606](https://github.com/LoopKit/LoopWorkspace/pull/606) brought the `dev` branch into alignment with `main` at v3.14.14 on 03 Dec 2026.

### Detailed updates from v3.14.12 to v3.14.13

This was a hotfix release made directly to `main` with [LoopWorkspace PR 588](https://github.com/LoopKit/LoopWorkspace/pull/588).

??? abstract "Updates from v3.14.12 to v3.14.13 (click to open)"

    | Date | # of commits | Summary |
    |:--|:-:|:--|
    | 13 Nov 2026 | 3 | Update G7SensorKit to `a03a295`: revert the reconnect with a start delay from v3.14.12 ([G7SensorKit PR 120](https://github.com/LoopKit/G7SensorKit/pull/120), reverting [G7SensorKit PR 109](https://github.com/LoopKit/G7SensorKit/pull/109))<br>Bump version to 3.14.13 |

The `dev` branch was brought into alignment with `main` with [LoopWorkspace PR 589](https://github.com/LoopKit/LoopWorkspace/pull/589). The code in `dev` is identical to the released code.

### Detailed updates from v3.14.11 to v3.14.12

#### Summary of updates while preparing for v3.14.12

??? abstract "Updates while preparing for v3.14.12 (click to open)"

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

??? abstract "Updates to `dev` while preparing for v3.14.11 (click to open)"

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

??? abstract "Updates to `release/v3.14.11` (click to open)"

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
