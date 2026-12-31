## Choose How to Build

You build the *Loop* app yourself. There are three ways to do it. **Right now, start with [*Xcode* Cloud](#build-with-xcode-cloud).** It is new, but it is much easier to set up than building with a browser.

!!! success "Same App, Different Method"
    You get the same *Loop* app with every method.

    You can change to another method later. If you use the same *Apple Developer* account and install over the app on your phone, your settings and history are kept, and your pump and CGM stay connected.

### Which One Is for Me?

1. **Most people: [Build with *Xcode* Cloud](#build-with-xcode-cloud)**
    * You need an iPhone, a paid *Apple Developer* account and a free *GitHub* account
    * You do not need a Mac
1. **You have an up-to-date *Mac*: [Build with *Mac*](#build-with-mac)** is also a good choice
    * The app lasts a year instead of 90 days
1. **Not recommended right now (December 2026): [Build with Browser](#build-with-browser)**

If you already use the *Loop* app and your method works for you, you do not need to change.

### Compare the Methods

| | *Xcode* Cloud | *Mac* | Browser |
|:--|:--|:--|:--|
| **Status** | New; works, still in testing | Works | Not recommended right now |
| **What you need** | An iPhone | A *Mac* with recent *macOS* and *Xcode* | Any computer or tablet |
| ***Apple Developer* account** | Paid | Paid, or free if you build every 7 days | Paid |
| ***GitHub* account** | Yes | No | Yes |
| **First setup** | One guide, on your iPhone | Install *Xcode*, then build | Many steps, spread over several days |
| **Where the app is built** | On a Mac at *Apple* | On your *Mac* | On a Mac at *GitHub* |
| **How it gets to your phone** | *TestFlight* | Directly from your *Mac* | *TestFlight* |
| **The app expires after** | 90 days | 1 year (7 days with a free account) | 90 days |

Whichever method you use, check every month whether there is a new version of the *Loop* app.

## Build with *Xcode* Cloud

*Apple* builds the app from your copy of *Loop* at *GitHub* and sends it to *TestFlight*. It is included with your paid *Apple Developer* account.

!!! warning "This Method Is New"
    A few people have tested it successfully. The steps may still change. Know this before you start:

    * The app expires after 90 days, so set a reminder to install a new build from *TestFlight* onto your phone every month
    * You can choose to have *Apple* build a new version every Sunday, and turn this on or off at any time; [automatic builds](xcode-cloud-update.md#automatic-builds){: target="_blank" } are a new feature, being tested for the *Loop* app only
    * [Customizations](https://www.loopandlearn.org/custom-code/){: target="_blank" } in your fork are used in every build; if you have any, [check them before you build](xcode-cloud.md#know-this-before-you-start){: target="_blank" }

**Start here:** [Build with *Xcode* Cloud](xcode-cloud.md){: target="_blank" }

## Build with *Mac*

You use *Apple*'s free *Xcode* app on your own *Mac*.

* You must keep *macOS* and *Xcode* up to date, so an older *Mac* may not work
* Your iPhone must be with you when you build
* With a paid account, the app lasts a year

**Start here:** [Mac Overview](overview.md){: target="_blank" }

## Build with Browser

You use a web browser to start the build at *GitHub*. The app comes to your phone with *TestFlight*.

!!! warning "Not Recommended Right Now, December 2026"
    Use [Build with *Xcode* Cloud](#build-with-xcode-cloud) instead.

    Do you already build with a browser, and your builds fail? See [Browser Build Is Not Recommended Right Now](../browser/bb-overview.md#github-mac-shortage){: target="_blank" }.

**More about this method:** [Browser Overview](../browser/bb-overview.md){: target="_blank" }

## Before You Build

* Check the [Requirements](../intro/requirements.md){: target="_blank" }: your phone, pump, CGM and accounts
* Learn how the app works: read [Set Up](../setup/overview.md){: target="_blank" } and [Operate](../operation/loop/open-loop.md){: target="_blank" }
* If you get confused, [ask for help](../intro/loopdocs-how-to.md#how-to-find-help){: target="_blank" }
