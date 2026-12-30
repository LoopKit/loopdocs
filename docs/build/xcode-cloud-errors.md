## Errors with *Xcode* Cloud

Find your problem below. If it is not here, or the answer does not help, [ask for help](../intro/loopdocs-how-to.md#how-to-find-help){: target="_blank" }. Say which step you are on and what the message says.

## Problems with the Shortcut

### The Shortcut Is Not in the Share List

Tap **View More** if you see it, and scroll to the bottom. If the shortcut is not there, it has not been added yet. See [Add the Shortcut](xcode-cloud-setup.md#add-the-shortcut){: target="_blank" }.

### The Form Does Not Match the Guide

You may have an old shortcut. See [Replace an Old Shortcut](xcode-cloud-update.md#replace-an-old-shortcut){: target="_blank" }.

## Problems with the Form

### The Form Is Gone

Run the shortcut again on App Store Connect. If you had already connected *GitHub*, it stays connected.

### Your Fork Has No Build Script

Your copy of *Loop* is too old. In your fork at *GitHub*, tap **Sync fork**, then **Update branch**. Then run the shortcut again.

### Check Cannot Look Something Up

Tap **Check** again before you type a number yourself.

## Problems with the Build

### The Build Is Not in *TestFlight*

A build takes 15 to 40 minutes, so wait that long first.

**Is this your first build?** Open the invitation email from *Apple* on your iPhone and accept it. The *Loop* app does not appear in *TestFlight* until you do.

**Did you download the shortcut a while ago?** You may have an old one. Shortcuts downloaded before December 29, 2026 did not send builds to your *TestFlight* group.

1. [Replace the old shortcut](xcode-cloud-update.md#replace-an-old-shortcut){: target="_blank" }
1. Run the new shortcut on App Store Connect and tap **Check**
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

If a file in the `patches` folder of your fork does not fit the version you are building, the build stops. Remove that file from the folder, or replace it with one for this version, and build again.

### *TestFlight* Refuses the Build Number

This can happen if you build with *Xcode* Cloud and with a browser. Two builds can get the same number, and *TestFlight* refuses the second one. Use only one method. The last step in the [setup guide](https://loopkit.github.io/xcode-cloud-setup/){: target="_blank" } tells you how to turn off the *GitHub* build.

### *Apple* Says the Build Has Issues

*Apple* may email you that the build "has one or more issues". You can ignore that email if it is about Macs with Apple silicon and Apple Vision Pro. The *Loop* app is not made for those devices, and it works the same on your iPhone.

## Problems with the App

### The App Does Not Show When It Expires

This is fixed in v3.14.17. Older versions built with *Xcode* Cloud do not show when they expire, and do not warn you before they stop working. If you have one, [build again](xcode-cloud-update.md#build-again){: target="_blank" } and install the new build. The `dev` branch does not have the fix yet.

To check your app, open the *Loop* app, tap Settings and scroll to the bottom. If you do not see TestFlight Expiration, your app does not have the fix yet. Until it does, look in the *TestFlight* app to see how many days are left.

### Your Customizations Are Missing

For now, *Xcode* Cloud uses only customizations in the [`patches` folder](../browser/edit-browser.md#how-to-use-the-patches-folder){: target="_blank" } of your fork. Those added by editing `build_loop.yml` are left out. Developers are working to improve this.
