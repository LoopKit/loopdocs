## Loop Releases

The new features added with each Loop release are provided for reference.

For information about version 2 releases and compatibility between version 2 and 3, refer to [Older Releases](releases-version2.md){: target="_blank" }.

- - -

## Current Release

The current released version for the *Loop* app is v3.14.18 and is built from the `main` branch of LoopWorkspace. The dates and contents for releases are summarized below in reverse chronological order (so newest release information comes first).

### What Version Do I Have?

Tap on the Settings icon at the toolbar of the *Loop* app and look at the version information at upper left.
    
![Determine current app version on app settings screen](img/app-version.png){width="400"}
{align="center"}

### Is the Released Version Newer?

Release information is found on the [*GitHub*&nbsp;_<span translate="no">LoopKit/LoopWorkspace</span>_&nbsp;release page](https://github.com/LoopKit/LoopWorkspace/releases).

> Older releases, `Loop v3.4.4` and earlier, are documented at [*GitHub*&nbsp;_<span translate="no">LoopKit/Loop</span>_&nbsp;release page](https://github.com/LoopKit/Loop/releases).

- - -

## Loop 3 Version History

- - -

## Loop v3.14.18

[*Loop* v3.14.18](https://github.com/LoopKit/LoopWorkspace/releases/tag/v3.14.18) was released on 31 December 2026.

This release is for people who build with [*Xcode* Cloud](../build/xcode-cloud.md){: target="_blank" } and use [customizations](../browser/custom-browser.md){: target="_blank" }. The *Loop* app is identical to v3.14.17 except for the version number.

#### v3.14.18 Highlights

**Xcode Cloud Users with Customizations**

* *Xcode* Cloud now uses the customizations you added to `build_loop.yml`
    * Before, it used only those in the `patches` folder of your fork and left out the others without telling you
* Check `build_loop.yml` in your fork **before** your next build, and remove any customization you no longer want
    * The customizations listed there are included in your next build, even if *Apple* starts it automatically on Sunday
    * Some customizations change how the *Loop* app doses
* If a customization cannot be downloaded or does not fit this version, the build stops, so you do not get an app without it
    * Fix or remove that customization, then build again; see [The Build Failed Because of a Customization](../build/xcode-cloud-errors.md#the-build-failed-because-of-a-customization){: target="_blank" }
* Customizations in the older `build_loop_auto.yml` file are not used; move them to `build_loop.yml`

**Xcode Cloud Users without Customizations**

* If you have v3.14.17, you do not need to build again

**All Other Users**

* You do not need to build again unless your app is about to expire

#### v3.14.18 PRs Included

??? abstract "PRs included in v3.14.18 (click to open)"

    [LoopWorkspace PR 649](https://github.com/LoopKit/LoopWorkspace/pull/649) added all the changes in v3.14.18 to `main`. Most users do not need this level of detail.

    | Area | PR | Change |
    |:--|:--|:--|
    | Xcode Cloud | [LoopWorkspace PR 649](https://github.com/LoopKit/LoopWorkspace/pull/649) | Run the Customize Loop step of the fork's own `build_loop.yml`, and stop the build if a customization cannot be downloaded or applied<br>Same change as [LoopWorkspace PR 648](https://github.com/LoopKit/LoopWorkspace/pull/648) in the `dev` branch |
    | Build instructions | [LoopWorkspace PR 649](https://github.com/LoopKit/LoopWorkspace/pull/649) | Add a notice to `build_loop.yml`: the *Loop and Learn* customizations are not part of *Loop*, and some change how the *Loop* app doses |

- - -

## Loop v3.14.17

[*Loop* v3.14.17](https://github.com/LoopKit/LoopWorkspace/releases/tag/v3.14.17) was released on 29 December 2026.

This is the first numbered release that includes building with [*Xcode* Cloud](../build/xcode-cloud.md){: target="_blank" }. With *Xcode* Cloud, *Apple* builds the *Loop* app for you and sends it to *TestFlight*. You set it up once on your iPhone, and you do not need a Mac.

*Xcode* Cloud was first added to the released code on 28 December 2026, without a new version number. If you built the released code with *Xcode* Cloud before v3.14.17, your app shows v3.14.16.

The *Loop* app has two changes from v3.14.16: an app built with *Xcode* Cloud now shows when it expires, and an occasional crash when you open the app is fixed.

#### v3.14.17 Highlights

**All Users**

* Fixes an occasional crash when you open the *Loop* app
    * You do not need to build again because of this crash
    * If it happens with an older version, open the app again until it stays open

**Xcode Cloud Users**

* The *Loop* app now shows when it expires, and warns you before it stops working
    * Apps built with *Xcode* Cloud before this release do neither
    * If you have one of those, [build again](../build/xcode-cloud-update.md#build-again){: target="_blank" } and install the new build
* The build script is ready for [automatic builds](../build/xcode-cloud-update.md#automatic-builds){: target="_blank" }

**Browser Build Users**

* If your app expires soon, use [Build with *Xcode* Cloud](../build/xcode-cloud.md){: target="_blank" }; building with a browser is not recommended right now
* Otherwise, you do not need to build again yet

#### v3.14.17 PRs Included

??? abstract "PRs included in v3.14.17 (click to open)"

    [LoopWorkspace PR 644](https://github.com/LoopKit/LoopWorkspace/pull/644) added the changes in v3.14.17 to `main`, except for LoopWorkspace PR 639, which was added to `main` on 28 December 2026. Most users do not need this level of detail.

    | Area | PR | Change |
    |:--|:--|:--|
    | Loop app | [Loop PR 2775](https://github.com/LoopKit/Loop/pull/2775) | Show the expiration date in apps built with *Xcode* Cloud; it is the build time plus 90 days<br>Same fix as [Loop PR 2765](https://github.com/LoopKit/Loop/pull/2765) |
    | Loop app | [Loop PR 2776](https://github.com/LoopKit/Loop/pull/2776) | Register the log export task once, while the app starts; registering it late or twice could crash the app<br>Adapted from [Loop PR 2658](https://github.com/LoopKit/Loop/pull/2658) |
    | Xcode Cloud | [LoopWorkspace PR 639](https://github.com/LoopKit/LoopWorkspace/pull/639) | Prepare *Loop* for building with *Xcode* Cloud |
    | Xcode Cloud | [LoopWorkspace PR 641](https://github.com/LoopKit/LoopWorkspace/pull/641) | Optional automatic updates: when `LOOP_AUTO_UPDATE` is `1`, each build adds the newest code without changing the fork; first made in the `dev` branch |

- - -

## Loop v3.14.16

[*Loop* v3.14.16](https://github.com/LoopKit/LoopWorkspace/releases/tag/v3.14.16) was released on 27 December 2026.

This release is for people who build with a browser. It changes only the *GitHub* build actions and their instructions. The *Loop* app is identical to v3.14.15 except for the version number.

#### v3.14.16 Highlights

**Browser Build Users**

*GitHub* does not have enough Macs right now, and many builds fail with "The job was not acquired by Runner of type hosted even after multiple attempts". This message does not mean there is a problem with your setup or your secrets. See [Browser Build Is Not Recommended Right Now](../browser/bb-overview.md#github-mac-shortage){: target="_blank" }.

* A normal build now needs one Mac instead of three, which gives each build a better chance
    * Certificates are checked only if the build fails because of them
* If *GitHub* has no Mac free, the action now says so in plain language
* You may still need to try many times
* Update your fork **before** you build; otherwise your first build still needs three Macs
    * See [How to Update or Rebuild](../browser/bb-update.md#how-to-update-or-rebuild){: target="_blank" }

**Mac Xcode Users**

* There is no change to the app; you do not need to update from v3.14.15

**If You Already Have v3.14.15**

* There is no need to hurry; your app works the same, so build again before it expires in *TestFlight*

#### v3.14.16 PRs Included

??? abstract "PRs included in v3.14.16 (click to open)"

    [LoopWorkspace PR 637](https://github.com/LoopKit/LoopWorkspace/pull/637) added the changes in v3.14.16 to `main`. The build action changes were first made in the `dev` branch with the PRs below. Most users do not need this level of detail.

    | Area | PR | Change |
    |:--|:--|:--|
    | Browser Build | [LoopWorkspace PR 622](https://github.com/LoopKit/LoopWorkspace/pull/622) | `4. Build Loop` builds first and checks certificates only if the build fails because of them, then builds again on the same Mac<br>The weekly schedule in `main` is not changed |
    | Browser Build | [LoopWorkspace PR 628](https://github.com/LoopKit/LoopWorkspace/pull/628) | When *GitHub* has no computer free, the run says so in plain language |

- - -

## Loop v3.14.15

[*Loop* v3.14.15](https://github.com/LoopKit/LoopWorkspace/releases/tag/v3.14.15) was released on 05 December 2026.

This release adds support for Dana pumps and includes a Dexcom G7 change. Otherwise it is identical to v3.14.14.

#### v3.14.15 Highlights

**Dana Users**

* Added support for Dana-i, Dana-i2 and DanaRS-v3 pumps
    * See [Dana Setup](../setup/add-pump.md#dana-setup){: target="_blank" } to add a Dana pump
* If you were building the `feat/all-managers` branch for Dana, switch to `main`; your pump connection is kept
* Includes several Dana fixes; for details, see [v3.14.15 PRs Included](#v31415-prs-included)

**Dexcom G7 Users**

* Fixes missed G7 readings on some phones with v3.14.14; if you use a G7, please update to v3.14.15

**All Other Users**

* There is no functional change from v3.14.14; update when convenient

#### v3.14.15 PRs Included

??? abstract "PRs included in v3.14.15 (click to open)"

    [LoopWorkspace PR 607](https://github.com/LoopKit/LoopWorkspace/pull/607) added the changes in v3.14.15 to `main`. The table below lists the PRs it includes. Most users do not need this level of detail.

    | Area | PR | Change |
    |:--|:--|:--|
    | Dexcom G7 | [G7SensorKit PR 148](https://github.com/LoopKit/G7SensorKit/pull/148) | Rescan 2 seconds after every link ends and reconnect right away, as in v3.14.13 (replaces the 30-second start delay from [G7SensorKit PR 143](https://github.com/LoopKit/G7SensorKit/pull/143))<br>With v3.14.14, one iPhone 17 missed 16% of its readings, compared with less than 1% on v3.14.13<br>All the other G7 improvements from v3.14.14 are kept |
    | Dana | [DanaKit PR 72](https://github.com/bastiaanv/DanaKit/pull/72) | Save the pump state when a dose has no insulin type, so the pump status is not stale after a restart |
    | Dana | [DanaKit PR 73](https://github.com/bastiaanv/DanaKit/pull/73) | Deliver bolus progress updates on the main thread, fixing a crash during a bolus |
    | Dana | [DanaKit PR 74](https://github.com/bastiaanv/DanaKit/pull/74) | Send exact bolus and basal amounts, clear disconnect alerts on reconnect, handle overlapping connection requests |

- - -

## Loop v3.14.14

[*Loop* v3.14.14](https://github.com/LoopKit/LoopWorkspace/releases/tag/v3.14.14) was released on 03 December 2026.

The release provides a number of fixes and improvements for some CGMs and pumps.

#### v3.14.14 Highlights

**Dexcom G7 Users**

* Fewer missed readings, especially when the Dexcom app is also running
* *Loop* fills in readings missed during a gap
* More reliable reconnects to the sensor
    * Restores the improvement v3.14.13 reverted, without the missed readings
    * Some phones still missed readings, so v3.14.15 changed the reconnect timing back; see [v3.14.15 Highlights](#v31415-highlights)
* *Loop* no longer interferes when the Dexcom app pairs a new sensor

**Dexcom G5 and G6 Users**

* A sensor problem mid-session shows "Temporary sensor issue" instead of "Sensor is warming up"

**Libre 2 EU Users**

* Sensors with serial numbers starting with 303 pair instead of failing with "Wrong sensor type detected"

**Eversense 365 Users**

* Transmitter alarms, such as Low Glucose, show the correct alert instead of "1 Weekly Calibration Phase"

**Omnipod Users**

* Pod setup recovers if *Loop* loses communication with the Pod partway through
    * Fixes a rare case reported only once: *Loop* lost communication at one particular setup step, and the Pod delivered an extra insulin dose and then faulted
    * Pod setup handles lost communication more robustly

**Medtrum Users**

* Insulin history keeps both boluses when *Loop* sends two at once, such as a remote bolus and an automatic bolus
* A more reliable connection to the pump base
* A suspended patch shows "Suspended" instead of "Patch Error"
* *Loop* rounds temp basal rates and boluses down, never up, to amounts the patch can deliver
* You can enter the pump base serial number by scanning its QR code

**Medtronic Users**

* Without MySentry, the RileyLink battery level updates regularly
    * If you set a RileyLink battery alert level, you get the Low RileyLink Battery alert

**All Users**

* More reliable check of your phone's time against an internet time server
    * Fixes false warnings about your phone's time settings
    * Fixes a background crash that could stop CGM readings until you opened the app
* Updated translations for *Loop* support screens, Omnipod and Medtrum

#### v3.14.14 PRs Included

??? abstract "PR included in v3.14.14 (click to open)"

    [LoopWorkspace PR 600](https://github.com/LoopKit/LoopWorkspace/pull/600) added the changes in v3.14.14 to `main`. The table below lists the PRs it includes. Most users do not need this level of detail.

    | Area | PR | Change |
    |:--|:--|:--|
    | Dexcom G7 | [G7SensorKit PR 121](https://github.com/LoopKit/G7SensorKit/pull/121) | Turn on the notifications that carry the reading before the Dexcom app finishes authenticating |
    | Dexcom G7 | [G7SensorKit PR 122](https://github.com/LoopKit/G7SensorKit/pull/122) | Read every backfill record |
    | Dexcom G7 | [G7SensorKit PR 143](https://github.com/LoopKit/G7SensorKit/pull/143) | Reconnect fixes from `next-dev`: connect when the Dexcom app connects; wait 30 seconds to reconnect only after a link that delivered a reading (the 30-second wait was replaced in v3.14.15) |
    | Dexcom G7 | [G7SensorKit PR 146](https://github.com/LoopKit/G7SensorKit/pull/146) | Stop identify links from making iOS pair with a new sensor: before *Loop* identifies the sensor, turn on control notifications only after authentication and connect to an unidentified sensor at most once every 5 minutes |
    | Dexcom G5/G6 | [CGMBLEKit PR 229](https://github.com/LoopKit/CGMBLEKit/pull/229) | "Temporary sensor issue" for calibration state 18 |
    | Libre 2 EU | [LibreTransmitter PR 68](https://github.com/LoopKit/LibreTransmitter/pull/68) | Pairing for sensors with 303 serial numbers |
    | Eversense 365 | [EversenseKit PR 72](https://github.com/bastiaanv/EversenseKit/pull/72) | Report the actual alarm instead of weekly calibration |
    | Omnipod | [OmnipodKit PR 231](https://github.com/loopandlearn/OmnipodKit/pull/231) | Pod setup recovery after lost communication: skip the prime once it is done; the Pod took a resent prime as the 2.6 U insertion bolus, and a second resend faulted the Pod (049) |
    | Omnipod 5 | [OmnipodKit PR 229](https://github.com/loopandlearn/OmnipodKit/pull/229) | Reset fault decoding: show an invalid `$07ff` bolus not delivered value as 0 U instead of 51.15 U (bolus accounting was already correct); correct code comments on fault-time values |
    | Omnipod | [OmnipodKit PR 227](https://github.com/loopandlearn/OmnipodKit/pull/227) | Tests only |
    | Medtrum | [MedtrumKit PR 221](https://github.com/jbr7rr/MedtrumKit/pull/221) | Keep a delivered bolus when *Loop* sends a second bolus |
    | Medtrum | [MedtrumKit PR 206](https://github.com/jbr7rr/MedtrumKit/pull/206) | Connect rework |
    | Medtrum | [MedtrumKit PR 220](https://github.com/jbr7rr/MedtrumKit/pull/220) | Suspended status |
    | Medtrum | [MedtrumKit PR 222](https://github.com/jbr7rr/MedtrumKit/pull/222) | Round temp basal and bolus down to 0.05 U steps |
    | Medtrum | [MedtrumKit PR 223](https://github.com/jbr7rr/MedtrumKit/pull/223) | Base serial number QR scan |
    | Medtronic | [MinimedKit PR 42](https://github.com/LoopKit/MinimedKit/pull/42) | Read the RileyLink battery level on every pump data refresh without MySentry |
    | Time check | [TrueTime PR 5](https://github.com/LoopKit/TrueTime.swift/pull/5) | NTP round-trip timeout: discard and retry a slow reply |
    | Time check | [TrueTime PR 6](https://github.com/LoopKit/TrueTime.swift/pull/6) | Fix a background crash with no crash report |
    | Time check | [TrueTime PR 4](https://github.com/LoopKit/TrueTime.swift/pull/4) | iOS 15.0 deployment target |
    | Translations | [LoopSupport PR 51](https://github.com/LoopKit/LoopSupport/pull/51) | Updated translations |
    | Translations | [OmnipodKit PR 233](https://github.com/loopandlearn/OmnipodKit/pull/233) | Updated translations |
    | Translations | [MedtrumKit PR 228](https://github.com/jbr7rr/MedtrumKit/pull/228) | Updated translations |

- - -

## Loop v3.14.13

[*Loop* v3.14.13](https://github.com/LoopKit/LoopWorkspace/releases/tag/v3.14.13) was released on 13 November 2026.

This is a hotfix release. It is identical to v3.14.12 except for the version number and the Dexcom G7 change below.

#### v3.14.13 Highlights

**Dexcom G7 Users**

* Reverted the v3.14.12 change that reconnects to the G7 with a start delay
    * With the Dexcom app also running, v3.14.12 missed G7 readings in *Loop*; one user saw 6 to 8 readings an hour instead of 12
    * G7 reconnects now behave as they did in v3.14.11
    * Improved G7 reconnects were added back in v3.14.14; see [v3.14.14 Highlights](#v31414-highlights)
    * The reconnect timing went back to the v3.14.13 behavior in v3.14.15; see [v3.14.15 Highlights](#v31415-highlights)
* If you use a G7 and updated to v3.14.12, please update to v3.14.13

**All Other Users**

* There is no functional change from v3.14.12; update when convenient

#### v3.14.13 PRs Included

??? abstract "PR included in v3.14.13 (click to open)"

    [LoopWorkspace PR 588](https://github.com/LoopKit/LoopWorkspace/pull/588) added the changes in v3.14.13 to `main`. The table below lists the PRs it includes. Most users do not need this level of detail.

    | Area | PR | Change |
    |:--|:--|:--|
    | Dexcom G7 | [G7SensorKit PR 120](https://github.com/LoopKit/G7SensorKit/pull/120) | Revert the reconnect with a start delay ([G7SensorKit PR 109](https://github.com/LoopKit/G7SensorKit/pull/109)) |

- - -

## Loop v3.14.12

[*Loop* v3.14.12](https://github.com/LoopKit/LoopWorkspace/releases/tag/v3.14.12) was released on 11 November 2026.

#### v3.14.12 Highlights

**Loop Features**

* The status screen layout is adjusted for the inner display of the iPhone Duo: the HUD and status row no longer disappear after fold/unfold
* The glucose rate display updates right away when you change glucose units
* Settings saved by a `next-dev` build that uses presets are read correctly, so testers returning from `next-dev` to `main` keep their settings

**Omnipod Users**

* Fixed a crash that could happen when an old Pod connection finished after a new one had taken over
* When a Pod faults partway through a bolus, only the insulin that was delivered counts toward insulin on board
* Improved logging for Pod connections to help troubleshoot

**Dexcom G7 Users**

* Fixed gaps of several hours in glucose readings while *Loop* was in the background, which became visible after the Pod Keep Alive change in v3.14.9
    * **This change was reverted in v3.14.13** because it caused missed G7 readings for some users who also run the Dexcom app; see [v3.14.13 Highlights](#v31413-highlights)

**Eversense Users**

* Glucose is read right after connecting, which improves the chance of getting a reading each time
* Each new sensor is started correctly, not just the first sensor after Transmitter setup

**Medtrum Users**

* Reconnects after a Bluetooth reset
* Unsaved patch settings are kept during sync
* Improved base reset detection and delivery state during patch change
* Updated instruction screens with "how to" buttons

**Translations**

* Bring in new translations from lokalise, including updated Czech strings

**Browser Build**

* *GitHub* Actions now build with Xcode 27.1, so the app runs full screen on the iPhone Duo inner display
* The weekly schedule moved back to the build_loop.yml file, shown as `4. Build Loop`
    * *GitHub* also disabled the interim build_loop_auto.yml action, so expect that you will still need to [build manually](../browser/automatic.md#manual-action-for-automatic-build){: target="_blank" }
    * The interim action is renamed `zzz Phasing Out` and no longer runs on a schedule; it is kept only so you can move customization lines
    * **Only if you added customizations to build_loop_auto.yml**: copy those lines into build_loop.yml; no one else needs to take action
* A scheduled run that has nothing to build ends as cancelled, not successful, so a green check always means a new build was made
* Create Certificates now fails with a clear error when Fastlane Match cannot use the Distribution certificate in Match-Secrets and no automatic renewal will run; the error points to [Delete `Match-Secrets`](../browser/bb-errors.md#delete-match-secrets){: target="_blank" }
* Fastlane update checks are skipped in all workflows to remove a confusing message from the logs


#### v3.14.12 PRs Included

??? abstract "PR included in v3.14.12 (click to open)"

    [LoopWorkspace PR 584](https://github.com/LoopKit/LoopWorkspace/pull/584) merged `dev` into `main` for v3.14.12. The table below lists the PRs it includes. Most users do not need this level of detail.

    | Area | PR | Change |
    |:--|:--|:--|
    | Loop | [Loop PR 2627](https://github.com/LoopKit/Loop/pull/2627) | Status screen layout for the iPhone Duo inner display: HUD and status row no longer disappear after fold/unfold |
    | Loop | [LoopKit PR 690](https://github.com/LoopKit/LoopKit/pull/690) | Refresh glucose rate formatting when display units change |
    | Loop | [LoopKit PR 670](https://github.com/LoopKit/LoopKit/pull/670) | Read settings saved by `next-dev` builds with presets |
    | Omnipod | [OmnipodKit PR 214](https://github.com/loopandlearn/OmnipodKit/pull/214) | Fix a crash when a stale Pod connection finished after another had taken over |
    | Omnipod | [OmnipodKit PR 209](https://github.com/loopandlearn/OmnipodKit/pull/209) | Log each connect's setup and every failed exchange and disconnect |
    | Omnipod | [OmnipodKit PR 211](https://github.com/loopandlearn/OmnipodKit/pull/211) | Record a bolus cut short by a Pod fault, so insulin on board counts only the insulin delivered |
    | Dexcom G7 | [G7SensorKit PR 109](https://github.com/LoopKit/G7SensorKit/pull/109) | Reconnect with a start delay (reverted in v3.14.13) |
    | Eversense | [EversenseKit PR 71](https://github.com/bastiaanv/EversenseKit/pull/71) | Read glucose right after connecting, before the full sync |
    | Eversense | [EversenseKit PR 66](https://github.com/bastiaanv/EversenseKit/pull/66) | Send sensorStart for each new sensor |
    | Medtrum | [MedtrumKit PR 215](https://github.com/jbr7rr/MedtrumKit/pull/215) | Reconnect after a Bluetooth reset |
    | Medtrum | [MedtrumKit PR 214](https://github.com/jbr7rr/MedtrumKit/pull/214) | Keep unsaved patch settings on sync |
    | Medtrum | [MedtrumKit PR 207](https://github.com/jbr7rr/MedtrumKit/pull/207) | Base reset detection |
    | Medtrum | [MedtrumKit PR 211](https://github.com/jbr7rr/MedtrumKit/pull/211) | Patch change delivery state |
    | Medtrum | [MedtrumKit PR 208](https://github.com/jbr7rr/MedtrumKit/pull/208) | Updated instruction screens with "how to" buttons |
    | Submodules | [LoopWorkspace PR 580](https://github.com/LoopKit/LoopWorkspace/pull/580) | Bring the submodule PRs above into LoopWorkspace |
    | Translations | [LoopWorkspace PR 582](https://github.com/LoopKit/LoopWorkspace/pull/582) | Translations from lokalise, including updated Czech strings |
    | Browser Build | [LoopWorkspace PR 567](https://github.com/LoopKit/LoopWorkspace/pull/567) | Build with Xcode 27.1 in *GitHub* Actions |
    | Browser Build | [LoopWorkspace PR 581](https://github.com/LoopKit/LoopWorkspace/pull/581) | Weekly schedule back in `4. Build Loop`; phase out `4. Build Loop Auto`; skip the fastlane update check |
    | Browser Build | [LoopWorkspace PR 573](https://github.com/LoopKit/LoopWorkspace/pull/573) | Create Certificates fails with a clear message when Match rejects the stored certificate |
    | Version | [LoopWorkspace PR 578](https://github.com/LoopKit/LoopWorkspace/pull/578) | Bump version to 3.14.12 |

- - -

## Loop v3.14.11

[*Loop* v3.14.11](https://github.com/LoopKit/LoopWorkspace/releases/tag/v3.14.11) was released on 24 October 2026.

#### v3.14.11 Highlights

**Loop Features**

The Settings Support section was revised with a new [Report a Problem](../setup/settings.md#report-a-problem){: target="_blank"} row that takes you to a unified screen. This includes a new feature to report your problem directly to the developers, in addition to providing access to the Diagnostic (Loop) Report, link to Open a GitHub Issue or Export Critical Event Log.

**Omnipod Users**

* Fixed a bug where iPhone 16/17e with Atlas Pods were kept connected in the backgroud, this fix reduces frequency for 203 for that combination
* Fixed a bug where an acknowledgement for an alert got lost, this fix means your Pod won't keep beeping from an alert
* Fixed a bug where it took a long time to offer to Discard a Pod the phone cannot reach, now it is 20 sec for most and less than a minute for iPhone 16/17e with Atlas Pods
* Pod Keep Alive was simplified and language updated

**Eversense**

* New Eversense users were not able to connect until an update was added to the Transmitter pairing process

**Translations**

* Bring in new translations from lokalise

**Support Features**

* Update automated testing features for Xcode 27


- - -

## Loop v3.14.9

[*Loop* v3.14.9](https://github.com/LoopKit/LoopWorkspace/releases/tag/v3.14.9) was released on 05 October 2026.

#### v3.14.9 Highlights

**Loop Features**

There are two major bug fixes of note:

* Families with more than one user of Omnipod DASH pods can now pair pods without a spurious too many pods found error
* For users of Eversense and Omnipod Pods (DASH and Omnipod 5):
    * Turns out Eversense wakes up the app with Bluetooth every minute
    * This revealed some issues with the way OmnipodKit was working that have now been fixed
    * There were also a couple of issues found and fixed in EversenseKit where it would stop working, and therefore looping would stop
    
There were improvements in the following pump and CGM managers:

* EversenseKit
    * fixed a bug that caused glucose reporting to halt
    * fixed a bug that did not restore CGM following an app restart
    * fixed configuration to restore known transmitter
    * fixed the test target
    * fixed vibration toggles for Transmitter
* MedtrumKit
    * added report for state of patch if not ready to prime
    * fixed crash, detect when delivery halts
    * check patch status
    * added machine translations for new strings
* OmnipodKit
    * improved timing on *eager-connect*
    * fixed the When Open to not operate while app is in the background even if the CGM wakes up the app
    * fixed the End Time for Silence Pod
    * added to the analytics reported for beginning and end of pod

There were some fixes and improvements in Loop and LoopKit

* Fixed a few instances that could cause as crash
* Added support to enable Pump and CGM Managers to upload specific strings to Analytics so each can customized what is tracked
    * OmnipodKit is the only submodule that currently uses this feature

**Translations**

Bring in new translations from lokalise

**Support Features**

Updated support files

* updated a variety of files to work with Xcode 27
* updated to fastlane version 2.240.1
* updated action files to prevent unnecessary warning messages
* updated scripts used by developers
    * ensures proper submodule selection
    * assists in bringing translations from and uploading new strings to lokalise

**Details**

Additional details for the update from v3.14.8 to v3.14.9 can be seen in [PR 504](https://github.com/LoopKit/LoopWorkspace/pull/504)

- - -

## Loop v3.14.8

[*Loop* v3.14.8](https://github.com/LoopKit/LoopWorkspace/releases/tag/v3.14.8) was released on 19 September 2026.

#### v3.14.8 Highlights

**Loop Features**

* Fix for the toolbar to show all 5 icons in portrait mode
* Omnipod Users:
    * improved connection speed using *eager-connect* method for all Omnipod BLE pods
        * this provides a significant improvement in connection speed for the iPhone 16/17e with Atlas DASH pod combination
    * added information in-app for those who get the new firmware [(Black-dot) Omnipod 5](../pumps/omnipod.md#silence-pod){: target="_blank" } pods that cannot be completely silenced
    * set Pod Keep Alive to When Open as the default for all BLE pods
        * users of iPhone 16/17e with Atlas DASH pod combination should not need the other Pod Keep Alive settings
* Various submodules, updated translations 

**Details**

Addition details for the update from v3.14.7 to v3.14.8 can be seen in [PR 497](https://github.com/LoopKit/LoopWorkspace/pull/497)

- - -

## Loop v3.14.7

[*Loop* v3.14.7](https://github.com/LoopKit/LoopWorkspace/releases/tag/v3.14.7) was released on 15 September 2026.

#### v3.14.7 Highlights

**Loop Features**

* Provide support for Omnipod 5 Pods
* Bring in the first connect-on-demand Omnipod Bluetooth modification
    * This version reduces the frequency of the 203 faults observed with Atlas DASH pods
    * Warning, the [Pod Keep Alive](../pumps/omnipod.md#pod-keep-alive-feature){: target="_blank" } feature was modified, read the updated documentaion at that link if you use an iPhone 16 (all models) or iPhone 17e
    * Your PKA settings are not maintained across Pod Type changes or building v3.14.7 over an older version
* Dexcom G7 
    * Trade off reduced drop-outs of G7 data for a 15-minute delay in picking up new sensor 
    * User can initiate a scan manually to avoid the 15-minute delay to automatically scan for a new sensor
    * Scan can be initiated on the G7 screen of the OS-AID app, scroll to the bottom and select "Scan for new sensor"
* Dexcom G6
    * Add support for Anubis Transmitters
* Various fixes and additional support features for EversenseKit and MedtrumKit
    * Medtrum now supports Manual Temp Basal and logging is found in the standard Loop Report 
* Various fixes to prevent crashes for Loop and for RileyLink users


**Support**

* Modify the Browser Build method to restore [Automatic Build](../browser/automatic.md#automatic-build){: target="_blank" }
* Modify the Browser Build method to differentiate between a skipped build and a successful build
    * Only the successful build shows the green check mark [Skipped Build](../browser/automatic.md#skipped-build){: target="_blank" }
* Update fastlane to 2.237.0
* Update the code to be compatible with Xcode 27
    * Minimum deployment target is now iOS 17.6
    * Users are encouraged to update to the latest iOS 26 version before iOS 27 is released 

#### Details from v3.14.2 to v3.14.7

The detailed list of updates from v3.14.2 to v3.14.7 are found in the table of PRs below. Most users do not need this level of detail.

??? abstract "PRs from v3.14.2 to v3.14.7 (click to open)"

    | Interim Version | PR |
    |:--|:--|
    | dev 3.14.3 | [PR 459](https://github.com/LoopKit/LoopWorkspace/pull/459)|
    | dev 3.14.4 | [PR 469](https://github.com/LoopKit/LoopWorkspace/pull/469)|
    | dev 3.14.5 | [PR 488](https://github.com/LoopKit/LoopWorkspace/pull/488)|
    | dev 3.14.6 | [PR 493](https://github.com/LoopKit/LoopWorkspace/pull/493)|
    | dev 3.14.7 | [PR 496](https://github.com/LoopKit/LoopWorkspace/pull/496)|

- - -

## Loop v3.14.2

[*Loop* v3.14.2](https://github.com/LoopKit/LoopWorkspace/releases/tag/v3.14.2) was released on 6 June 2026.

#### v3.14.2 Highlights

**Loop Features**

* Added support for Eversense E3 and 365 CGM
* Added support for Medtrum Nano Patch pumps
* Replaced the old Pod pump managers with the new the universal OmnipodKit controller for Pods
    * :warning: Pod users - your active Pod will be automatically transitioned to use OmnipodKit
    * once you build v3.14.2, you can only downgrade by discarding your Pod

**Support**

* The support files for browser build were updated to fastlane 2.235.0
* The Browser Build file was updated to use Xcode 26.4

!!! important "Omnipod Users cannot return to v3.14.0 after building v3.14.2 without replacing their Pod"
    The new unified Omnipod Pump Manager, OmnipodKit, is the only Omnipod pump manager available in v3.14.2.

    If you are running a Pod, you can install v3.14.2 over v3.14.0 or earlier and the Pod control will automatically transition to the OmnipodKit Pump Manager.

    If you are running a Pod with v3.14.2, but reinstall 3.14.0 or earlier over it, there will not be an OmnipodKit Pump Manager available so you lose contact with your Pod.
    
    * If this happens to you: **install v3.14.2 on your phone and control will be restored**.


- - -

## Loop v3.14.0

[*Loop* v3.14.0](https://github.com/LoopKit/LoopWorkspace/releases/tag/v3.14.0) was released on 14 May 2026.

#### v3.14.0 Highlights

**Loop Features**

* The Pod Keep Alive feature for folks using Omnipod with iPhone 16 (all models) or iPhone 17e is now part of the released code
* Live Activity Plots on the phone were improved
* Live Activity on the watch now opens the Loop app on the watch
* Bugfix: the G6 sensor start used to report a time in the future which messed up SAGE reporting on Nightscout - that is now fixed

**Support**

* The support files for browser build were updated to fastlane 2.234.0
* Additional translations were imported from lokalise
* Two languages with no translations (Chechen and Hindi) were removed, while Korean was added
* A CONTRIBUTING.md file was added to assist volunteers who want to contribute to the community

- - -

## Loop v3.12.x

### Loop v3.12.1

[*Loop* v3.12.1](https://github.com/LoopKit/LoopWorkspace/releases/tag/v3.12.1) was released on 03 April 2026.

#### v3.12.1 Highlights

**Loop Features**

No change to any Loop Features.

**Browser Build Support**

This release fixes those nagging warning messages:

* The Build action uses Xcode 26 (takes care of the SDK 18 warning)
* The GitHub actions were updated to use Node.js 24
* The value for `ENABLE_NUKE_CERTS` is now case insensitive; it now works if you entered `True` instead of `true`

**Translations**

Additional translations were imported from lokalise.

- - -

### Loop v3.12.0

[*Loop* v3.12.0](https://github.com/LoopKit/LoopWorkspace/releases/tag/v3.12.0) was released on 24 February 2026.

#### Customization Update for v3.12.0

!!! tip ""
    This customization is no longer compatible.

    * `remote_window`

    **Browser Builders:** If you used this customization, remove it from your build_loop_auto.yml file. Otherwise, your **build will fail**.

    Instead of using a 15-minute window with *LoopCaregiver* and *Loop*, it is suggested you try *LoopFollow* remote commands which provide direct APNS message from *LoopFollow* to *Loop* with real-time returned APNS response. This still depends on APNS availability, but should be more direct and reliable than *LoopCaregiver*.

    * [*LoopFollow* Remote Control](https://loopfollowdocs.org/remote/remote-control-loop/)

#### v3.12.0 Highlights

**Loop Features**

* Improves Live Activity display
    * handles larger fonts, limits truncation, modifies some displays
    * fixes colored glucose plot bug [Issue 2392](https://github.com/LoopKit/Loop/issues/2392)
* Supports real-time APNS response for remote control commands
    * This, in combination with *LoopFollow* version 4.5.1 or newer, provides real-time response to report the success of a remote command (or explict error message) returned to the originating *LoopFollow* phone
    * Please see [*LoopFollowDocs*: *Loop* Remote Control](https://loopfollowdocs.org/remote/remote-control-loop/) documentation
    * Support for real-time response in *Loop* added with [NightscoutService PR 19](https://github.com/LoopKit/NightscoutService/pull/19)

**Miscellaneous Features**

* Brings in pretty print for pump event details: [Loop PR 2403](https://github.com/LoopKit/Loop/pull/2403) and [LoopKit PR 586](https://github.com/LoopKit/LoopKit/pull/586)
    * makes the details much easier to interpret, see [Event History and Details](../troubleshooting/pump-event-details.md#event-history-and-details){: target="_blank" }
    * adds a localized date to the pump event display
* Updates support files for Browser Build
* Updates translations
* Adds to the Loop Report Build Details section the list of all submodules used for that build including their branch name and SHA
    * This supports developers and testers working with development and feature branches

- - -

## Loop v3.10.0

[*Loop* v3.10.0](https://github.com/LoopKit/LoopWorkspace/releases/tag/v3.10.0) was released on 10 January 2026.

#### Customization Update for v3.10.0

!!! tip ""
    These customizations are now included in the released code.

    * `live_activity`
    * `dexcom_upload_readings`

    **Browser Builders:** If you used these, remove them from your build_loop_auto.yml file. Otherwise, your **build will fail**.


#### v3.10.0 Highlights

**Loop Features**

* Add [Live Activity](../setup/features.md#live-activity){: target="_blank" } Feature
    * Loop [PR 2191](https://github.com/LoopKit/Loop/pull/2191)
* Reduce the size of *Loop* Documents & Data storage on the phone
    * LibreTransmitter [PR 33](https://github.com/LoopKit/LibreTransmitter/pull/33); log only once per 5 minute instead of every minute
    * LoopKit [PR 581](https://github.com/LoopKit/LoopKit/pull/581); purge logs of data older than 7 days

**CGM Features**

* Support added for 15-day G7 Sensors [PR 48](https://github.com/LoopKit/G7SensorKit/pull/48)
* Modify default for G6 / ONE and G7 / ONE+ to upload glucose
    * CGMBLEKit [PR 206](https://github.com/LoopKit/CGMBLEKit/pull/206), G7SensorKit [PR 50](https://github.com/LoopKit/G7SensorKit/pull/50)

**Pump Features**

* OmniBLE (DASH pod) and OmniKit (Eros pod) repositories improvements
    * OmniBLE [PR 154](https://github.com/LoopKit/OmniBLE/pull/154), [PR 157](https://github.com/LoopKit/OmniBLE/pull/157), [PR 158](https://github.com/LoopKit/OmniBLE/pull/158)
    * OmniKit [PR 61](https://github.com/LoopKit/OmniKit/pull/61), [PR 63](https://github.com/LoopKit/OmniKit/pull/63), [PR 64](https://github.com/LoopKit/OmniKit/pull/64)
    * OmniBLE test suite: [PR 160 ](https://github.com/LoopKit/OmniBLE/pull/160)
* MinimedKit [PR 25](https://github.com/LoopKit/MinimedKit/pull/25): Add CAGE and IAGE to pump settings view

**Miscellaneous Features**

* Improve messages for Browser Build and update to fastlane 2.230.0
* [Translations](../faqs/app-translation.md#code-translation){: target="_blank" } added from community volunteers

#### Mac-Xcode Builders

One change moving to v3.10.0 from 3.8.2 (or newer) is the Build Order selected in Xcode changed from the deprecated `Manual Order` to the preferred `Dependency Order`.

* If you start with a fresh download - this will not affect you
* If you update an existing clone on your computer with the `git pull --recurse` command, you will need to perform a `Product: Clean Build Folder` in Xcode, close the workspace in Xcode and reopen it
    * If there are still build errors, then quit out of Xcode, issue the following command and try again
    * `rm -rf ~/Library/Developer/Xcode/DerivedData`

- - -

## Loop v3.8.x

!!! important "[iOS 15 is no longer supported](../intro/phone.md#not-supported){: target="_blank" }"
    * It is a known issue that some screens show up as a different language for iOS 15 devices with v3.8.x.
    * It is expected *Loop* will soon require a minimum of iOS 17

    See [Compatible Device](../intro/phone.md#compatible-device){: target="_blank" }.

### Loop v3.8.2

[*Loop* v3.8.2](https://github.com/LoopKit/LoopWorkspace/releases/tag/v3.8.2) was released on 31 October 2025.

**Warning - Dana users - this version does not support Dana but 2 alternate branches are available. Choose one of those to build to continue using your pump. Please read the note below:**

* [Why was DanaKit Support Changed?](#why-was-danakit-support-changed)

!!! warning "Browser Build Disabled?"
    We do not know why, but GitHub is disabling the Build Loop Action for many user's LoopWorkspace fork.

    * We think it is associated with running too many builds at a busy time that requested too many runners (virtual computers)
    * The redesigned build action for v3.8.2 should alleviate this
    * We also plan to reach out to GitHub after people have transitioned to the v3.8.2 build schedule

> Please follow these steps to build manually:

> * [What Manual Action is Required?](../browser/automatic.md#what-manual-action-is-required){: target="_blank" }

#### Updates in v3.8.2

This version updates a few iOS 26 interface issues, moves support for Dana pumps to a different branch, and streamlines and enhances the Browser Build process.

* Restore expected behavior for phones running iOS 26
    * see [Loop PR 2371](https://github.com/LoopKit/Loop/pull/2371) / [LoopKit PR 573](https://github.com/LoopKit/LoopKit/pull/573)
* Modify the build schedule to run on Sundays and build on the second Sunday of each month
    * see [Updated Build Features](../browser/automatic.md#updated-build-features){: target="_blank" } details

* [Remove DanaKit](#why-was-danakit-support-changed) support from `main` and `dev` branches of the *Loop* app
* Update some translations

#### Why was DanaKit Support Changed

> **A pump manager that works for Trio must be separately tested for Loop**

* Several issues were reported regarding bolus accounting and IOB reporting for *Loop* v3.8.1
* For this reason, Dana support is only found in a feature branch

### Loop v3.8.1

[*Loop* v3.8.1](https://github.com/LoopKit/LoopWorkspace/releases/tag/v3.8.1) was released on 23 September 2025.

This was released as a hotfix:

* the designed behavior of tapping on the bolus line should automatically replace the recommended value with zero
* this stopped working after changes were made to this interface to accommodate iOS 26

When putting together the hotfix, the following additional updates were included:

* Bring in updates from DanaKit
* Restore expected behavior for G6 of going to CGM Manager screen, instead of the Dexcom app, when tapping on glucose in the HUD
* Update Gemfile and Gemfile.lock to fix a security warning
* Add audio capability to Loop to support DanaKit optional behavior and possible OmniBLE InPlay/iPhone 16 work-around later
    * Dana users no longer need to modify the code to use [Background Sound](../troubleshooting/dana-faq.md#background-sound){: target="_blank" } if their CGM does not have a heartbeat
* Update some translations

> When main was updated to v3.8.1 for a hotfix, the same hotfix was applied to the `dev` branch, which is at v3.9.1.

### Loop v3.8.0

[*Loop* v3.8.0](https://github.com/LoopKit/LoopWorkspace/releases/tag/v3.8.0) was released on 14 September 2025.

> When v3.8.0 was released, the `dev` branch version was similarly updated to v3.9.0

#### v3.8.0 Highlights

* Add support for Dana-i and DanaRS-v3 pump models
* Update translations and convert to String Catalogs
* Update to support iOS 26

#### Limitations for *iOS* 15

Note that iOS 15 devices do not support:

* *Loop Widgets*, however, *Loop Widgets* continue to work with iOS 16 devices and iOS 18 and newer devices now support tinted widgets.
* The Mixpanel Service is not available

- - -

## Loop v3.6.x

### Loop v3.6.4

[*Loop* v3.6.4](https://github.com/LoopKit/LoopWorkspace/releases/tag/v3.6.4) was released on 31 July 2025.

This release:

* provides support for newer European Libre 2 plus sensors (mid 2025 Libre 2 plus EU sensors)
* adds localization to the LibreTransmitter module
* adjusts build dependencies for G7SensorKit (no functional change)
* shifts the automatic build time from hh:00 to hh:33
    * automatic builds have been running into errors recently
    * this time shift avoids a time when GitHub resources are impacted

> The updates applied to `main` for v3.6.4 were also applied to `dev` in v3.7.4.

### Loop v3.6.3

[*Loop* v3.6.3](https://github.com/LoopKit/LoopWorkspace/releases/tag/v3.6.3) was released on 10 July 2025.

This release fixes [Loop Issue 2322: Negative interrupted bolus](https://github.com/LoopKit/Loop/issues/2322).

* The bug was that the amount reported after an interrupted bolus could be incorrect
    * This bug was reported when a user **heard a pod fault** and tried to **manually interrupt the bolus**
    * This release ensures the amount not delivered is only subtracted once for all cases

> The updates applied to `main` for v3.6.3 were also applied to `dev` in v3.7.3.

### Loop v3.6.2

[*Loop* v3.6.2](https://github.com/LoopKit/LoopWorkspace/releases/tag/v3.6.2) was released on 25 June 2025.

There are no changes to the *Loop* app - this is a Browser Build fix only.

This release is the second fix for Browser Build features that stopped working when Apple made changes to their infrastructure beginning in May 2025. Those with valid Identifiers and build credentials probably did not notice that there was a problem.

**Fixed**

* The ability to run the `Add Identifiers` action is fixed with this version

**Not Fixed**

This only affects new builders and the instructions are updated to accomodate this restriction.

* We can no longer automatically enable the capability for Time Sensitive Notifications for Loop. This capability must be added manually as directed in this section: [Add Time Sensitive Notifications](../browser/prepare-app.md#add-time-sensitive-notifications){: target="_blank" }

> The updates applied to `main` for v3.6.2 were also applied to `dev` in v3.7.2.

### Loop v3.6.1

[*Loop* v3.6.1](https://github.com/LoopKit/LoopWorkspace/releases/tag/v3.6.1) was released on 13 June 2025.

There are no changes to the *Loop* app - this is a Browser Build fix only.

This release partially restored some Browser Build features that stopped working when Apple made changes to their infrastructure beginning in May 2025. Those with valid Identifiers and build credentials probably did not notice that there was a problem.

**Fixed**

* The ability to generate new build credentials after certificates expired or were deleted is fixed with this version

**Not Fixed**

* The ability to run the `Add Identifiers` action is still "broken" with this version
* Identifiers can be added manually

> The updates applied to `main` for v3.6.1 were also applied to `dev` in v3.7.1.

### Loop v3.6.0

[*Loop* v3.6.0](https://github.com/LoopKit/LoopWorkspace/releases/tag/v3.6.0) was released on 23 April 2025.

> When v3.6.0 was released, the `dev` branch version was similarly updated to v3.7.0

#### v3.6.0 Highlights

* Add Automatic Certificate Generation and Renewal
* Implement updates to minimize Dexcom G7 outages that were reported over the last few months, possibly related to iOS 18 changes
* Modify the bolus after meals button to say `Save Carbs & Deliver`
* Update Omnipod Eros and DASH repositories: some bug fixes, some improved responses
* Fix a few bugs
    * Fixed: Stale value of the total bolus in the Bolus Progress Display in HUD - UI Bug only
    * Fixed: Glucose change graph 'predicted' effects are inconsistent at different times or between orientations
    * Fixed: Dexcom G7 calibration flags were not decoded correctly
    * Fixed: Dexcom G7 rare but significant date offset for glucose data
        * If the backfillFinished message was not detected and a stale backFill message was applied to a new sensor, the date for that glucose reading would be in error
    * Fixed: The Algorithm Experiments screen could show stale selections - UI Bug only
    * Not Fixed: The Basal Rate section of the Therapy Settings screen does not update until you exit the screen and then return (this will be addressed in a future update) - UI Bug only, and only seen on some phone hardware (like SE phones) with iOS 18

#### v3.6.0 Details

##### Add Automatic Certificate Generation and Renewal

Automatic certificate generation and renewal requires a `Variable` be added to your organization or your repository. Please see these instructions: [Add Variable](../browser/prepare-fork.md#add-variable){: target="_blank" }

##### Maintenance Updates

These maintenance changes do not affect the functioning of the *Loop* app but do enable continued build with current iOS, Xcode and macOS versions, as well as continued operation of the GitHub Actions (Browser Build) capability.

* LoopWorkspace PR 234: Modify GitHub action files to enable automatic renewal of certificates when they expire or are revoked
* LoopWorkspace PR 241, Loop PR 2303: Modify the way the Loop app is versioned - it is now updated in the LoopWorkspace repository instead of the Loop repository - this simplifies version releases
    * This feature enables the development, or `dev` branch, to have an updated version number with each modification
    * This enables any hotfix applied to `main` to be similarly applied to the `dev` branch
* LoopWorkspace PR 243: Update GitHub action files to use fastlane 2.227.1 and Xcode 16.3
* LoopWorkspace PR 248: Enable GitHub build to continue working after the keepalive-workflow repository was disabled by *GitHub*

##### Feature Updates

These are changes in response to feature requests (`Loop Issues`) that were implemented in the noted submodule. The LoopWorkspace respository was subsequently updated to include the feature.

??? abstract "Feature updates in v3.6.x (click to open)"

    | Loop Issue | Submodule Updated | PR in Submodule | Request | Modification |
    |:--|:--|:--|:--|:--|
    | [2168](https://github.com/LoopKit/Loop/issues/2168) | Loop | [2300](https://github.com/LoopKit/Loop/pull/2300) | Request for message change helpful for little loopers with multiple caregivers; avoid double carbohydrate entry | Change button label to `Save Carbs & Deliver` |

##### Bug Fixes

These are fixes in response to specific bug reports (`Loop Issues`) that were implemented in the noted submodule. The LoopWorkspace respository was subsequently updated to include the bug fix.

??? abstract "Bug fixes in v3.6.x (click to open)"

    | Loop Issue | Submodule Updated | PR in Submodule | Description of bug that is fixed |
    |:--|:--|:--|:--|
    | [2159](https://github.com/LoopKit/Loop/issues/2159) | Loop | [2163](https://github.com/LoopKit/Loop/pull/2163) | Glucose change graph 'predicted' effects are inconsistent at different times or between orientations |
    | [2196](https://github.com/LoopKit/Loop/issues/2196) | Loop | [2295](https://github.com/LoopKit/Loop/pull/2295) | Bolus progress can display a stale total delivery value (UI bug only) |
    | [2265](https://github.com/LoopKit/Loop/issues/2265) | G7SensorKit | [34](https://github.com/LoopKit/G7SensorKit/pull/34) | No G7 CGM Updates - Loop Failure |
    | [2291](https://github.com/LoopKit/Loop/issues/2291) | G7SensorKit | [35](https://github.com/LoopKit/G7SensorKit/pull/35) | Backfill from G7 Created Bad Data |
    | N/A | Loop | [2297](https://github.com/LoopKit/Loop/pull/2297) | Fix display glitch for Algorithm Experiment selections |

##### OmniBLE and OmniKit Updates

Updates were made to the Omnipod pump submodules: OmniBLE and OmniKit. Unless otherwise noted, the following functional updates were made to both submodules with the PR numbers included in parentheses:

* Miscellaneous Omnipod code improvements & cleanup (PR 135, 44)
* Unacknowledged command handling fixes and PodCommsSession improvements (PR 136, 45)
* DASH (OmniBLE only): Don't fail on ack comms error if validated response has been received (PR 137)
* Eros (OmniKit only): return clock icon when isClockOffset is true (PR 46)
* DASH (OmniBLE only): Use alternate type 7 getStatus call for standalone getStatus sessions (matches the Insulet PDM) (PR 138)
* Improved unacknowledged command recovery (PR 139, 47)
* Logic fix for 049 pod fault with concurrent temp basal commands; fixed Trio Issue (PR 140, 48)
* Logic fix for pump manager returns bogus podSuspended; fixed Trio Issue (PR 141, 49)

- - -

## Loop v3.4.x

### Loop v3.4.4

*Loop* v3.4.4 restored the TestFlight expiration date for Browser Build - it was released twice with the same build number. Just make sure your build (for both Browser Build and Mac Build) are later than 12 October 2024.

* The first release on 9 October 2024 inadvertently removed all the improvements from v3.4.3, but did fix the TestFlight expiration date
* The second release on 12 October 2024 restored the improvements from v3.4.3

* [Link to release notes for Loop v3.4.4](https://github.com/LoopKit/Loop/releases/tag/v3.4.4)

### Loop v3.4.3

*Loop* v3.4.3 was released on 6 October 2024.

A few days later, it was discovered that the TestFlight expiration date was no longer available for Browser Build (due to a change in v3.4.2). This was quickly remedied with the *Loop* v3.4.4 release.

This was a minor update to the *Loop* code with a few bug fixes and some capability extensions.

!!! important "Please use the `main` branch"
    Some people have become complacent about using the `dev` branch to get the latest updates. This is a good time to switch to the `main` branch.
    
    New revision will be landing in the `dev` branch soon. Don't be surprised - stick with `main` until the changes have been tested.

* [Link to release notes for Loop v3.4.3](https://github.com/LoopKit/Loop/releases/tag/v3.4.3)

These updates were incorporated in this release. The pull request for each modification is linked in parentheses.

* CGMBLEKit: Add ONE to the display name ([194](https://github.com/LoopKit/CGMBLEKit/pull/194))

* G7SensorKit: Add ONE+ to the display name ([28](https://github.com/LoopKit/G7SensorKit/pull/28))

* LibreTransmitter: 
    * support the newer libre 2 plus european sensors ([14](https://github.com/LoopKit/LibreTransmitter/pull/14))
    * fix: Prevent notification from sending if it isnt enabled ([15](https://github.com/LoopKit/LibreTransmitter/pull/15))
    * increase build speed for Xcode 16 ([16](https://github.com/LoopKit/LibreTransmitter/pull/16))

* LoopKit:
    * Prevent app crash while moving presets ([540](https://github.com/LoopKit/LoopKit/pull/540))
    * fix locale for CarbEntry decimal separator ([546](https://github.com/LoopKit/LoopKit/pull/546))
    * Improve the visibility of the options to select ([549](https://github.com/LoopKit/LoopKit/pull/549))

* Several fixes for OmniBLE (DASH), OmniKit (Eros)
    * update_pump_manager ([125](https://github.com/LoopKit/OmniBLE/pull/125), [36](https://github.com/LoopKit/OmniKit/pull/36))
    * fix/bogus_suspend_msg ([126](https://github.com/LoopKit/OmniBLE/pull/126), [37](https://github.com/LoopKit/OmniKit/pull/37))
    * podAlreadyPaired-fix ([127](https://github.com/LoopKit/OmniBLE/pull/127), [38](https://github.com/LoopKit/OmniKit/pull/38))
    * fix/deactivate-sideways-pull ([128](https://github.com/LoopKit/OmniBLE/pull/128), [39](https://github.com/LoopKit/OmniKit/pull/39))
    * increase build speed for Xcode 16 ([131](https://github.com/LoopKit/OmniBLE/pull/131), [40](https://github.com/LoopKit/OmniKit/pull/40))

The Browser Build method was updated to use `Fastlane version 2.223.1`. This change ([208](https://github.com/LoopKit/LoopWorkspace/pull/208)) fixes a build error reported by several folks across the Open Source app community. This was also added to LoopWorkspace `dev` branch ([207](https://github.com/LoopKit/LoopWorkspace/pull/207)).

### Loop v3.4.2

*Loop* v3.4.2 was released on 5 October 2024.

This was a patch that fixed errors with the expiration date for the Mac-Xcode build method for Xcode 16. No other changes were made. Unfortunately, the method used to fix expiration date for Mac Xcode 16 builders removed the expiration date for Browser Builders. The expiration date for Browser Builders was restored with v3.4.4.

* [Link to release notes for Loop v3.4.2](https://github.com/LoopKit/Loop/releases/tag/v3.4.2)

### Loop v3.4.1

*Loop* v3.4.1 was released on 19 July 2024.

This was a patch that fixed errors with the Browser Build. No other changes were made.

* [Link to release notes for Loop v3.4.1](https://github.com/LoopKit/Loop/releases/tag/v3.4.1)

### Loop v3.4.0

*Loop* v3.4.0 was released on 13 July 2024.

* [Link to release notes for Loop v3.4.0](https://github.com/LoopKit/Loop/releases/tag/v3.4.0)
* There are some one-time update steps required for those who Build with Browser:
    * [Update from v3.2.x to v3.4](../browser/bb-update.md#update-from-32x-to-34){: target="_blank" }

#### Summary of Important New Features

These features are added:

* [*Libre*](../setup/add-cgm.md#libre){: target="_blank" }  support in the *Loop* app
* [Favorite Foods](../setup/settings.md#favorite-foods){: target="_blank" } for easy entry of common meals
* [Algorithm Experiments](../setup/features.md#algorithm-experiments){: target="_blank" }:
    * [Glucose Based Partial Application](../setup/features.md#glucose-based-partial-application-gbpa){: target="_blank" } for Automatic Bolus corrections
    * [Integral Retrospective Correction](../setup/features.md#integral-retrospective-correction-irc){: target="_blank" }
* In app warning when a *TestFlight* install build is about to expire
* Omnipod and Nightscout Users: automatic update of CAGE to Nightscout when pod is changed
* Dexcom and Nightscout Users: automatic update of SAGE to Nightscout when Dexcom sensor is changed
* Medtronic and Nightscout Users: automatic update of CAGE to Nightscout when set is changed
* Omnipod Users:
    * Cannula Insertion uses a slider to minimize accidental insertion before pod is attached to the body
    * Pod Deactivate uses a slider to minimize accidental deactivation
    * Pod Set up from Pod Pairing until Cannula is inserted now disables auto-lock of screen
* Browser Builders:
    * improved error messages and automatic rebuild of app to *TestFlight*
    * automatic addition of all services except App Group to the App Service for Identifiers

#### Summary of Bug Fixes

* Widgets:
    * Updated to work with iOS 17
* Dexcom G7 Users:
    * fixed how one item was read from the G7, this bug caused a rare time discrepancy
* Omnipod Users:
    * prevent unnecessary faults (rare but it could happen)
    * improve restarts when app is interrupted during pod setup
    * better detection of communication issues
    * improve handling of alerts
* Fixes for mmol/L users
    * Missed Meal notification calculation is now correct
    * Glucose limits can now use the min or max value with no restrictions
* Nightscout as a CGM works again for older iOS versions, it no longer requires iOS 17

- - -

## Loop v3.2.x

### Loop v3.2.3

*Loop* v3.2.3 was released on September 19, 2023.

This patch release was required for those who build using the *Mac* method.

* There are no changes to app functionality
* Version 3.2.2 and earlier cannot be built using Xcode 15.

### Loop v3.2.2

*Loop* v3.2.2 was released on April 24, 2023.

This is a patch release to fix archiving with Xcode 14.3.

### Loop v3.2.1

Loop v3.2.1 was released on March 20, 2023.

This is a patch release primarily dealing with localization updates.

* G7 Plugin localization fixed: was defaulting to Spanish in some cases.
* Updated translations from translators on Lokalise.
* Many behind-the-scenes fixes for how strings are tracked in the various frameworks that Loop uses, fixing a large number of broken/missing translations.

### Loop v3.2.0

Loop v3.2.0 was released on March 17, 2023.

There are some important bug fixes and new features, so please rebuild to this version as soon as possible.

Pete's announcment:

Loop v3.2 Is released! This contains some very important bug fixes for everyone. If you are running latest dev, you do not need to update, but everyone else running older 3.x versions of Loop should consider upgrading as soon as you can.

[https://github.com/LoopKit/Loop/releases/tag/v3.2.0](https://github.com/LoopKit/Loop/releases/tag/v3.2.0)

Bug Fixes (Please update ASAP):

* Omnipod bolus tracking issue fixed: [link](https://github.com/LoopKit/Loop/issues/1941)
* Medtronic temp basal tracking issue fixed: [link](https://github.com/ps2/rileylink_ios/pull/775)
* Crashes caused by large updates from Apple Health fixed
* Automatic refresh timers for Omnipod (both Dash and Eros) have been removed, to reduce load on pods and reduce frequency of failed pods.

Updates and new Features:

* Missed Meal Notifications. If you want, Loop will detect situations where it looks like you may have consumed carbs but did not enter them into Loop, and will notify you with an easy option to enter the amount, and the time of eating already estimated for you. Find this option in the Alert Management section of Loop settings.
* Tidepool Service added. This lets you upload your diabetes data from Loop to Tidepool! It is in early stages, so there may be issues. Please report any issues you have with this integration on DIY Loop forums, like Zulip, GitHub, or the Looped group.
* Translations! Loop now has very good coverage for several languages, including German, Spanish, Italian, French, Danish, Polish, Dutch, Norwegian, Russian, Turkish, and Romanian!
    * Warning - a few items got overwritten by Spanish - if you can't figure it out, try Google translate
* A new safeguard restricts automatic dosing to keep your IOB below a limit of 2 times your max bolus. Manual dosing can still be delivered to put your IOB above this amount. [link](https://github.com/LoopKit/Loop/pull/1871)
* Add missing X-Large watch complications. [link](https://github.com/LoopKit/Loop/pull/1901)
* “Deactivate Pod” button on some screens changed to not be so alarming, as it doesn’t actually deactivate the pod, but takes you to a screen where you can, and has an option to cancel: [link](https://github.com/LoopKit/OmniBLE/pull/76)

- - -

## Loop v3.0.0

After several years of development and a lot of testing, Loop 3 is here!

Loop v3.0.0 was released on January 14, 2023.

[Link to release notes for Loop v3.0](https://github.com/LoopKit/Loop/releases/tag/v3.0.0)

!!! warning "Use Script not Zip"
    If you follow that link above, there is an `Assets` section with a zip link

    * Do not try to build from the zip link
    * For Browser Build, refer to: [GitHub Overview](../browser/bb-overview.md)
    * For Build with *Mac* refer to:
        * [Updating](../build/updating.md)
        * [Build the *Loop* App](../build/build-app.md)


!!! tip "Branch Name Change"
    The branch name associated with the latest Loop release is `main`.

    * All new Git `repositories` on *GitHub* will be named `main` instead of `master` starting October 1, 2020
    * GitHub provides tools to assist in modifying existing `repositories` to use main

#### Build Updates

* There is a [new way to build Loop](https://loopkit.github.io/loopdocs/browser/bb-overview/) that does not require a Mac!

#### Details on this Update

This is one of the bigger updates to Loop. Since the last release [`Loop v2.2.9`](releases-version2.md#loop-v229){: target="_blank" }, there have been updates for safety, new features, support for new devices, and the UI has been significantly updated. With [more contributors](https://github.com/LoopKit/Loop/graphs/contributors) than ever! This is just a high level summary; There are more details in the [LoopDocs page for Loop 3](https://loopkit.github.io/loopdocs/setup/overview/){: target="_blank" }.

#### New Hardware Support 🔥

* Omnipod Dash Support! Thanks to all who worked on this. It was a big team effort.
* Dexcom G7!  We are definitely not waiting here. :)

#### Safety 🥽

* Guardrails added for many therapy settings, preventing unrealistic values, and warning about high or low values.
* Changing the time on your phone triggers warnings to let users (and clever children) know that doing so can have dangerous consequences for insulin delivery.
* Timezone changes, while not being urgent, should be performed when convenient, as before. But the UI now signals that this should be done, helping remind you 
* Warnings when bluetooth is disabled.
* Loop v3.0 will not read carbs from other apps, unless the code is edited to allow this, preventing inadvertent dosing when entering carbs into other apps.
    * The instructions for modifying this, as well as some other Loop 3 default settings, are found in [Modify the `Build Time Flags`](build-time-flag.md#modify-the-build-time-flags){: target="_blank" }.
    
* Warnings when alert permissions are disabled.
* Carb absorption default times changed from 2 hours, 3 hours, and 4 hours to 30 minutes, 3 hours, and 5 hours. The 30 minute entry is now for fast acting carbs only, and will help prevent double lows after treating a low. Most foods should be entered with the default 3 hour duration.  The 5 hour entry will do better for meals where you do not want all of the insulin delivered up front.
* The recommendations posted to Nightscout are now more timely, and bolus amounts are adjusted to account for the automatic dosing that has just been enacted. New forecast & bolus recommendations are uploaded to Nightscout when carbs entered/edited, when therapy settings change, doses edited, etc, keeping the recommendation shown in Nightscout safer to rely on.
* If an invalid future glucose reading is detected (such as from a manual phone time change), Loop will not automatically dose, and will show a warning on the bolus screen.
* Reminder shown if you have an active override that adjusts sensitivity while entering carbs.

#### New Features 🎉

* A more friendly onboarding experience that guides users through initial configuration choices. You can now import settings that were uploaded to Nightscout to speed up your initial configuration.
* Loop Home Screen Widget (Thanks [Noah Brauner](https://github.com/SwiftlyNoah)!)
* Non-Pump Insulin (Thanks [Anna Quinlan](https://github.com/novalegra)!) This is a bigger change than might be obvious. Each dose in Loop is now tracked with an insulin type, so there can be doses of Afrezza alongside insulin doses of fast acting types from a pump, and each dose is using the appropriate insulin curve. Related to this, there is no longer support for Walsh insulin model, and no separate adult/child models for the fast acting insulin types.
* Manual temp basal for Omnipod (both DASH and Eros)
* When glucose is stale (like during a sensor warmup), you can enter glucose meter readings directly in Loop, without needing to go to Apple Health.
* Remote Carbs / Remote Bolus is possible, but still in an experimental/testing phase. Please [read the documentation](https://loopkit.github.io/loopdocs/nightscout/remote-overrides/) for more information.
* Schedule editors (Basal, Insulin Sensitivity, Carb Ratios) have been redesigned to be more helpful for new users, and more user friendly for everyone.
* There is a new option to share usage data (not health data) with Loop developers to help us keep track of how many people are using DIY Loop, and how they are using it, that will hopefully provide insight that is useful for updating Loop and designing new features. It's completely optional, and you'll be asked about it during onboarding when you first run Loop v3.0.
* The Loop pill in Nightscout now shows automatic bolus dosing enactments.

- - -

## `Loop` Version Numbering

With the release of version 3.14.0, the numbering is changing again.

### `Loop` 3 versus `Loop` 4

We are bringing in input from Tidepool that brings a whole new set of enhancements. This will eventually be released as version 4.0.0. While it is tested in the `dev` branch, it uses version 3.17.n. Before 06 December 2026, the `dev` branch was called `next-dev` and used version 3.15.n.

The existing version of Loop will continue to be updated, but it will all be in the 3.14.n series.

* *Loop* 3 updates are made to `main` as releases, and each release bumps the last number, e.g., 3.14.14, then 3.14.15
* *Loop* 4 development is in the `dev` branch
* Release versions are even and development versions are odd
* See [Version Number Plan](development.md#version-number-plan) for the reasons behind these numbers

### Older Version Numbering

With the release of `Loop 3`, there was a new pattern for identifying the releases as distinct from the development work. This pattern was revised again starting with `Loop v3.6`.

Each release uses 3 numbers: Major.Minor.Update

* `Major` is reserved for a significant change in the code, such as occurred going from `Loop v2.2.9` to `Loop v3.0.0`
* `Minor` is used when the development branch is released for general use as the `main` branch
* `Update` when associated with the `main` branch indicates a modification for a bug-fix or to support external events like an Xcode or iOS version update with no feature changes in Loop
* Starting with `v3.7.0` and newer, every change to the `dev` branch occurs through a formal pull request with associated increase in the `Update` number
    * This identifies which version of development code a user is running without having to look at the specific SHA
    * Any updated code in the `main` branch is also updated in the `dev` branch
    * As new features are added to the `dev` branch the `Update` number for `dev` will be bigger than the `Update` number for `main`

To prevent confusion between versions used for development and versions used for release (`main` `branch`), the Minor values are even for released code. The Minor value for the development `branch` (`dev`) is incremented as part of the release process and is always odd.

For example:

* `Loop v3.0.0` was the first released version of `Loop 3`
    * `Loop v3.1.0` was the development version before `Loop v3.2.0` was released
* `Loop v3.2.0` was the next minor release
    * `Loop v3.2.1, v3.2.2 and v3.2.3` were updates without major changes to the features of `Loop v3.2`
    * `Loop v3.3.0` was the development version before `Loop v3.4.0` was released
* `Loop v3.4.0` was the next minor release
    * `Loop v3.4.1`, `Loop v3.4.2`, `Loop v3.4.3` and `Loop v3.4.4` were updates without major changes to the features of `Loop v3.4`
    * `Loop v3.5.0` was the development version before `Loop v3.6.0` was released
* `Loop v3.6.0` was the next minor release
    * `Loop v3.6.1`, `Loop v3.6.2`, `Loop v3.6.3` and `Loop v3.6.4` were updates without major changes to the features of `Loop v3.6`
    * `Loop v3.7.7` was the development version before `Loop v3.8.0` was released
* `Loop v3.8.0` was the next minor release
    * `Loop v3.8.1`, `Loop v3.8.2` were hotfixes to handle iOS 26 issues without major changes to the features of `Loop v3.8` with the important exception that DanaKit support was spun off to a feature branch with v3.8.2
    * `Loop v3.9.x` is the current development version, see [Updates in dev](development.md#updates-in-dev) for functional differences, if any, between `main` and `dev`

- - -

## Remove Apps with Shared App Group

There are a number of Open Source apps which use the Loop App Group to share data.

One consequence of this is that if you delete one of those apps, there may be saved information on the phone that is **not** discarded. Normally this is not a problem, but sometimes you really want to wipe out all the stored information.

If you are in a situation where you want to completely wipe all data from your phone for any of these apps which use the Loop App Group, you might need to delete all of them:

* Active Apps: *`Loop`*, *`xDrip4iOS`*, *`Glucose-Direct`*, *`iAPS`*
* Old Apps that might be hanging around: *`FreeAPS`*, *`FreeAPS X`* and the *`G5 Transmitter Reset`* app

These apps either have their own App Group or do not use an App Group and do not need to be deleted:

* *`LoopFollow`*, *`LoopCaregiver`*, *`Trio`*
