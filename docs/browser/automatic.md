## Automatic Build

*TestFlight* builds expire after 90 days, so the *Loop* app must be built at least that often. Plan to build it by hand once a month.

* *GitHub* usually disables the automatic build schedule for the *Loop* app, so expect to build by hand
* Some people still get automatic builds; if you are one of them, see [Scheduled Builds](#scheduled-builds) and keep checking *TestFlight*

!!! note "`dev` Branch (*Loop* 4)"
    In the `dev` branch, which will become [*Loop* 4](../version/development.md#status-for-dev-branch){: target="_blank" }, there is no automatic build at all. You always start `4. Build Loop` by hand.

## Build Each Month {#manual-action-for-automatic-build}

--8<-- "includes/bb-action-times.md"

Put a monthly calendar reminder to build, for example on the 15th of each month.

### How to Build {#what-manual-action-is-required}

Refer to the graphic below as you follow these steps. The numbers in the graphic match the numbers in parentheses:

* (1) Click on the `Actions` tab of your <code>LoopWorkspace</code> repository
* (2) Select the `4. Build Loop` workflow on the left
* (3) If the action shows as disabled, click `Enable workflow`; otherwise skip this step
* (4) Click `Run workflow` on the right to see the dropdown
    * If you are building a branch other than the default branch of your `fork`, select that branch here
* (5) Click the green `Run workflow` button in the dropdown

![fix a disabled build state](img/build-disabled-fix.png )

### What the Build Does {#updated-build-features}

Each time you start `4. Build Loop`, it:

* updates your fork with any new code for that branch from *LoopKit*
* builds the app and uploads it to *TestFlight*

You can build any branch in your fork.

## After Each Build

After each build, open the *TestFlight* app and check that the new build is there, ready for you to install when you choose.

* Please [Disable Automatic Installation from *TestFlight*](phone-install.md#disable-automatic-install-from-testflight){: target="_blank" }; you should be alert any time your *Loop* app is updated
    * After you install, check that all settings are maintained and pay attention to make sure the app behavior is nominal
* If the new build is not there, look at your *GitHub* action; if you get an email saying an action failed, see [Errors with Browser](bb-errors.md){: target="_blank" }
    * The most common reasons are an *Apple Developer* agreement you have not signed yet, or a missing `ENABLE_NUKE_CERTS` variable (see [Automatic Certificates](#automatic-certificates))
* The *Loop* app starts showing [Notifications](../operation/features/notifications.md#loop-app-expiration-notification){: target="_blank" } when there are fewer than 20 days until your build expires; when you see the warning, install the newest build from *TestFlight*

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

Some Open-Source apps, in particular `Trio`, `LoopCaregiver`, `LoopFollow`, `Loop` and `iAPS` have automatic certificate renewal. Once `ENABLE_NUKE_CERTS` is set to `true` (see [Requirements](#requirements)), you do not need to do anything else.

* When your certificate expires, `4. Build Loop` clears the old signing credentials from your `Match-Secrets` repository (`nuke`), creates a new `Distribution` certificate at *Apple* and makes new signing credentials for the *Loop* app
* If `ENABLE_NUKE_CERTS` is not `true`, an expired certificate is not replaced and the build stops with the error `No valid distribution certificate found`
* The next app you build after a `nuke` needs new signing credentials:
    * If that app renews certificates automatically, just run its build action
    * If not, run its `Create Certificates` action first, then build
* If you do not have a `Match-Secrets` repository yet, it is created for you, as a private repository

You can still run `3. Create Certificates` by hand.

!!! info "Certificates Are Checked Only When Needed"
    With v3.14.16 or newer, `4. Build Loop` checks your certificates only when a build fails because of them, then fixes them and builds again. A normal build needs one Mac from *GitHub* instead of three, so it has a better chance when *GitHub* is busy. Steps such as `Check certificates after a failed build` show as skipped in a normal run; that is expected.

??? abstract "Force New Certificates (rarely needed, click to open)"
    Only do this if a mentor asks you to. It replaces your certificate even though it has not expired.

    Add the variable `FORCE_NUKE_CERTS` with the value `true`, the same way you added [`ENABLE_NUKE_CERTS`](prepare-fork.md#add-variable){: target="_blank" }. Then run `4. Build Loop`. It clears your certificates and makes new ones before it builds.

    * Remove `FORCE_NUKE_CERTS` (or set it to `false`) as soon as that build finishes
    * If you leave it set to `true`, every build throws away your certificate and makes a new one
    * The next app you build that does not renew certificates automatically needs `3. Create Certificates` first

## Scheduled Builds

For *Loop* 3, `4. Build Loop` has a weekly schedule, but *GitHub* usually disables it. If your schedule still runs:

* Every Sunday it checks for new code; if there is some, it updates your fork and builds
* On the second Sunday of the month, it builds even without new code, so *TestFlight* always has a recent build
* If *GitHub* disables the action, the scheduled run does not happen at all: no build, no warning email and no new entry in your Actions list

!!! note "`dev` Branch (*Loop* 4)"
    In the `dev` branch, there is no schedule. Only the `SCHEDULED_SYNC` variable matters; see [Modify Automatic Building](#modify-automatic-building).

### Skipped Build

When a scheduled run finds no new code and it is not the second Sunday, it does not build. The run is cancelled, so it shows a grey cancelled icon instead of a green check mark, as shown in the graphic below:

* top row: a scheduled build was successful (this one was the second Sunday of a month)
* middle row: the build was started by hand and was successful
* bottom row: a scheduled run found no reason to build, so the run was cancelled; no build was made

![clear indication if build was skipped or successful](img/build-skip-or-success.svg ){width="300"}
{align="center"}

### Open-Source App Schedule

The table below shows the **planned** times for automatic builds of released apps. *GitHub* starts the build action no earlier than the stated time, but it can be delayed when *GitHub* is busy.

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

> The *iAPS* app checks for updates daily and builds when it finds them (if you opt in).

!!! question "Why are the Hour and Minute staggered?"
    1. Only one app should `nuke` the certificates after the yearly certificate expiry; apps building later that day just create new signing credentials
    2. *GitHub* is busiest at the beginning of each hour

If other apps add automatic certificates, please make a pull request to LoopDocs so we can add their times to this table.

### Modify Automatic Building

You can change what `4. Build Loop` does with two variables, `SCHEDULED_SYNC` and `SCHEDULED_BUILD`. See [How to configure a variable](#how-to-configure-a-variable).

* `SCHEDULED_SYNC` set to `false`: the build does not update your fork first; it builds your fork as it is
    * Useful if you build the `dev` branch and want to choose when to take new code
* `SCHEDULED_BUILD` set to `false`: a scheduled run builds only when it finds new code, not on the second Sunday
    * **Warning**: if there is no new code for 90 days, your *TestFlight* build may expire

| <div style="width:120px">`SCHEDULED_SYNC`</div> | <div style="width:120px">`SCHEDULED_BUILD`</div> | Scheduled Runs |
|---|---|---|
| `true` (or not set) | `true` (or not set) | This is the default:<br>weekly update check (update and build), monthly build with update |
| `false` | `true` (or not set) | monthly build, no update |
| `true` (or not set) | `false` | weekly update check with update, builds only if an update is found |
| `false` | `false` | no automatic activity |

A scheduled run that does not build still shows in your Actions list, as cancelled. A build you start by hand always builds; only `SCHEDULED_SYNC` changes what it does.

!!! note "`dev` Branch (*Loop* 4)"
    In the `dev` branch, there are no scheduled runs, so `SCHEDULED_BUILD` has no effect. Set `SCHEDULED_SYNC` to `false` if you do not want a build you start by hand to update your fork first.

### How to configure a variable

1. Go to the "Settings" tab of your LoopWorkspace repository (or of your organization, to change all your repositories)
1. Click on `Secrets and Variables`
1. Click on `Actions`
1. You will now see a page titled *Actions secrets and variables*. Click on the `Variables` tab
1. Click on the green `New repository variable` button (upper right)
    * Type `SCHEDULED_SYNC` (or `SCHEDULED_BUILD`) in the "Name" field
    * Type `false` in the "Value" field
    * Click the green `Add variable` button to save

### `GH_PAT` Needs the `workflow` Permission {#disable-automatic-actions}

Your `GH_PAT` (the `FastLane Access Token`) needs both the `repo` and the `workflow` permissions. Without `workflow`, a build does not update your fork, and scheduled runs do not happen.

To check it:

1. Go to your [FastLane Access Token](https://github.com/settings/tokens)
1. Look for `repo`, `workflow` next to the `FastLane Access Token` link
1. If `workflow` is missing, click on the link, check the `workflow` box, then scroll down and click the green `Update token` button

Use `SCHEDULED_SYNC` (above) if you want to build without updating your fork; you do not need to remove the `workflow` permission.

### Old `alive` Branches

The `alive branches` (`alive`, `alive-dev` or `alive-main`) are no longer used. If you have them, you can delete them.

## Stop Building

* If you now build with [*Xcode* Cloud](../build/xcode-cloud.md){: target="_blank" }, turn off the *GitHub* build but **keep your fork**, because *Xcode* Cloud builds from it
    * In your fork, open **Actions**, then `4. Build Loop`, tap the **…** menu and choose **Disable workflow**
* If you are taking a break from the *Loop* app, just do not start `4. Build Loop`
    * If your schedule still runs and you want to stop the build emails, disable the `4. Build Loop` action: [GitHub Directions to Disable and Enable a Workflow](https://docs.github.com/en/actions/using-workflows/disabling-and-enabling-a-workflow#disabling-a-workflow)
* If you are done with the *Loop* app, you can delete the whole repository; but be sure about this, because you will need to start over with [Configure to use Browser](bb-overview.md#step-by-step-build-process) to build the *Loop* app with *GitHub* again
