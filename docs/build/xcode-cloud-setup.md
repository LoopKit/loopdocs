## Set Up *Xcode* Cloud

Before you start, read [Know This Before You Start](xcode-cloud.md#know-this-before-you-start){: target="_blank" }.

## Choose Your Guide

The steps to set up *Xcode* Cloud are on a separate web page, called the setup guide. You open it on your iPhone and follow it from top to bottom. There are two setup guides, and each one has its own shortcut, a small tool that runs on your iPhone and does much of the work. Use the guide that fits you:

* [Never Built *Loop*](#never-built-loop)
* [Have Built *Loop* with Browser Build](#have-built-loop-with-browser-build)

Keep this page open while you follow the setup guide. [Help with the Steps](#help-with-the-steps) covers the places where testers got stuck. If something goes wrong, see [Errors with *Xcode* Cloud](xcode-cloud-errors.md){: target="_blank" }.

### Never Built *Loop*

This is for you if you have never built the *Loop* app, or you do not have a `LoopWorkspace` fork at *GitHub*. A fork is your own copy of the *Loop* code.

1. Get a paid [*Apple Developer* account](../intro/apple-developer.md){: target="_blank" }; *Apple* can take a few days to approve it
1. Get a free [*GitHub* account](../browser/secrets.md#new-github-account){: target="_blank" }
1. On your iPhone, open *LoopDocs* in the Safari browser and find this page
    * Type `loopdocs.org` in Safari to open *LoopDocs*
    * In the menu, choose **Build**, then **Build with Xcode Cloud**, then **Set Up Xcode Cloud**
1. Tap this link on your iPhone to open the setup guide, then follow its steps: [Build Loop for the first time](https://loopkit.github.io/xcode-cloud-setup/new/){: target="_blank" }
    * Choose `main` when it asks which version to build

### Have Built *Loop* with Browser Build

This is for you if you have a `LoopWorkspace` fork in your *GitHub* account.

1. In the *TestFlight* app, open your *Loop* app and turn off **Automatic Updates**
    * Do this on every phone that gets your builds
1. Sign in to [App Store Connect](https://appstoreconnect.apple.com){: target="_blank" }, open **Business**, and accept any agreement that is waiting, or you may be stopped later
1. On your iPhone, open *LoopDocs* in the Safari browser and find this page
    * Type `loopdocs.org` in Safari to open *LoopDocs*
    * In the menu, choose **Build**, then **Build with Xcode Cloud**, then **Set Up Xcode Cloud**
1. Tap this link on your iPhone to open the setup guide, then follow its steps: [Build Loop with Xcode Cloud](https://loopkit.github.io/xcode-cloud-setup/){: target="_blank" }

### Use a Larger Screen

Is the text on your iPhone hard to read? Open your setup guide on an iPad or a computer too, and read the steps there:

* Never built *Loop*: [Build Loop for the first time](https://loopkit.github.io/xcode-cloud-setup/new/){: target="_blank" }
* Have built *Loop* with Browser Build: [Build Loop with Xcode Cloud](https://loopkit.github.io/xcode-cloud-setup/){: target="_blank" }

**Read on the larger screen, but do the steps on your iPhone.** Open every link and tap every button in Safari on your iPhone.

* To make the text larger on a computer, hold Ctrl (Command on a *Mac*) and press the plus key
* To make the text larger on an iPad, open the menu beside the address in Safari and tap the larger letter A

If you have built the *Loop* app with Browser Build, you can also do the setup on a computer. At the bottom of [Build Loop with Xcode Cloud](https://loopkit.github.io/xcode-cloud-setup/){: target="_blank" }, open "No iPhone handy, or the shortcut doesn't work?". Use the shortcut on your iPhone if you can, because it checks that your fork is ready.

## Help with the Steps

Start with the setup guide, the web page you opened from [Never Built *Loop*](#never-built-loop) or [Have Built *Loop* with Browser Build](#have-built-loop-with-browser-build). This section is extra help for some of its steps. You do not need to read it first; come back here if you get stuck.

Some steps mention the form. The form opens in Safari when you run the shortcut, and it has buttons such as **Check** and **Start a build**.

### Find Share in Safari

The setup guide asks you to tap Share. In Safari, look at the bottom of the screen for the Share button: a square with an arrow pointing up.

* **If you see it**, tap it
* **If you do not see it**, it is in a menu, which the setup guide calls the "menu button beside the address":
    * iOS 27: tap the button with lines, to the left of the address, then **Share**
    * iOS 26: tap the button with three dots, to the right of the address, then **Share**

![the button to tap in Safari: the Share button if you see it, or the menu button on iOS 27 or iOS 26](img/xcode-cloud-share.png){width="750"}
{align="center"}

A list opens. Tap **Set Up New Loop** or **Set Up Loop Builds**. If you do not see it, tap **View More** and scroll to the bottom. If it is still not there, [add the shortcut](#add-the-shortcut) first.

### Add the Shortcut

After you tap Download in the setup guide, it can look as if nothing happened. You do not need to tap it again. Open the Files app, then Downloads, and tap the file. It is called **Set Up New Loop** or **Set Up Loop Builds**.

After you tap Add Shortcut, you may see a list of actions. Tap **Done** and do not change anything.

When the setup guide sends you to App Store Connect, stay on the Apps page while you run the shortcut. Do not open your *Loop* app there.

### Connect *GitHub*

After you tap **Connect GitHub** in the form, you go through a few pages at *GitHub*:

1. Tap **Authorize**
1. If you see a list of accounts, tap the one that has your `LoopWorkspace` fork
1. Choose **Only select repositories**
1. Tap **Select repositories** and choose `LoopWorkspace`
    * This is the name at *GitHub*, not the name of your app
1. Check that your screen looks like the picture, then tap **Install**

![GitHub page with Only select repositories chosen and LoopWorkspace in the list](img/xcode-cloud-github.png){width="350"}
{align="center"}

When you see "Xcode Cloud has been successfully connected", go back to the form with Safari's tabs button (two squares, at the bottom right). If you see a button with three dots there instead, tap it, then **All Tabs**. Do not use the back button. If the form is gone, run the shortcut again; *GitHub* stays connected.

### *GitHub* Is Already Connected

If *Xcode* Cloud is already connected for another app, you see a settings page after you tap **Connect GitHub**. Scroll down to **Repository access**, add `LoopWorkspace`, keep what is already there, and tap **Save**.

### Check Before You Set Up

On App Store Connect, tap **Check** in the form. When everything is ready, it looks like this.

![the setup form after Check, showing that everything needed is there](img/xcode-cloud-check.png){width="350"}
{align="center"}

### Start Your First Build

When Check shows that everything is ready, finish in the same form:

1. Tap **Set up Xcode Cloud** and wait for **Done**
1. If you see **Add me to TestFlight**, tap it
    * If *Apple* refuses, the form tells you how to do it by hand
1. Tap **Start a build**

*Apple* now builds the app. You can close the form.

If you built with a browser before, go back to the last step of the setup guide and turn off your *GitHub* build.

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

If your new build is not there, it has not started. Run the shortcut again, tap **Check**, then **Start a build**.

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

Quit the *TestFlight* app and restart it. This forces it to refresh, so the new build can appear. If you still do not see the newest build, open the app's page in *TestFlight* and tap **Versions & Build Groups**.

*TestFlight* shows the highest version first. If you change from the `dev` branch back to `main`, your new build has a lower version, so you find it under **Versions & Build Groups**.

### Install on a Child's Phone

Children cannot use *TestFlight* with their own *Apple* Account. An adult signs in on the child's phone, only under Media & Purchases, and installs the app. Follow the steps in [*TestFlight* for a Child](../browser/phone-install.md#testflight-for-a-child){: target="_blank" }; they are the same for *Xcode* Cloud.

### Install on Another Phone or a Watch

* **Another phone with your *Apple* Account**: open *TestFlight* on that phone and install the app
* **Another adult's phone**: add that person to your [App Store Connect user list](../browser/tf-users.md#your-app-store-connect-user-list){: target="_blank" }, then to your [*TestFlight* group](../browser/tf-users.md#configure-testflight-group-for-the-app){: target="_blank" }
* ***Apple* Watch**: install the app on your phone first, then use the Watch app on your phone to install it on the watch

## Next Step

* If you are new to *Loop*, continue with [Set Up](../setup/overview.md){: target="_blank" } the app
* Put a reminder in your calendar to [build again](xcode-cloud-update.md#build-again){: target="_blank" } every month
