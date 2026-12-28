## Common Requirements

These are the items you must have to use the *Loop* app:

1. [Compatible iPhone](phone.md)
1. [Compatible Pump](pump.md)
1. [Compatible CGM](cgm.md)

Most pumps talk to the iPhone directly with Bluetooth. Only older *Medtronic MiniMed* pumps and Omnipod Eros pods also need a [RileyLink Compatible Device](rileylink.md).

## Getting Ready to Build

### Ways to Build the App

You get the same app either way. [Choose How to Build](../build/build-overview.md) compares them:

* [Build with *Xcode* Cloud](../build/xcode-cloud.md)
    * *Apple* builds the app; you set it up on your iPhone
    * The app installs on your iPhone with *TestFlight*
    * This method is new, but it is the best choice for most people right now
* [Build with *Mac*](../build/overview.md)
    * Build on a *Mac* with *Xcode*, with your iPhone connected
    * You must keep *macOS* and *Xcode* up to date
    * Consider this method if you already own a *Mac*
* [Build with Browser](../browser/bb-overview.md)
    * Build with a browser on any computer or tablet
    * The app installs on your iPhone with *TestFlight*
    * Most of these builds fail right now, because *GitHub* does not have enough Macs

!!! warning "Best Practice: Learn to Build"
    Build the&nbsp;<span translate="no">Loop</span>&nbsp;app yourself.

    * _<span translate="no">LoopDocs</span>_&nbsp;does not link to services that build the app for you
    * If you use one anyway, first read&nbsp;_<span translate="no">LoopDocs</span>_, learn how to set up and operate the app, and ask which features of the open-source app their version leaves out
    * **These steps are important for your safety**

### *Apple* Developer Membership Required to Build

* Build with *Xcode* Cloud and Build with Browser need a paid account
* Build with *Mac* can use a free account, but you must rebuild every 7 days
* Details: [Apple Developer Program](apple-developer.md)

!!! warning "Apple ID and Apple Developer ID Are Different"
    * The **Apple ID** on the *Loop* phone belongs to the person who uses the *Loop* app. Each Looper needs their own, so their *Apple Health* data is never mixed with anyone else's.
    * The **Apple Developer** membership belongs to the adult who builds the app. One membership can build the *Loop* app for everyone in the family.

    Building for a child? Read [Loopers Need Their Own Apple ID](apple-developer.md#loopers-need-their-own-apple-id).

### Added Requirements to [Build with *Xcode* Cloud](../build/xcode-cloud.md){: target="_blank" }

* A free *GitHub* account

### Added Requirements to [Build with Browser](../browser/bb-overview.md){: target="_blank" }

* A free *GitHub* account

### Added Requirements to [Build with *Mac*](../build/overview.md){: target="_blank" }

* A [Compatible Computer](../build/computer.md#check-your-macos-version)
* [Xcode](../build/xcode-version.md) (free from *Apple*)

### Before You Build

Read the pages for your build method more than once before you start. Then work through them at your own pace. If you get confused, [ask for help](loopdocs-how-to.md#how-to-find-help).

After you build, continue with [Set Up](../setup/overview.md) and [Operate](../operation/loop/open-loop.md).

## Cost and Time

### Cost

Beyond your pump, CGM, supplies and insulin, plan for these costs:

| Item | Cost | Notes |
|---|---|---|
| *Apple* Developer Program | $99 per year | Required for Build with *Xcode* Cloud and Build with Browser; Build with *Mac* can use a free account if you rebuild every 7 days |
| *GitHub* account and *Xcode* | Free | |
| *Nightscout* (optional) | Free or a small cost if you build it yourself, or a monthly fee from a provider | See [Loop Data](loop-data.md) |

### Time

| Step | Time |
|---|---|
| Check your phone, pump and CGM | Less than an hour |
| Enroll in the *Apple* Developer Program | 15-20 minutes, then up to 2 days for *Apple* to confirm |
| Build the app | A few hours, which you can spread over several days |
| Test your settings | A few days; you can start before you build |
| Learn the app in [Open Loop](../operation/loop/open-loop.md){: target="_blank" } | A few days, until you learn the interface and are comfortable that your settings are close |

## Next Step

Start with [Compatible iPhone](phone.md), then use Next (or the `n` key) to go through the rest of the Intro pages. If you have already reviewed them, go to [Choose How to Build](../build/build-overview.md).
