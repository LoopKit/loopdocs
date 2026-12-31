## Errors with *Xcode* Cloud

Find your problem below. If it is not here, or the answer does not help, [ask for help](../intro/loopdocs-how-to.md#how-to-find-help){: target="_blank" }. Say which step you are on and what the message says.

## Problems with the Shortcut

### The Shortcut Is Not in the Share List

In Safari on your iPhone, tap **View More** if you see it, and scroll to the bottom. If the shortcut is not there, it has not been added yet. See [Add the Shortcut](xcode-cloud-setup.md#add-the-shortcut){: target="_blank" }.

### Could Not Run "Run JavaScript on Web Page"

![the message: this shortcut cannot be run because this action is a scripting action](img/xcode-cloud-scripts-error.png){width="450"}
{align="center"}

One setting on your iPhone is still off. Open the Settings app and tap **Apps**, then **Shortcuts**, then **Advanced**. Turn on **Allow Running Scripts**, then [run the shortcut](xcode-cloud-setup.md#find-share-in-safari){: target="_blank" } again. See [Allow Running Scripts](xcode-cloud-setup.md#allow-running-scripts){: target="_blank" }.

### This Shortcut Works Only from Safari

You started the shortcut from the Shortcuts app instead of from Safari. Nothing is wrong. Tap **OK**, open [App Store Connect](https://appstoreconnect.apple.com/apps){: target="_blank" } in Safari on your iPhone, and run the shortcut from the Share list. See [Find Share in Safari](xcode-cloud-setup.md#find-share-in-safari){: target="_blank" }.

### The Form Does Not Match the Guide

You may have an old shortcut. See [Replace an Old Shortcut](xcode-cloud-update.md#replace-an-old-shortcut){: target="_blank" }.

## Problems with the Form

### The Form Is Gone

On your iPhone, open App Store Connect in Safari and [run the shortcut](xcode-cloud-setup.md#find-share-in-safari){: target="_blank" } again. If you had already connected *GitHub*, it stays connected.

### Stopped: Returned Response Is Null

![the form with a red message that starts with Stopped and ends with Returned response is null](img/xcode-cloud-no-answer.png){width="350"}
{align="center"}

You may see a red message that starts with "Stopped" and ends with "Returned response is null". The long codes in the middle are different for everyone, so they are grey in this picture.

It means the form sent a request to *Apple* and got no answer. The message does not mean that something is wrong with your setup or your *Loop* app.

If you had tapped **Start a build**, the build may have started anyway, so look before you try again:

1. See if your build is on the *Xcode* Cloud page, as shown in [Watch the Build](xcode-cloud-setup.md#watch-the-build){: target="_blank" }
1. If it is there, let it finish
1. If it is not there, reload the App Store Connect page in Safari on your iPhone
1. [Run the shortcut](xcode-cloud-setup.md#find-share-in-safari){: target="_blank" } again, tap **Check**, then **Start a build**

You may need to try more than once.

### Your Fork Has No Build Script

The form did not find the file it needs in your fork. Look at these in order:

1. Check that your *GitHub* username and the branch are right in the form
1. In your fork at *GitHub*, tap **Sync fork**, then **Update branch**, because your copy of *Loop* may be too old
1. If you chose `dev`, check that your fork has a `dev` branch; if you copied only the `main` branch when you made your fork, see how to [add the `dev` branch](../browser/build-dev-browser.md#check-current-branch){: target="_blank" }
    * Follow the steps with pictures until you tap **Create branch**, then come back here; the rest of that page is for Browser Build

Then [run the shortcut](xcode-cloud-setup.md#find-share-in-safari){: target="_blank" } again on your iPhone.

### Check Cannot Look Up Your Last Build Number

The form may ask you to type the highest build number shown in *TestFlight*. Tap **Check** again first, because it may find the number the second time. If it asks again, open the *Loop* app's page in *TestFlight*, find the highest number in parentheses after the version, and type that number. If there is no build yet, type 0.

## Problems with the Build

### The Build Is Not in *TestFlight*

A build takes 15 to 40 minutes, so wait that long first.

**Is this your first build?** Open the invitation email from *Apple* on your iPhone and accept it. The *Loop* app does not appear in *TestFlight* until you do.

**Did you download the shortcut a while ago?** You may have an old one. Shortcuts downloaded before December 29, 2026 did not send builds to your *TestFlight* group.

1. [Replace the old shortcut](xcode-cloud-update.md#replace-an-old-shortcut){: target="_blank" }
1. **On your iPhone**, open App Store Connect in Safari, [run the new shortcut](xcode-cloud-setup.md#find-share-in-safari){: target="_blank" } and tap **Check**
1. Tap **Send builds to my TestFlight group** (you only do this once)
1. Tap **Start a build**
    * Sending builds to your group does not start one

This works for the builds you start from then on. To get a build you already made, [add it by hand](#add-a-build-by-hand).

### Add a Build by Hand

Do this for a build you made with an old shortcut, or if the form says it could not send builds to your group. That can happen if you have more than one group.

1. Open [App Store Connect / Apps](https://appstoreconnect.apple.com/apps){: target="_blank" } and select your *Loop* app
1. Select the **TestFlight** tab
    * When the build is done, it says Ready to Test, and its place under Groups is empty

    ![App Store Connect, TestFlight tab: the new build 370 has no group](img/xcode-cloud-testflight-group.png){width="700"}
    {align="center"}

1. In the list on the left, under **Internal Testing**, select your group
1. Next to **Builds**, click the plus button and add the new build

After a few minutes, the build is in the *TestFlight* app on your phone.

### The Build Failed Because of a Customization

This can happen only if you added customizations to your *Loop* app. If one of them cannot be downloaded, or does not fit the version you are building, the build stops. You do not get an app without it. The app on your phone keeps working until it expires.

1. Open the failed build on the *Xcode* Cloud page, as shown in [Watch the Build](xcode-cloud-setup.md#watch-the-build){: target="_blank" }, and look in its log for the customization that failed
1. In your fork at *GitHub*, update or remove that customization
    * It is in the `build_loop.yml` file or in the `patches` folder
1. [Build again](xcode-cloud-update.md#build-again){: target="_blank" }

If the log does not name a customization, a line in `build_loop.yml` may start in the wrong column. See [Add Personal Customizations to build_loop.yml](../browser/edit-browser.md#add-personal-customizations-to-build_loopyml){: target="_blank" }.

### *TestFlight* Refuses the Build Number

This can happen if you build with *Xcode* Cloud and with a browser. Two builds can get the same number, and *TestFlight* refuses the second one. Use only one method. To turn off the *GitHub* build, see [Stop Building](../browser/automatic.md#stop-building){: target="_blank" }.

### *Apple* Says the Build Has Issues

*Apple* may email you that the build "has one or more issues". You can ignore that email if it is about Macs with Apple silicon and Apple Vision Pro. The *Loop* app is not made for those devices, and it works the same on your iPhone.

## Problems with the App

### The App Does Not Show When It Expires

This is fixed in v3.14.17, and in the `dev` branch for builds made after December 30, 2026. Older versions built with *Xcode* Cloud do not show when they expire, and do not warn you before they stop working. If you have one, [build again](xcode-cloud-update.md#build-again){: target="_blank" } and install the new build from *TestFlight* onto your phone.

To check your app, open the *Loop* app, tap Settings and scroll to the bottom. If you do not see TestFlight Expiration, your app does not have the fix yet. Until it does, look in the *TestFlight* app to see how many days are left.

### Your Customizations Are Missing

This is fixed in v3.14.18, and in the `dev` branch for builds made after December 30, 2026. Older versions built with *Xcode* Cloud used only the customizations in the [`patches` folder](../browser/edit-browser.md#how-to-use-the-patches-folder){: target="_blank" } of your fork. Those added by editing `build_loop.yml` were left out.

1. In your fork at *GitHub*, open `build_loop.yml` and remove any customization you no longer want
    * Some customizations change how the *Loop* app doses
1. [Build again](xcode-cloud-update.md#build-again){: target="_blank" } and install the new build from *TestFlight* onto your phone

If a customization is still missing, look at where you added it:

* **In `build_loop_auto.yml`**: this older file is not used, so move your customizations to `build_loop.yml`
* **In the `patches` folder**: open the file at *GitHub*; if it is a saved web page instead of a patch, it is ignored without a message, so replace it with the patch itself
