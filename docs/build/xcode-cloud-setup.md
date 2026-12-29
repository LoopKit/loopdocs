## Set Up *Xcode* Cloud

Before you start, read [Know This Before You Start](xcode-cloud.md#know-this-before-you-start){: target="_blank" }.

Use the guide that fits you. Each one has its own shortcut.

**You have never built the *Loop* app**

1. Get a paid [*Apple Developer* account](../intro/apple-developer.md){: target="_blank" }; *Apple* can take a few days to approve it
1. Get a free [*GitHub* account](../browser/secrets.md#new-github-account){: target="_blank" }
1. Follow the steps in [Build Loop for the first time](https://loopkit.github.io/xcode-cloud-setup/new/){: target="_blank" }, and choose `main` when it asks which version to build

**You build with a browser, and the *Loop* app is in your *TestFlight* app**

1. In the *TestFlight* app, open your *Loop* app and turn off **Automatic Updates**
    * Do this on every phone that gets your builds
1. Sign in to [App Store Connect](https://appstoreconnect.apple.com){: target="_blank" }, open **Business**, and accept any agreement that is waiting, or you may be stopped later
1. Follow the steps in [Build Loop with Xcode Cloud](https://loopkit.github.io/xcode-cloud-setup/){: target="_blank" }

Keep this page open too. The sections below help with steps where testers got stuck. If something goes wrong, see [Errors with *Xcode* Cloud](xcode-cloud-errors.md){: target="_blank" }.

!!! tip "Is the Text on Your iPhone Hard to Read?"
    You can read a copy of the steps on an iPad or a computer while you do them on your iPhone. Open [Steps for a Larger Screen](xcode-cloud-steps.md){: target="_blank" } on the iPad or computer. It is only a guide: you must open the links on your iPhone.

### Find Share in Safari

The guide asks you to tap Share. In Safari, look at the bottom of the screen for the Share button: a square with an arrow pointing up.

* **If you see it**, tap it
* **If you do not see it**, it is in a menu, which the guide calls the "menu button beside the address":
    * iOS 27: tap the button with lines, to the left of the address, then **Share**
    * iOS 26: tap the button with three dots, to the right of the address, then **Share**

![the button to tap in Safari: the Share button if you see it, or the menu button on iOS 27 or iOS 26](img/xcode-cloud-share.png){width="750"}
{align="center"}

A list opens. Tap **Set Up New Loop** or **Set Up Loop Builds**. If you do not see it, tap **View More** and scroll to the bottom. If it is still not there, [add the shortcut](#add-the-shortcut) first.

### Add the Shortcut

After you tap Download, it can look as if nothing happened. You do not need to tap it again. Open the Files app, then Downloads, and tap the file. It is called **Set Up New Loop** or **Set Up Loop Builds**.

After you tap Add Shortcut, you may see a list of actions. Tap **Done** and do not change anything.

When the guide sends you to App Store Connect, stay on the Apps page while you run the shortcut. Do not open your *Loop* app there.

### Connect *GitHub*

After you tap **Connect GitHub**, you go through a few pages at *GitHub*:

1. Tap **Authorize**
1. If you see a list of accounts, tap the one that has your `LoopWorkspace` fork
1. Choose **Only select repositories**
1. Tap **Select repositories** and choose `LoopWorkspace`
    * This is the name at *GitHub*, not the name of your app
1. Check that your screen looks like the picture, then tap **Install**

![GitHub page with Only select repositories chosen and LoopWorkspace in the list](img/xcode-cloud-github.png){width="350"}
{align="center"}

When you see "Xcode Cloud has been successfully connected", go back to the form with Safari's tabs button (two squares, at the bottom right). If you see a button with three dots there instead, tap it, then **All Tabs**. Do not use the back button. If the form is gone, run the shortcut again; *GitHub* stays connected.

If *Xcode* Cloud is already connected for another app, you see a settings page instead. Scroll down to **Repository access**, add `LoopWorkspace`, keep what is already there, and tap **Save**.

### Check Before You Set Up

On App Store Connect, tap **Check** in the form. When everything is ready, it looks like this. Then tap **Set up Xcode Cloud**.

![the setup form after Check, showing that everything needed is there](img/xcode-cloud-check.png){width="350"}
{align="center"}

## Find the Build in *TestFlight*

A build takes 15 to 40 minutes. Then it appears in the *TestFlight* app on your phone. Install it when you are ready.

**Is this your first build?** *Apple* emails you an invitation to test the *Loop* app. Open that email on your iPhone and accept the invitation, or the app does not appear in *TestFlight*.

If the build does not appear, see [The Build Is Not in TestFlight](xcode-cloud-errors.md#the-build-is-not-in-testflight){: target="_blank" }.

## Next Step

* If you are new to *Loop*, continue with [Set Up](../setup/overview.md){: target="_blank" } the app
* Put a reminder in your calendar to [build again](xcode-cloud-update.md#build-again){: target="_blank" } every month
