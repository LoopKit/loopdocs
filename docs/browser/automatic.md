## Overview

The instructions provided for building with a browser include settings to automatically update and build for you.

## Automatic Build

=== "Loop 3"

    Automatic Build is Manual for Loop: skip ahead to [Manual Action for Automatic Build](#manual-action-for-automatic-build).

    ??? tips "More information (click to open/close)"
        The automatic build actions should occur every Sunday. They do for most OS-AID apps except for *Loop*.  ([We do not know why.](https://github.com/orgs/community/discussions/181236)). It appears this is starting to happen to the *Trio* app (November 2026).

        * Keep your Apple Developer account active
        * Install updates from TestFlight when ready
        * **Note:** Starting May 2025, you may need to [manually trigger builds](automatic.md#manual-action-for-automatic-build){: target="_blank" } every 60 days
        * We recommend a monthly calendar reminder to kick off the manual build so you always have a build availble in *TestFlight*

        Some people are still getting automatic builds because GitHub does not disable the `Build Loop` action. If you are one of the lucky ones, please check to make sure you continue to get automatic builds.

=== "Loop 4"

    --8<-- "includes/loop4-dev-note.md"

    In the `dev` branch, automatic builds work again. A separate action, `Weekly Build`, runs the build for you.

    * `Weekly Build` is scheduled for every Saturday at 03:17 UTC (Friday evening in the US)
        * *GitHub* often starts scheduled actions many hours late; with this time, the build still runs on the weekend, when build computers are easier to get
    * `Weekly Build` runs `4. Build Loop` inside its own run
        * The weekly runs show up under `Weekly Build` in your Actions list, not under `4. Build Loop`
    * *GitHub* may still show `4. Build Loop` as disabled; that no longer matters
        * You do not need to enable `4. Build Loop` for automatic builds
        * You can still start `4. Build Loop` by hand at any time; see [What Manual Action is Required?](#what-manual-action-is-required)

    ![the Actions list with Weekly Build, and 4. Build Loop shown as disabled](img/weekly-build-workflows.png){width="300"}
    {align="center"}

    * The schedule comes from your default branch
        * You get `Weekly Build` only if `dev` is your default branch; see [Build `dev` with Browser: Automatic Update & Build](build-dev-browser.md#automatic-update-build){: target="_blank" }

    `Weekly Build` decides whether to build, the same way `4. Build Loop` did:

    * If there are updates to your branch, your fork is updated and a new build is uploaded to *TestFlight*
    * If there are no updates, it builds only in the second week of the month (days 8 to 14, UTC): this is the monthly build
    * Otherwise, the run cancels itself and shows a grey stop sign; this is expected, not an error

    !!! tip "Check *TestFlight* Each Month"
        Check that *TestFlight* has a new build of the *Loop* app after the second Saturday of the month. If it does not, look at the `Weekly Build` runs in your Actions list.


### Skipped Build

Unless the `Build Loop` action is disabled, the automatic build process checks once a week for updates to the `main` branch. If there are no updates, it skips the build unless it is the second Sunday of the month.

* The skipped build used to show a green check mark which caused some confusion
* With v3.14.7 or newer, the indications were updated as shown in the graphic below
    * top row: a scheduled build was successful (this one was the second Sunday of a month)
    * middle row: the build was manually triggered and was successful
    * bottom row: a scheduled run determined there was no reason to build, so the run was cancelled; the cancelled icon means no build was made

![clear indication if build was skipped or successful](img/build-skip-or-success.svg ){width="300"}
{align="center"}

!!! note "*Loop* 4"
    In the `dev` branch, the weekly check runs on Saturday, and the monthly build is on the second Saturday. The weekly runs are listed as `Weekly Build (dev)`, not `Build Loop`. A run you start yourself from the `Weekly Build` action, with `manual` selected, is listed as `Weekly Build (dev) - manual` and always builds.


## Manual Action for Automatic Build

!!! note "*Loop* 4"
    In the `dev` branch, `Weekly Build` runs the automatic build, so you do not need to enable `4. Build Loop`. Skip ahead to [What Manual Action is Required?](#what-manual-action-is-required) and pick the `Loop 4` tab.

!!! warning "Browser Build for *Loop* Disabled?"
    *GitHub* may disable the `4. Build Loop` action. If it does, you need to first enable the action and then you can start it manually.

??? abstract "Stale Repositoriy Always Requires Manual Action (Click to Open Close)"
    *GitHub* automatically **disables actions** that run according to a schedule if the repository in question is **inactive**.

    What does that mean?

    * **inactive** means stable code (no new commit within the last 60 days)
    * **disables actions** means the Build Action shows up as disabled

    This is **not** why the Build Loop action is being disabled. The repository is updated regularly.


!!! tip "One Build Action for Loop v3.14.12 and newer"
    We tried using a different name for the automatic build and it worked briefly. But then *GitHub* began to disable the new name (build_loop_auto.yml) the same way it disabled the old name (build_loop.yml).  We are transitioning back to a single build file.

    The graphic below compares the workflows shown with v3.14.11 and v3.14.12.
    
    After you update your fork to v3.14.12 or newer:

    * If you added customization lines to build_loop_auto.yml, copy them into build_loop.yml
    * Use `4. Build Loop` for all builds
        * The action named `zzz Phasing Out` (the build_loop_auto.yml file) no longer runs on a schedule
        * It is kept only so you can copy your customizations; it will be removed in a future release

    ![actions shown before and after v3.14.12](img/workflow-change.png)

### What Manual Action is Required?

=== "Loop 3"

    For any repository that shows the build action disabled, you should enable the action and do a manual build.

    * Put a calendar reminder to check every month on the 15th day of the month (or later)
        * Check that *TestFlight* has a new build of the *Loop* (or other) app
        * If not, go to your repository to see if the build action is disabled
    * If necessary, enable the build action at your repository as shown in the graphic below and then launch a manual build
    * If you are building any branch other than the default branch for your `fork`, don't forget to select that branch as part of Step 5 in the graphic below

    ![fix a disabled build state](img/build-disabled-fix.png )

    This keeps the most recent version of your app available in *TestFlight* for you to install when you are ready. This manual enable step should be required no more frequently than every 60 days, however, best to make it a monthly habit to check.

=== "Loop 4"

    --8<-- "includes/loop4-dev-note.md"

    When `dev` is your default branch, `Weekly Build` builds for you, even if *GitHub* shows `4. Build Loop` as disabled. You only need to check that it worked.

    * Put a calendar reminder to check every month on the 15th day of the month (or later)
        * Check that *TestFlight* has a new build of the *Loop* app
        * If not, look at the `Weekly Build` runs in your Actions list and open the most recent one
    * To build sooner than Saturday, start a build by hand. Either way works:
        * Select `4. Build Loop`, then `Run workflow`; if it shows as disabled, click `Enable workflow` first, as shown in the `Loop 3` tab
        * Or select `Weekly Build`, then `Run workflow`, choose `manual` and click the green `Run workflow` button, as shown in the graphic below
    * A build you start by hand always builds, even when there are no updates
    * If you can, start it in the evening (US time) or on the weekend; during US business hours, *GitHub* often has no free build computer and the build fails with "The job was not acquired by Runner"

    ![start Weekly Build by hand with manual selected](img/weekly-build-run-manual.png){width="350"}
    {align="center"}

    > In this graphic, the branch is a test branch; yours shows `dev`.

    The action named `zzz Phasing Out` is gone in the `dev` branch. If you added customization lines to that file, they need to be in `build_loop.yml`.

> Builds in *TestFlight* are good for 90 days before they [expire](../operation/features/notifications.md#loop-app-expiration-notification){: target="_blank" }.

Your build may fail for other reasons - most common is forgetting to sign your updated license agreement or not adding the variable needed to get automatic annual certification renewal.

* Head over to [Errors with Browser](bb-errors.md){: target="_blank" }

## What is Automatic

These events are automatically scheduled:

* Once a week: Check for a new release of the *Loop* app:
    * If found, your fork is automatically updated and a new build created and uploaded to *TestFlight*
* Once a month: Build the app and upload the fresh build to *TestFlight*

!!! important "You Get No Warning if Repository Build Action is Disabled"
    If your build action is disabled, the scheduled run does not happen at all: no build, no warning email and no new entry in your Actions list.

    * Refer to [What Manual Action is Required?](#what-manual-action-is-required)

!!! note "*Loop* 4"
    In the `dev` branch, `Weekly Build` runs even when *GitHub* shows `4. Build Loop` as disabled, so this warning applies only if `Weekly Build` itself is disabled.

If you do not want this automatic schedule, you can modify it.

Regardless of your choice, please [Disable Automatic Installation from *TestFlight*](phone-install.md#disable-automatic-install-from-testflight){: target="_blank" }. You should be alert any time your *Loop* app is updated. Check that all settings are maintained and pay attention to make sure the app behavior is nominal.

You still need to **take these actions** to ensure a recent build of the *Loop* app is available in *TestFlight* for you to install on your phone when you choose:

* Keep your *Apple Developer* account up to date with agreements signed
* Check your *GitHub* action if you ever get an email saying an automatic action failed
* Look at your *TestFlight* app on the second of every month to make sure a new build is available for you to install when you are ready

### Modified Design for Build Action

The modified design for the build action found in `Loop v3.8.2` and newer is documented in this section.

#### Updated Build Features

The code that controls the build process was streamlined and enhanced. It runs every Sunday at a time when *GitHub* is not impacted. The portion of the action that decides whether to build or not completes in a few seconds.

**Build when**

* updates are detected
* it is the second Sunday of the month

**Other features**

* remove the concept of alive branches
* remove the requirement that your fork name match the upstream repository name
* enable any branch in your fork to be updated if the upstream repository has the same branch
    * if you choose to have a special branch in your fork set to default, the automatic check for updates works for that special branch

!!! note "*Loop* 4"
    In the `dev` branch, the build action no longer has its own schedule. `Weekly Build` runs it every Saturday instead of Sunday, and builds on the second Saturday of the month. See [Automatic Build](#automatic-build) and pick the `Loop 4` tab.

    A normal build in the `dev` branch also needs only one build computer (*macOS* runner) instead of three. See [Automatic Certificates](#automatic-certificates).

??? question "Do you want to know more? (Click to open/close)"
    **Build Action Redesign**

    When GitHub allowed the use of alive branches with automatic addition of commits to the branch, there were extra steps in the build yml file and limitations to which branches would be updated.

    * These steps kept your fork from getting stale
    * GitHub will disable your build actions if no commits have been added for 60 days

    Because this trick is no longer allowed, the creation and use of alive branches was removed. That opened the door to streamline and enhance the build action capabilities.
    
    If you want to follow the detailed design steps taken to reach this new version, see the following LoopFollow PR. (Most people do not need to know this).

    * [LoopFollow PR 465: Shift GitHub to check for updates every Sunday and build 2nd Saturday of each month](https://github.com/loopandlearn/LoopFollow/pull/465)
    * [LoopFollow PR 470: Update the GitHub build schedule to every Sunday](https://github.com/loopandlearn/LoopFollow/pull/470)
    * [LoopFollow PR 477: Revise Browser Build to Remove Alive Branches](https://github.com/loopandlearn/LoopFollow/pull/477)
    * [LoopFollow PR 480: Expand and streamline build action](https://github.com/loopandlearn/LoopFollow/pull/480)

### Successful Weekly Action

If *GitHub* was not disabling your build action, you would see a `build action` once a week.

* The steps below are scheduled for every Sunday (when disabled, this does not happen)
    * If there are no updates to the `main` branch and it is not the second Sunday, the run is very short and shows as cancelled, not successful. This is expected: it means no new build was needed. See [Skipped Build](#skipped-build).
    * If there is an update, the `build action` updates your fork and creates a new build.

In that case, you should check your favorite information site to find out what the update was and then, when you are ready, install the update using the *TestFlight* app on your phone.

!!! note "*Loop* 4"
    In the `dev` branch, you see this weekly run every Saturday, listed under `Weekly Build`. *GitHub* disabling `4. Build Loop` does not stop it.

### Successful Monthly Action

On the second Sunday of every month (second Saturday for `Weekly Build` in the `dev` branch), you will see a longer `build action`. The purpose of this build is to provide a recent version of the app in *TestFlight* so you are never in a situation where you have no app on your phone.

!!! important "You Get No Warning if Repository Build Action is Disabled"
    If your build action is disabled, the scheduled run does not happen at all: no build, no warning email and no new entry in your Actions list.

    * Refer to [What Manual Action is Required?](#what-manual-action-is-required)

You start getting [Notifications](../operation/features/notifications.md#loop-app-expiration-notification){: target="_blank" } inside the *Loop* app when there are fewer than 20 days until expiration. When you see the warning, install the newest build from your *TestFlight* app. You do not want to get the dreaded "Loop Beta is not available" message on your phone. (The warnings get very agressive when close to expiration.)

### What are the `alive branches`?

In April 2025, GitHub disallowed using the build action to automatically add commits to `alive branches`. This trick was previously used to keep your fork active even when the upstream repository was stable.

Once you update to v3.8.2 or newer, references to `alive branches` are removed from the build action.

> * If you have alive branches (`alive`, `alive-dev` or `alive-main`) you may delete them if you choose

## Automatic Certificates

Automatic renewal of certificates is included in `Loop 3.6.0` and newer versions.

### Requirements

You must have the `ENABLE_NUKE_CERTS` variable set to `true` for your *GitHub* organization, or when using a personal account to build, add it to each repository.

* Refer to [Add Variable](prepare-fork.md#add-variable){: target="_blank" }

??? question "Do you want to know more? (Click to open/close)"
    **Annual Renewal**

    Once a year, *Apple* automatically expires your `Distribution` Certificate.

    * When the *Apple* `Distribution` certificate expires, the saved credentials in your `Match-Secrets` private repository are invalid and need to be removed (<code>nuke</code>)
    * You need a new `Distribution` Certificate at *Apple*
    * You need to create new signing credentials for `Match-Secrets`

    For the `Loop` app, up through version 3.4.4, you had to do this [Renew Certificate](bb-update.md#renew-certificate){: target="_blank" } process manually. Now that version 3.6.0 is released, it is automatic.

### Automatic Certificate Renewal

=== "Loop 3"

    Some Open-Source apps, in particular `Trio`, `LoopCaregiver`, `LoopFollow`, `Loop`  and `iAPS` have automatic certificate renewal.

    * If your signing credentials for the app being built are invalid and `ENABLE_NUKE_CERTS` is `true`, then signing credentials will be cleared from your `Match-Secrets` repository, a new `Distribution` certificate will be created at *Apple* and signing credentials for the current app will be generated and stored in `Match-Secrets`.

    * The next app you build using Browser Build, following a `nuke` action, will need certificates created because all signing credentials were cleared out of your `Match-Secrets` repository
        * If that app is configured for automatic certificate renewal, you only need to run the `Build Action`; it detects no signing credentials are available and creates them
        * If that app is not configured for automatic certificate renewal, you must first run the action  `Create Certificates` and then `Build`

    Each time `4. Build Loop` runs, it first runs the `Validate Secrets` and `Create Certificates` jobs, then the `Build` job. That is three build computers (*macOS* runners) in a row.

=== "Loop 4"

    --8<-- "includes/loop4-dev-note.md"

    In the `dev` branch, `4. Build Loop` checks certificates only when it needs to. A normal run has just two jobs, `Check status` and `Build`, so it needs only one build computer (*macOS* runner) instead of three. During US business hours, *GitHub* often has no free build computer, so fewer jobs means fewer failed builds.

    * The build starts right away, using the certificate and profiles saved in your `Match-Secrets` repository
    * If the build cannot get its certificate or profiles, the same job then:
        * creates a new `Distribution` certificate if the one in `Match-Secrets` is missing, plus any missing profiles (the same steps as `3. Create Certificates`)
        * checks whether a valid `Distribution` certificate is left
        * if none is left and `ENABLE_NUKE_CERTS` is `true`, clears the old signing credentials (`nuke`) and creates new ones
        * builds again
    * If the build fails while compiling or signing, the job fixes only an expired or missing certificate, then builds again; any other build error ends the run
    * If the build fails before it reaches the certificate step, a job named `Validate secrets after a failed build` runs and tells you which secret has a problem
    * `Check status` checks your `Match-Secrets` repository on every run
        * If it is missing, a new private `Match-Secrets` repository is created for you
        * If it is public, the run stops with an error; make it private (or delete it) and run the action again

    The steps listed as skipped in a normal run, such as `Check certificates after a failed build` and `Build again after fixing certificates`, are expected: they run only when the first build fails.

    `ENABLE_NUKE_CERTS` works as before: without it, an expired certificate is not replaced and the build stops with the error `No valid distribution certificate found`.

    ??? abstract "Force New Certificates (rarely needed, click to open)"
        If a mentor asks you to replace your certificates even though they have not expired, add the variable `FORCE_NUKE_CERTS` with the value `true`, the same way you added [`ENABLE_NUKE_CERTS`](prepare-fork.md#add-variable){: target="_blank" }. Then run `4. Build Loop`. The certificates are cleared and recreated before the build.

        * Remove `FORCE_NUKE_CERTS` (or set it to `false`) right after that build
        * While it is `true`, every build, including each `Weekly Build`, revokes your `Distribution` certificate and makes a new one
        * The next app you build that does not renew certificates automatically needs `3. Create Certificates` first

    You can still run `3. Create Certificates` by hand. It works as before.

### Open-Source App Schedule

With the release of `Loop 3.8.2` and newer, the build schedule is updated.

**New schedule - there will be one automatic run of the build action each week on Sunday.**

* If no updated code is detected, the build will be skipped unless it is the **second Sunday** of the month
* If updated code is detected, the new version of the app will be built and uploaded to TestFlight

!!! note "*Loop* 4"
    In the `dev` branch, the `Weekly Build` action runs on **Saturday** instead of Sunday. It builds when there is updated code, and always on the **second Saturday** of the month.

The table below indicates **planned** time for the automatic build schedule. GitHub will start the build action no earlier than the stated time but it can be delayed depending on activity at GitHub.

| Open-Source App | AutoCerts? | Weekly<br>UTC | Once a Month<br>UTC |
|:--|:-:|:-:|:-:|
| <span translate="no">Loop</span><br>*GitHub* typically disables this | &#x2705; | Sunday 07:33 | second Sunday, same time |
| <span translate="no">LoopCaregiver</span> | &#x2705; | Sunday 13:33 | second Sunday, same time |
| <span translate="no">LoopFollow</span> | &#x2705; | Sunday 10:17 | second Sunday, same time |
| <span translate="no">LoopFollow_Second</span> | &#x2705; | Sunday 10:27 | second Sunday, same time |
| <span translate="no">LoopFollow_Third</span> | &#x2705; | Sunday 10:40 | second Sunday, same time |
| <span translate="no">Trio</span><br>*GitHub* might disable this | &#x2705; | Sunday 06:43 | second Sunday, same time |
| <span translate="no">xDrip4iOS</span> | &#x274C; | Wednesday 08:00 | 1st of the month, 06:00 |
| <span translate="no">iAPS</span> | &#x2705; | 03:00 daily | n/a |


> For apps not yet changed to the new method, the weekly runs are on Wednesday and the monthly runs are on the 1st of each month.

> The *iAPS* app uses a different system to trigger updates

> * daily check for updates
> * autobuild when updates detected (if user opts in)

!!! question "Why are the Hour and Minute staggered?"
    There are 2 reasons:

    1. You only want one action to `nuke` profiles and build credentials associated with an expired certificate
    2. The *GitHub* resources are more likely to be busy at the beginning of each hour

    ??? abstract "Do you want to know more? (Click to Open/Close)"

        This build schedule determines when the automatic check for certificate status happens. The times are shifted to make sure only one Open-Source app performs a `nuke` action. Any other app building later that same day will just create new signing credentials; it will not need to `nuke`. This only happens once a year, but we wanted to be sure there are no conflicts. 
        
        Starting in 2025 May, some people were getting messages that "no runners" were available to perform their build. (Remember, this is a **free** service we are using.) 
        Initially, all builds started at the "top of the hour" (HH:00), but it turns out that is when *GitHub* has the most activity. 
        In an attempt to minimize build failures due to resource limitations, the minute of the hour for all the apps is gradually being shifted.

        When the first of the month and Wednesday came on the same day, there were many failed builds. This triggered us to redesign the timing. The new design is for only one run of a build action per week, on Sunday, and inside that build action there is logic to decide if it is the second Sunday of the month. If so, the build is always run and not skipped.


Even if an app doesn't have automatic certificates implemented yet, they are added to the table as suggested values to use when this capability gets added. All times are UTC. If other apps decide to add this feature, please make a pull request to LoopDocs so we can add those times to the deconfliction table.

## Modify Automatic Building

For someone using [development code](build-dev-browser.md) for their own use, they could decide to choose when to update their `fork` to the most recent commit. They can still have the advantage of automatic building without automatic updates; in other words, they want a new build added to TestFlight every month. There may be other configurations someone would choose. These options are available starting with Loop 3.3.0 (`dev` branch) and later.

You can affect the default behavior:

1. [Modify Automatic Schedule](#modify-automatic-schedule)
1. [Disable Automatic Actions](#disable-automatic-actions)

### Modify Automatic Schedule

This is an optional step. If you are happy with the automatic sync and update, you are done with this page.

??? tip "Instructions to Modify the Automatic Actions (Click to Open/Close)"
    You can modify the automation by creating and using some variables.

    To configure the automated build more granularly involves creating up to two variables: `SCHEDULED_BUILD` and/or `SCHEDULED_SYNC`. See [How to configure a variable](#how-to-configure-a-variable).

    Note that the weekly and monthly `Build Loop` actions will continue, but the actions are modified if one or more of these variables is set to false. **A scheduled run still appears in your Actions list, shown as cancelled, when no build is made**.

    * If you want to manually decide when to update your repository to the latest commit, but you want the monthly builds to continue:
        * create the variable `SCHEDULED_SYNC` and set it to false
        * either do not create the variable `SCHEDULED_BUILD` or set it to true
        * If you are building the `dev branch` at a time when there is a lot of activity in that branch, you may want this configuration
    * If you want to only build when an update has been found:
        * either do not create the variable `SCHEDULED_SYNC` or set it to true
        * create the variable `SCHEDULED_BUILD` and set it to false
        * **Warning**: if no updates to your default branch are detected within 90 days, your previous TestFlight build may expire, requiring a manual build
        * During a time when updates are not happening frequently, this is not a good choice

    | <div style="width:120px">`SCHEDULED_SYNC`</div> | <div style="width:120px">`SCHEDULED_BUILD`</div> | Automatic Actions |
    |---|---|---|
    | `true` (or N/A) | `true` (or N/A) | This is the default:<br>weekly update check (auto update/build), monthly build with auto update|
    | `false` | `true` (or N/A) | monthly build, no auto update |
    | `true` (or N/A) | `false` | weekly update check with auto update, only builds if update detected |
    | `false` | `false` | no automatic activity|

    In the `dev` branch, these variables work the same way for `Weekly Build`.

### How to configure a variable

1. Go to the "Settings" tab of your LoopWorkspace repository.
2. Click on `Secrets and Variables`.
3. Click on `Actions`
4. You will now see a page titled *Actions secrets and variables*. Click on the `Variables` tab
5. To disable ONLY scheduled building, do the following:
    - Click on the green `New repository variable` button (upper right)
    - Type `SCHEDULED_BUILD` in the "Name" field
    - Type `false` in the "Value" field
    - Click the green `Add variable` button to save.
7. To disable scheduled syncing, add a variable:
    - Click on the green `New repository variable` button (upper right)
    - - Type `SCHEDULED_SYNC` in the "Name" field
    - Type `false` in the "Value" field
    - Click the green `Add variable` button to save
  
Your build will run on the following conditions:

- Default behaviour:
    - Run weekly, every Sunday at 07:33 UTC to check for changes; if there are changes, it will update your repository and build
    - On the second Sunday of the month, it will build regardless of changes (after updating your repository if there are changes)
    - In the `dev` branch, `Weekly Build` does this every Saturday at 03:17 UTC, and the monthly build is on the second Saturday
- If you disable any automation (both variables set to `false`), no updates or building happens when `Build Loop` runs
- If you disable only scheduled synchronization (`SCHEDULED_SYNC` set to`false`), the build action runs weekly but your fork is not updated and the monthly build uses the current version of your fork
- If you disable only scheduled build (`SCHEDULED_BUILD` set to`false`), the build action runs weekly to check for changes; if there are changes, it will update and build

### Disable Automatic Actions

To enable the scheduled build and sync, the `GH_PAT` must hold the `workflow` permission scopes. This permission serves as the enabler for automatic and scheduled builds with browser build. To disable this, follow these steps:

1. Go to your [FastLane Access Token](https://github.com/settings/tokens)
1. If it says `repo`, `workflow` next to the `FastLane Access Token` link, then automatic building is enabled
1. To disable automatic update and build, click on the link to open the token detail view
    * Click to uncheck the `workflow` box
    * Click to check the `repo` box
1. Scroll all the way down to and click the green `Update token` button
1. Your token now holds only the `repo` permission

If you choose not to have automatic building enabled, be sure the `GH_PAT` has `repo` scope or you won't be able to manually build.

## Stop Building

What if I decide I don't want the automatic building feature?

* If you are using the released version of Loop, please leave automatic building running
    * Please read [TestFlight Automatic Updates](phone-install.md#automatic-update-build-install) on how to configure TestFlight so you choose when the updated app gets installed on your phone
    * Otherwise, you may see the dreaded "Loop Beta has expired" message, have a Loop that won't open and not have a version ready to go in TestFlight that you can install within a few seconds

* If you are taking a break from Loop and want to stop monthly Build emails, consider disabling actions for the `Build Loop` action for your app.
    * [GitHub Directions to Disable and Enable a Workflow](https://docs.github.com/en/actions/using-workflows/disabling-and-enabling-a-workflow#disabling-a-workflow)
    * It is the Build action that kicks off the update and build steps, so simply disabling the one action is sufficient
    * In the `dev` branch, disable `Weekly Build` instead: `Weekly Build` still runs `4. Build Loop` when `4. Build Loop` is disabled

* If you are done with Loop, you can delete the whole repository; but you should be sure about this because you'll need to start over with [Configure to use Browser](bb-overview.md#step-by-step-build-process) to restore ability to build Loop with GitHub.
