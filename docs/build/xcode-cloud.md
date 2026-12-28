## Build with *Xcode* Cloud

*Apple* can build the *Loop* app from your copy of *Loop* at *GitHub* and send it to *TestFlight*. You do the setup once, on your iPhone. You do not need a Mac. It is included with a paid *Apple Developer* account.

!!! warning "This Method Is New, December 2026"
    Only a few people have used it so far, and the steps may change. The setup uses parts of *Apple*'s websites that *Apple* has not published, so it could stop working. If you get stuck, [ask for help](../intro/loopdocs-how-to.md#how-to-find-help){: target="_blank" }.

## Know This Before You Start

!!! warning "Did You Build with *Xcode* Cloud in December 2026?"
    The first apps built with *Xcode* Cloud do not show when they expire, and do not warn you before they stop working. This should be fixed soon. After the fix is released, [build again](#build-again) and install the new build.

    To check your app, open the *Loop* app, tap Settings and scroll to the bottom. If you do not see TestFlight Expiration, your app does not have the fix yet. Until it does, look in the *TestFlight* app to see how many days are left.

* **The app expires 90 days after it was built.** Put a reminder in your calendar to build again every month
* **Each build goes to everyone in your *TestFlight* group.** A phone with Automatic Updates turned on can install it without asking. Turn that off in the *TestFlight* app on every phone that gets your builds
* **No build starts by itself.** You update your fork and start each build
* **Customizations may be left out.** Only those in the [`patches` folder](../browser/edit-browser.md#how-to-use-the-patches-folder){: target="_blank" } of your fork are used. If you added customizations by editing `build_loop.yml`, your app is built without them, and nothing tells you. This can change how the *Loop* app doses
* **If you already build with a browser, do not keep using both methods.** Two builds could get the same number, and *TestFlight* refuses the second one. The setup guide tells you how to turn off the *GitHub* build

If you already use the *Loop* app, install over it. Do not delete the app first. Your settings and history are kept, and your pump and CGM stay connected.

## Set Up *Xcode* Cloud

Use the guide that fits you. Each one has its own shortcut.

**You have never built the *Loop* app**

1. Get a paid [*Apple Developer* account](../intro/apple-developer.md){: target="_blank" }. *Apple* can take a few days to approve it
1. Get a free [*GitHub* account](../browser/secrets.md#new-github-account){: target="_blank" }
1. Follow the steps in [Build Loop for the first time](https://loopkit.github.io/xcode-cloud-setup/new/){: target="_blank" }. Choose `main` when it asks which version to build

**You build with a browser, and the *Loop* app is in your *TestFlight* app**

1. In the *TestFlight* app, open your *Loop* app and turn off **Automatic Updates**. Do this on every phone that gets your builds
1. Sign in to [App Store Connect](https://appstoreconnect.apple.com){: target="_blank" }, open **Business**, and accept any agreement that is waiting. Otherwise you may be stopped later
1. Follow the steps in [Build Loop with Xcode Cloud](https://loopkit.github.io/xcode-cloud-setup/){: target="_blank" }

Keep this page open too. The sections below help with steps where testers got stuck.

### Find Share in Safari

The guide asks you to tap Share. Where it is depends on your iPhone software:

![where to find Share in Safari, on older and newer iPhone software](img/xcode-cloud-share.png){width="750"}
{align="center"}

The button on the right is also the "menu button beside the address" in the guide.

### Add the Shortcut

* After you tap Download, it can look as if nothing happened. You do not need to tap it again. Open the Files app, then Downloads, and tap the file. It is called **Set Up New Loop** or **Set Up Loop Builds**
* After you tap Add Shortcut, you may see a list of actions. Tap **Done** and do not change anything
* When the guide sends you to App Store Connect, stay on the Apps page while you run the shortcut. Do not open your *Loop* app there

### Replace an Old Shortcut

The shortcut on your iPhone does not update itself. When the setup guide changes, you need to delete the old shortcut and download the new one. Do this when an announcement tells you to, or when the form does not match the guide.

Deleting the shortcut is safe. It does not change your *Loop* app, your builds, or what you set up at *Apple* and *GitHub*.

1. Open the Shortcuts app and find **Set Up Loop Builds** or **Set Up New Loop**
1. Touch and hold the shortcut, tap **Delete**, then tap **Delete Shortcut**
1. Open the Files app, then Downloads. Delete any file with the same name, so you do not add the old shortcut again by mistake
1. Open the guide you used before and follow only its step called "Add the shortcut":
    * You build with a browser, or did before: [Build Loop with Xcode Cloud](https://loopkit.github.io/xcode-cloud-setup/){: target="_blank" }
    * You had never built the *Loop* app: [Build Loop for the first time](https://loopkit.github.io/xcode-cloud-setup/new/){: target="_blank" }
1. Open [App Store Connect](https://appstoreconnect.apple.com/apps){: target="_blank" } in Safari, run the new shortcut and tap **Check**. Read what the form says before you start a build

If you use the same *Apple* Account on an iPad or another iPhone, the old shortcut is deleted there too.

### Connect *GitHub*

After you tap **Connect GitHub**, you go through a few pages at *GitHub*:

1. Tap **Authorize**
1. If you see a list of accounts, tap the one that has your `LoopWorkspace` fork
1. Choose **Only select repositories**. Tap **Select repositories** and choose `LoopWorkspace`. This is the name at *GitHub*, not the name of your app
1. Check that your screen looks like the picture, then tap **Install**

![GitHub page with Only select repositories chosen and LoopWorkspace in the list](img/xcode-cloud-github.png){width="350"}
{align="center"}

When you see "Xcode Cloud has been successfully connected", go back to the form with Safari's tabs button (two squares, at the bottom right). Do not use the back button. If the form is gone, run the shortcut again; *GitHub* stays connected.

If *Xcode* Cloud is already connected for another app, you see a settings page instead. Scroll down to **Repository access**, add `LoopWorkspace`, keep what is already there, and tap **Save**.

### Check Before You Set Up

On App Store Connect, tap **Check** in the form. When everything is ready, it looks like this. Then tap **Set up Xcode Cloud**.

![the setup form after Check, showing that everything needed is there](img/xcode-cloud-check.png){width="350"}
{align="center"}

If Check cannot look something up, tap **Check** again before you type a number yourself.

## Find the Build in *TestFlight*

A build takes 15 to 30 minutes. Then it appears in the *TestFlight* app on your phone. Install it when you are ready.

!!! warning "Is the Build Not in *TestFlight*?"
    You probably have an old shortcut. Shortcuts downloaded before December 29, 2026 did not send builds to your *TestFlight* group.

    1. [Replace the old shortcut](#replace-an-old-shortcut)
    1. Run the new shortcut on App Store Connect and tap **Check**
    1. Tap **Send builds to my TestFlight group**. You only do this once

    This works for the builds you start from then on. To get a build you already made, [add it by hand](#add-a-build-by-hand).

### Add a Build by Hand

Do this for a build you made with an old shortcut, or if the form says it could not send builds to your group. That can happen if you have more than one group.

1. Open [App Store Connect / Apps](https://appstoreconnect.apple.com/apps){: target="_blank" } and select your *Loop* app
1. Select the **TestFlight** tab. When the build is done, it says Ready to Test, and its place under Groups is empty

    ![App Store Connect, TestFlight tab: the new build 370 has no group](img/xcode-cloud-testflight-group.png){width="700"}
    {align="center"}

1. In the list on the left, under **Internal Testing**, select your group
1. Next to **Builds**, click the plus button and add the new build

After a few minutes, the build is in the *TestFlight* app on your phone.

## Build Again

Build once a month, and when there is a new version:

1. In your fork at *GitHub*, tap **Sync fork**, then **Update branch**
1. In Safari, open App Store Connect, run the shortcut, tap **Check**, then **Start a build**
    * If the shortcut has changed since your last build, [replace the old shortcut](#replace-an-old-shortcut) first
1. Wait for the build to appear in the *TestFlight* app. If it does not, see [Find the Build in TestFlight](#find-the-build-in-testflight)
1. Install it, and set your next reminder

!!! info "*Loop* 4"
    To build the `dev` branch, choose `dev` when the shortcut asks. You do not need to set up *Xcode* Cloud a second time. Read [Loop Development](../version/development.md){: target="_blank" } first.
