## Build with *Xcode* Cloud

*Apple* can build the *Loop* app from your copy of *Loop* at *GitHub* and send it to *TestFlight*. You do the setup once, on your iPhone. You do not need a Mac. It is included with a paid *Apple Developer* account.

!!! warning "This Method Is New, December 2026"
    Only a few people have used it so far, and the steps may change. The setup uses parts of *Apple*'s websites that *Apple* has not published, so it could stop working. If you get stuck, [ask for help](../intro/loopdocs-how-to.md#how-to-find-help){: target="_blank" }.

## Know This Before You Start

!!! warning "Did You Build with *Xcode* Cloud in December 2026?"
    The first apps built with *Xcode* Cloud do not show when they expire, and do not warn you before they stop working. This should be fixed soon. After the fix is released, [build again](#build-again) and install the new build.

    To check your app, open the *Loop* app, tap Settings and scroll to the bottom. If you do not see TestFlight Expiration, your app does not have the fix yet. Until it does, look in the *TestFlight* app to see how many days are left.

* **The app expires 90 days after it was built.** Put a reminder in your calendar to build again every month
* **You may have to add each build to your *TestFlight* group.** Until it is in the group, it does not show up on your phone. See [Add the Build to Your TestFlight Group](#add-the-build-to-your-testflight-group)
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

## Add the Build to Your TestFlight Group

A build takes 15 to 30 minutes. The form says the app then appears in *TestFlight*. In our tests, **each build had to be added to a group first**. If a new build is not in the *TestFlight* app on your phone, do this:

1. Open [App Store Connect / Apps](https://appstoreconnect.apple.com/apps){: target="_blank" } and select your *Loop* app
1. Select the **TestFlight** tab. When the build is done, it says Ready to Test, and its place under Groups is empty

    ![App Store Connect, TestFlight tab: the new build 370 has no group](img/xcode-cloud-testflight-group.png){width="700"}
    {align="center"}

1. In the list on the left, under **Internal Testing**, select your group
1. Next to **Builds**, click the plus button and add the new build

After a few minutes, the build is in the *TestFlight* app on your phone. Install it when you are ready. Everyone in the group is offered the build.

## Build Again

Build once a month, and when there is a new version:

1. In your fork at *GitHub*, tap **Sync fork**, then **Update branch**
1. In Safari, open App Store Connect, run the shortcut, tap **Check**, then **Start a build**
1. [Add the build to your TestFlight group](#add-the-build-to-your-testflight-group)
1. Install it, and set your next reminder

!!! info "*Loop* 4"
    To build the `dev` branch, choose `dev` when the shortcut asks. You do not need to set up *Xcode* Cloud a second time. Read [Loop Development](../version/development.md){: target="_blank" } first.
