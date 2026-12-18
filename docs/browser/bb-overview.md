## Build with a Browser

<span translate="no">Loop</span>&nbsp;can be built with a web browser using <span translate="no">GitHub Actions</span> and installed on your phone using the *TestFlight* app. This method works on any device with a browser (PC, Mac, tablet, or iPad) - no Mac computer required.

!!! success "Same App, Different Method"
    * If you prefer to use *Xcode* on your *Mac*, see [Build with *Mac*](../build/overview.md){: target="_blank" }
    * As long as you use the same *Apple Developer* account, the app you build is identical regardless of build method
    * When you install the app on your phone, settings and history are preserved; pump and CGM remain attached; selected Services are maintained

## Is This Method Right for You?

**Choose Browser Build if:**

- [x] You don't have a Mac or prefer not to use one
- [x] You want easy manual builds (after initial setup)
- [x] You want to provide builds to a family member or yourself via TestFlight
- [x] You're comfortable following step-by-step instructions with multiple accounts (Apple, GitHub)
- [x] You can dedicate 2-4 hours for first-time setup (spread over several days)

**Choose Mac Build if:**

- [x] You already have an up-to-date Mac and are comfortable with Xcode
- [x] You prefer building locally without cloud services
- [x] See [Build with Mac](../build/overview.md){: target="_blank" } for Mac requirements

## Requirements

### Phone, CGM and Pump

To use the *Loop* app, you need:

* [Compatible Phone](../intro/phone.md){: target="_blank" }
* [Compatible CGM](../intro/cgm.md){: target="_blank" }
* [Compatible Pump](../intro/pump.md){: target="_blank" }
    * For pumps that do not support Bluetooth communications (older Medronic and Omnipod Eros), you also need a [RileyLink Compatible Device](../intro/rileylink.md){: target="_blank" }

### Accounts

To build the&nbsp;_<span translate="no">Loop</span>_&nbsp;app using a browser, you need:

1. Free *GitHub* account: (instructions found at [New *GitHub* Account](secrets.md#new-github-account){: target="_blank" })
1. Paid *Apple* Developer account: ($99/year; instructions found at [*Apple* Developer Account](../intro/apple-developer.md){: target="_blank" })

## Getting Started: Two Paths

Choose the path that matches your experience level:

### 🟢 Path 1: Detailed Step-by-Step (Recommended for First-Time Builders)

Follow the detailed instructions below with screenshots, explanations, and help at every step.

**Start here:** [Introduction and Summary](intro-summary.md){: target="_blank" }

### 🔵 Path 2: Quick Reference (For Experienced Users)

If you're comfortable with GitHub and Apple Developer portals, use the condensed version:

* **Documentation:** [Using GitHub Actions + FastLane to deploy to TestFlight](https://github.com/LoopKit/LoopWorkspace/blob/main/fastlane/testflight.md){: target="_blank" }
* **Video Guide:** [How to Build Loop With a Web Browser](https://www.youtube.com/watch?v=kiu5ho0MTW8) (shows version 3.2.3; some steps simplified in 3.4.1+, others added when an *Apple* interface was changed))

---

## When to Run Actions

You build the *Loop* app by starting *GitHub* actions: `1. Validate Secrets`, `2. Add Identifiers`, `3. Create Certificates` and `4. Build Loop`. Each one needs a build computer from *GitHub*, and *GitHub* has too few of them during US business hours.

!!! warning "Start Actions Outside US Business Hours"
    Plan your work so you start every action at one of the times below. Other steps, like collecting secrets or setting up *App Store Connect*, can be done at any time.

    These are the current recommended times. They may change as *GitHub* changes.

    | Time | Weekdays (Monday to Friday) | Weekend |
    |:--|:--|:--|
    | US Eastern | 8 pm to 4 am | any time |
    | UTC | 01:00 to 09:00<br>(00:00 to 08:00 during US daylight saving time, March to November) | any time |

    Outside the US Eastern time zone, use the UTC row and convert it to your local time.

If you start an action at another time:

* The action may wait about 15 minutes, then fail with the message "The job was not acquired by Runner of type hosted even after multiple attempts"
* In the summary of the run, you may also see "GitHub was too busy to run this"
* This only means *GitHub* had no free build computer; nothing is wrong with your setup or your secrets
* Start the action again outside US business hours (currently weekdays 8 pm to 4 am US Eastern Time, or any time on the weekend)

---

## Step-by-Step Build Process

The following pages guide you through the complete browser build process:

1. [Introduction and Summary](intro-summary.md){: target="_blank" }
1. [Collect Secrets](secrets.md){: target="_blank" }
    * Some from *Apple*
    * Some from *GitHub*
1. [Prepare Fork](prepare-fork.md){: target="_blank" }
1. [Prepare Identifiers](identifiers.md){: target="_blank" }
1. [Prepare App](prepare-app.md){: target="_blank" }
1. [Prepare *TestFlight* Group](tf-users.md){: target="_blank" }
1. [Build the *Loop* App](build-yml.md){: target="_blank" }

---

## After Building: Next Steps

Once your build completes successfully:

1. **[Install on Phone](phone-install.md){: target="_blank" }** - Use TestFlight to install the app on your iPhone
2. **[Update/Rebuild](bb-update.md){: target="_blank" }** - Learn how to update your app (much easier than initial build!)
3. **[Build Other Apps](other-apps.md){: target="_blank" }** - Optional: Build LoopCaregiver, LoopFollow, or other apps using the same setup

---

## Need Help?

!!! question "Stuck? Don't Get Frustrated!"
    First-time setup involves many steps across different websites. If something isn't working:

    **→ [Get Help from Mentors](bb-errors.md#help-with-errors){: target="_blank" }**

    Just provide your GitHub repository link and a brief description. Mentors can view your logs and guide you.

**Common troubleshooting resources:**

* [Most Common Mistakes](bb-errors.md#most-common-mistakes){: target="_blank" }
* [Complete Error Reference](bb-errors.md){: target="_blank" }
* [How to Find Help](../intro/loopdocs-how-to.md#how-to-find-help)

!!! warning "Please DON'T..."
    * Search Google or ask ChatGPT about your error
    * Spend hours frustrated
    * Delete your repository or GitHub account
    * Remove your app from App Store Connect

    **→ Ask a mentor instead!** They can quickly diagnose issues from your repository link.

---

## Additional Topics

### Automatic Updates

!!! abstract "*GitHub* disables automatic update"
    *GitHub* is very likely to disable your [automatic build](automatic.md#manual-action-for-automatic-build){: target="_blank" } for the *Loop* app. The automatic build still works for other apps that use the same method, although the disable issue appears to be happening for some *Trio* builders (November 2026).
    
    * Builders of the *Loop* app should just set a calendar reminder to do a manual build once a month so you always have a fresh build available in *TestFlight*.

### Customization

Want to customize your Loop app? Both methods are supported:

* [Customize using Browser](custom-browser.md){: target="_blank" } - Configuration changes
* [Custom Edits with Browser](edit-browser.md){: target="_blank" } - Code modifications

### Development Version

For advanced users who want cutting-edge features before official release:

* [Build Development Version](build-dev-browser.md){: target="_blank" }

!!! tip "Build Stable First"
    We recommend building the stable release version, especially if you are new to Loop.

### Comparison: Browser vs Mac Build

| Feature | Browser Build | Mac Build |
|---------|--------------|-----------|
| **Device Required** | Any device with browser | Mac with recent macOS |
| **Xcode Required** | No (GitHub provides) | Yes (must update regularly) |
| **Initial Setup Time** | 2-4 hours over several days | 1-2 hours (if Mac is ready) |
| **Monthly Updates** | Five minutes with [Manual Actions](automatic.md#manual-action-for-automatic-build){: target="_blank"}<br>- Build uploaded to TestFlight<br>Automatic Build for Loop typically disabled by GitHub | Manual via Xcode |
| **Build Time** | ~30 minutes (in cloud) | ~30 minutes (local) |
| **App Expiration** | 90 days (TestFlight) | 1 year |
| **Customization** | Supported | Supported |

**Build Frequently** Please check monthly to see if there is a newer version of the *Loop* app.

* Sometimes there is a new feature
* Sometimes there is a required update to support the latest phone iOS
* Even though a *Mac* lets you go a year between builds, you should build at least once a quarter

Both methods produce the identical Loop app. Choose based on your available hardware and preferences.

