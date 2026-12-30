## Set Up *Xcode* Cloud

Before you start, read [Know This Before You Start](xcode-cloud.md#know-this-before-you-start){: target="_blank" }.

## Choose Your Guide

The steps to set up *Xcode* Cloud are on a separate web page, called the setup guide. You open it on your iPhone and follow it from top to bottom. There are two setup guides. Both use the same shortcut, a small tool that runs on your iPhone and does much of the work. Use the guide that fits you:

* [Never Built *Loop*, or Only with a *Mac*](#never-built-loop)
* [Have Built *Loop* with Browser Build](#have-built-loop-with-browser-build)

??? question "What Is the Difference Between the Two Guides? (click to open/close)"
    Both guides use the same shortcut. The first-time guide has you run it twice, on two different *Apple* websites. What the shortcut does depends on where you run it:

    | Where you run the shortcut | What it does | Which guide |
    |---|---|---|
    | *Apple*'s developer site | Prepares your *Apple* account for the *Loop* app | First-time guide only |
    | App Store Connect | Sets up *Xcode* Cloud and starts builds | Both guides |

    If you built the *Loop* app with Browser Build, your *Apple* account is already prepared, so you run the shortcut only on App Store Connect.

    The first-time guide also has you make your fork. If you already made it, you still need to run the shortcut on both websites.

You need a setup guide only once. After that, it does not matter which one you used: you [build again](xcode-cloud-update.md#build-again){: target="_blank" } the same way, with the shortcut you already have.

Keep this page open while you follow the setup guide. [Help with the Steps](#help-with-the-steps) covers the places where testers got stuck. If something goes wrong, see [Errors with *Xcode* Cloud](xcode-cloud-errors.md){: target="_blank" }.

### Never Built *Loop*, or Only with a *Mac* {#never-built-loop}

This is for you if:

* You have never built the *Loop* app, or
* You have built it only with a *Mac*, and it is not in your *TestFlight* app

The setup guide is called "Build Loop for the first time". It is also right for *Mac* builders, because it finds what you already have at *Apple* and adds only what is missing.

1. Get a paid [*Apple Developer* account](../intro/apple-developer.md){: target="_blank" }; *Apple* can take a few days to approve it
1. Get a free [*GitHub* account](../browser/secrets.md#new-github-account){: target="_blank" }
1. On your iPhone, open *LoopDocs* in the Safari browser and find this page
    * Type `loopdocs.org` in Safari to open *LoopDocs*
    * In the menu, choose **Build**, then **Build with Xcode Cloud**, then **Set Up Xcode Cloud**
1. Tap this link on your iPhone to open the setup guide, then follow its steps: [Build Loop for the first time](https://loopkit.github.io/xcode-cloud-setup/new/){: target="_blank" }
    * Choose `main` when it asks which version to build

### Have Built *Loop* with Browser Build

This is for you if you have a `LoopWorkspace` fork in your *GitHub* account and the *Loop* app is in your *TestFlight* app. A fork is your own copy of the *Loop* code.

1. In the *TestFlight* app, open your *Loop* app and turn off **Automatic Updates**
    * Do this on every phone that gets your builds
1. Sign in to [App Store Connect](https://appstoreconnect.apple.com){: target="_blank" }, open **Business**, and accept any agreement that is waiting, or you may be stopped later
1. On your iPhone, open *LoopDocs* in the Safari browser and find this page
    * Type `loopdocs.org` in Safari to open *LoopDocs*
    * In the menu, choose **Build**, then **Build with Xcode Cloud**, then **Set Up Xcode Cloud**
1. Tap this link on your iPhone to open the setup guide, then follow its steps: [Build Loop with Xcode Cloud](https://loopkit.github.io/xcode-cloud-setup/){: target="_blank" }

### Use a Larger Screen

Is the text on your iPhone hard to read? You can do the first steps on a computer or an iPad. **Everything that uses the shortcut must be done on your iPhone.**

| Step | Where |
|---|---|
| Get your *Apple Developer* and *GitHub* accounts | Computer, iPad or iPhone |
| Make your fork, or update the one you have | Computer, iPad or iPhone |
| Add the shortcut and run it | **iPhone only** |
| Fill in the form that the shortcut opens | **iPhone only** |
| Install the app from *TestFlight* | **iPhone only** |

#### On the Larger Screen

1. Get a paid [*Apple Developer* account](../intro/apple-developer.md){: target="_blank" }, if you do not have one
1. Get a free [*GitHub* account](../browser/secrets.md#new-github-account){: target="_blank" }, if you do not have one
    * Follow only that section, then come back here
1. Make your fork, or update the one you have:
    * **If you do not have a fork**, sign in to *GitHub*, open [Create a new fork](https://github.com/LoopKit/LoopWorkspace/fork){: target="_blank" }, leave the name as `LoopWorkspace`, and click **Create fork**
    * **If you have a fork**, open it at *GitHub*, click **Sync fork**, then **Update branch**

#### On Your iPhone

Open the setup guide that fits you in Safari on your iPhone, and continue with the step called "Add the shortcut":

* **Never built *Loop*, or only with a *Mac*:** [Build Loop for the first time](https://loopkit.github.io/xcode-cloud-setup/new/){: target="_blank" }
    * You need this guide even if you already made your fork, because it has you run the shortcut twice: first on *Apple*'s developer site to prepare your account, then on App Store Connect
* **Have built *Loop* with Browser Build:** [Build Loop with Xcode Cloud](https://loopkit.github.io/xcode-cloud-setup/){: target="_blank" }

You will need to sign in to your *Apple* and *GitHub* accounts on the iPhone too. You can keep the same guide open on the larger screen, and read each step there before you do it on your iPhone.

#### Make the Text Larger

* On a computer, hold Ctrl (Command on a *Mac*) and press the plus key
* On an iPad, open the menu beside the address in Safari and tap the larger letter A

### If You Cannot Use the Shortcut

Most people should use the shortcut on their iPhone and can skip this. It is only for people who have built the *Loop* app with Browser Build.

You can do the setup in the web browser on a computer instead. You add a bookmark there, and it opens the same form as the shortcut. **You do not need the shortcut on your iPhone if you do this.** You still need the *TestFlight* app on your iPhone to install the *Loop* app.

The bookmark does less than the shortcut:

* It cannot check that your fork is ready
* It cannot turn on [automatic builds](xcode-cloud-update.md#automatic-builds){: target="_blank" }; you need the shortcut on your iPhone for that

**On your computer:**

1. Open your fork at *GitHub*, click **Sync fork**, then **Update branch**
1. Open [Build Loop with Xcode Cloud](https://loopkit.github.io/xcode-cloud-setup/){: target="_blank" }
    * The other guide, "Build Loop for the first time", does not have the bookmark
1. Show the bookmarks bar, a row just below the address at the top of the window
    * Chrome, Edge or Firefox: press Ctrl-Shift-B, or Shift-Command-B on a *Mac*
    * Safari: choose **View**, then **Show Favorites Bar**
    * We tested this with Chrome and Safari on a *Mac*
1. Near the bottom of the guide, click "No iPhone handy, or the shortcut doesn't work?" to open it
1. Point at the link **Set Up Loop Builds**, hold the mouse button down, move up to the bookmarks bar, and let go
    * Do not click the link on this page

    ![the part of the guide with the link Set Up Loop Builds, which you drag to the bookmarks bar](img/xcode-cloud-bookmark-link.png){width="500"}
    {align="center"}

1. In the same browser, open [App Store Connect](https://appstoreconnect.apple.com/apps){: target="_blank" }, sign in, and stay on that page
1. Click the bookmark **Set Up Loop Builds**, and the form opens
    * If you do not see the bookmark, your bookmarks bar is full: click **»** at the right end of the bar
1. Choose your team, type your *GitHub* username, and make sure the branch is right
    * The bookmark does not fill in your username for you
1. Click **Check**, then continue with [Start Your First Build](#start-your-first-build)

If you cannot drag the link, click **Copy** in the same part of the guide. Bookmark any page, then edit the bookmark and replace its address with the text you copied. Do not paste it in the address box at the top of the window, because it does not work there.

## Help with the Steps

Start with the setup guide, the web page you opened from [Never Built *Loop*, or Only with a *Mac*](#never-built-loop) or [Have Built *Loop* with Browser Build](#have-built-loop-with-browser-build). This section is extra help for some of its steps. **Do these steps on your iPhone**, unless a step says you can use a computer. You do not need to read it first; come back here if you get stuck. The steps are in the order you do them.

Some steps mention the form. The form opens in Safari when you run the shortcut, and it has buttons such as **Check** and **Start a build**.

### Add the Shortcut

These steps add the shortcut to your iPhone, so do all of them on your iPhone. If you already have an older one, [delete it first](xcode-cloud-update.md#replace-an-old-shortcut){: target="_blank" }.

#### Find the Downloaded File

After you tap Download in the setup guide, it can look as if nothing happened. The Shortcuts app does not open by itself. The download only saves a file, called **Set Up Loop Builds**, and **you must tap that file**.

Use the Files app on your iPhone. These steps do not use the Share button in Safari; you need that later, when you run the shortcut.

1. On your Home Screen, swipe down and type **Files**
1. Under **Apps**, tap **Files**, the blue folder with the red ring in the picture
    * The one under Settings, with a small gray gear, only opens a settings page
1. Tap **Browse**, then **Downloads**
1. Tap **Set Up Loop Builds**, and the Shortcuts app opens
    * If you downloaded it before, the newest one has a number after the name, such as **Set Up Loop Builds 2**

![search results with two items called Files, and a red ring marks the one under Apps](img/xcode-cloud-files-app.png){width="300"}
{align="center"}

The setup guide shows another way, with the menu button beside the address in Safari, then **Downloads**. That button can also change the page to a plain version with larger text, called Reader. Nothing is wrong if that happens. Use the Files app instead.

If the file is not there, tap **Download the shortcut** in the setup guide again, then tap **Download** when Safari asks.

#### Enter Your *GitHub* Username

Tap **Set Up Shortcut** and type your *GitHub* username. The keyboard covers the next button, so **tap the X above the keyboard**. The X only closes the keyboard. It does not cancel, and it does not erase the name you typed. Then tap **Add Shortcut**.

![the username is typed, and a red ring marks the X above the keyboard](img/xcode-cloud-username.png){width="300"}
{align="center"}

#### Do Not Tap the Play Button

After you tap Add Shortcut, you may see the shortcut with a large play button. Do not tap it, because the shortcut works only from the Share list in Safari. If you did tap it, nothing is wrong: tap **OK** and continue with the setup guide.

If you see a list of actions instead, tap **Done** and do not change anything.

#### Allow Running Scripts

This step is easy to miss. Your iPhone blocks the shortcut until you allow it. You do this in the iPhone Settings app, not in the *Loop* app.

1. **On your iPhone**, open the Settings app and tap **Apps**, then **Shortcuts**, then **Advanced**
1. Turn on **Allow Running Scripts**

![the Advanced screen with Allow Running Scripts turned on](img/xcode-cloud-allow-scripts.png){width="350"}
{align="center"}

You can turn it off again when you finish, but you need it each time you run the shortcut.

#### Run the Shortcut

When the setup guide sends you to App Store Connect, stay on the Apps page in Safari on your iPhone. To run the shortcut, tap **Share**, scroll all the way to the bottom, and tap **Set Up Loop Builds**, as shown in [Find Share in Safari](#find-share-in-safari). Do not open your *Loop* app there.

### Find Share in Safari

You need Share each time you run the shortcut, after you have added it to your iPhone. In Safari, look at the bottom of the screen for the Share button: a square with an arrow pointing up.

* **If you see it**, tap it
* **If you do not see it**, it is in a menu, which the setup guide calls the "menu button beside the address":
    * iOS 27: tap the button with lines, to the left of the address, then **Share**
    * iOS 26: tap the button with three dots, to the right of the address, then **Share**

![the button to tap in Safari: the Share button if you see it, or the menu button on iOS 27 or iOS 26](img/xcode-cloud-share.png){width="750"}
{align="center"}

A list opens, but the shortcut is usually not in the part you see first:

1. Tap **View More**, at the lower right
    * If you do not see it, go to the next step
1. Scroll all the way to the bottom
1. Tap **Set Up Loop Builds**, which is often the last item in the list

If it is not there, [add the shortcut](#add-the-shortcut) first.

![the bottom of the Share list, with a red ring around the last item, Set Up Loop Builds](img/xcode-cloud-share-list.png){width="350"}
{align="center"}

### Connect *GitHub*

After you tap **Connect GitHub** in the form, you go through a few pages at *GitHub*:

1. Tap **Authorize**
1. If you see a list of accounts, tap the one that has your `LoopWorkspace` fork
1. Choose **Only select repositories**
1. Tap **Select repositories** and choose `LoopWorkspace`
    * This is the name of your copy of the *Loop* code at *GitHub*, not the name of your app
    * *GitHub* uses the word repository for a place where code is stored
1. Check that your screen looks like the picture, then tap **Install**

![GitHub page with Only select repositories chosen and LoopWorkspace in the list](img/xcode-cloud-github.png){width="350"}
{align="center"}

When you see "Xcode Cloud has been successfully connected", go back to the form with Safari's tabs button (two squares, at the bottom right). If you see a button with three dots there instead, tap it, then **All Tabs**. Do not use the back button. If the form is gone, [run the shortcut](#find-share-in-safari) again; *GitHub* stays connected.

### *GitHub* Is Already Connected

If *Xcode* Cloud is already connected for another app, you see a settings page after you tap **Connect GitHub**. Scroll down to **Repository access**, add `LoopWorkspace`, keep what is already there, and tap **Save**.

### Check Before You Set Up

On App Store Connect, tap **Check** in the form. When everything is ready, it looks like this.

![the setup form after Check, showing that everything needed is there](img/xcode-cloud-check.png){width="350"}
{align="center"}

### Start Your First Build

When Check shows that everything is ready, finish in the same form on your iPhone:

1. Tap **Set up Xcode Cloud** and wait for **Done**
    * If this is your first *Loop* app, the button is called **Create a new app and set up Xcode Cloud**
1. If you see **Add me to TestFlight**, tap it
    * If *Apple* refuses, the form tells you how to do it by hand
1. Decide if you want to keep automatic builds, which the form calls automatic updates; they are normally on after a new setup
    * See [Choose Automatic Builds](#choose-automatic-builds)
1. Tap **Start a build**

*Apple* now builds the app.

#### Choose Automatic Builds

The form also has a button for [automatic builds](xcode-cloud-update.md#automatic-builds){: target="_blank" }, which it calls automatic updates. When they are on, *Apple* builds a new version of the *Loop* app every Sunday. This is a new feature, being tested for the *Loop* app only, and you can change it at any time.

The button goes away after you tap another one, so tap **Check** to see it again. Its name tells you what you have now:

| The button says | Automatic builds are | What to do |
|---|---|---|
| **Turn off automatic updates** | On | Leave it alone to keep them on |
| **Turn on automatic updates** | Off | Tap it if you want them |

If you do not see either button, read what the form says about automatic builds. When you finish, you can close the form.

If you built with a browser before, turn off your *GitHub* build now. See [Stop Building](../browser/automatic.md#stop-building){: target="_blank" }.

### Watch the Build

You do not need to watch the build, but you can see how far it is.

!!! tip "You Can Also Use a Computer"
    The steps below are for your phone. You can also use a browser on your computer: open [App Store Connect](https://appstoreconnect.apple.com/apps){: target="_blank" } and click **Xcode Cloud** at the top of the page.

On your phone:

1. In Safari, open [App Store Connect](https://appstoreconnect.apple.com/apps){: target="_blank" }
    * Do not open your *Loop* app there
1. Tap the menu with two bars at the upper left, then **Xcode Cloud**
1. Under your app, you see the newest build and whether it is in progress or has succeeded

![the Xcode Cloud page in App Store Connect: a Loop build in progress, and a LoopFollow build that succeeded](img/xcode-cloud-watch-build.png){width="350"}
{align="center"}

If your new build is not there, it has not started. On your iPhone, [run the shortcut](#find-share-in-safari) again, tap **Check**, then **Start a build**.

## Install the App with *TestFlight*

*TestFlight* is *Apple*'s app for installing apps that are not in the App Store. If you do not have it on your phone, get it from the App Store.

After you tap **Start a build**, a build takes 15 to 40 minutes. Then it appears in the *TestFlight* app on your phone. Install it when you are ready.

If the build does not appear, see [The Build Is Not in TestFlight](xcode-cloud-errors.md#the-build-is-not-in-testflight){: target="_blank" }.

### Accept the Invitation

Is this your first build? *Apple* emails you an invitation to test the *Loop* app. Open that email on your iPhone and accept the invitation, or the app does not appear in *TestFlight*.

### Install over the App You Have

If the *Loop* app is already on your phone, do not delete it. *TestFlight* warns you that you might lose data. Tap **Install** again to continue. Your settings and history are kept, and your pump and CGM stay connected.

### Turn Off Automatic Updates

After you install the app, open its page in *TestFlight* and turn off **Automatic Updates**. Then a new build is installed only when you choose, not while you are busy or asleep. Do this on every phone that gets your builds.

### The Newest Build Does Not Show

Close the *TestFlight* app completely and open it again, so it looks for new builds. If you still do not see the newest build, open the app's page in *TestFlight* and tap **Versions & Build Groups**.

*TestFlight* shows the highest version first. This matters only if you use both the released version (`main`) and the development version (`dev`). If you change from the `dev` branch back to `main`, your new build has a lower version, so you find it under **Versions & Build Groups**.

### Install on a Child's Phone

Children cannot use *TestFlight* with their own *Apple* Account. An adult signs in on the child's phone, only under Media & Purchases, and installs the app. Follow the steps in [*TestFlight* for a Child](../browser/phone-install.md#testflight-for-a-child){: target="_blank" }; they are the same for *Xcode* Cloud.

### Install on Another Phone or a Watch

* **Another phone with your *Apple* Account**: open *TestFlight* on that phone and install the app
* **Another adult's phone**: add that person to your [App Store Connect user list](../browser/tf-users.md#your-app-store-connect-user-list){: target="_blank" }, then to your [*TestFlight* group](../browser/tf-users.md#configure-testflight-group-for-the-app){: target="_blank" }
* ***Apple* Watch**: install the app on your phone first, then use the Watch app on your phone to install it on the watch

## Next Step

* If you are new to *Loop*, continue with [Set Up](../setup/overview.md){: target="_blank" } the app
* Read how [automatic builds](xcode-cloud-update.md#automatic-builds){: target="_blank" } work, and put a reminder in your calendar to install a new build from *TestFlight* onto your phone every month
