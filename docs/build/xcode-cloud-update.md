## Update with *Xcode* Cloud

The app expires 90 days after it was built. With automatic builds, *Apple* builds the app for you every week. You still need to install a new build from *TestFlight* onto your phone before the old one expires.

These pages use the shortcut on your iPhone. If you set up with the bookmark on a computer, see [Use the Bookmark Again](xcode-cloud-computer.md#use-the-bookmark-again){: target="_blank" }.

## Automatic Builds

!!! info "For the *Loop* App Only, at This Time"
    Automatic builds are new and are being tested for the *Loop* app only. They are not available for other apps, such as *LoopFollow* and *Trio*. If you build one of those with *Xcode* Cloud, you start each build yourself.

You can turn automatic builds on or off at any time, with the form you open with the shortcut on your iPhone. The form calls them **automatic updates**. When they are on, *Apple* builds the latest version of the *Loop* app every Sunday and puts it in *TestFlight*. You do not need to update your fork at *GitHub*.

**Your fork at *GitHub* does not change.** It may say that it is behind, and that is normal. *Apple* adds the latest version to a temporary copy of your fork each time it builds.

**Put a reminder in your calendar to install a new build from *TestFlight* onto your phone every month.** Each build still expires after 90 days, and a build in *TestFlight* does not help until it is on your phone.

If *Apple* emails you that a build failed, there is no new version that week. The app on your phone keeps working until it expires. If you added customizations, one of them may be the reason; see [The Build Failed Because of a Customization](xcode-cloud-errors.md#the-build-failed-because-of-a-customization){: target="_blank" }. If the build fails again the next week, [ask for help](../intro/loopdocs-how-to.md#how-to-find-help){: target="_blank" }, so your app does not expire.

### Two Settings with the Same Name

| Where | What it does | What we suggest |
|---|---|---|
| **The form you open with the shortcut** | *Apple* builds a new version every Sunday | On |
| **The *TestFlight* app on each phone** | The phone installs each new version by itself | Off, so you choose when to install |

Check *TestFlight* on every phone that gets your builds. See [Turn Off Automatic Updates](xcode-cloud-setup.md#turn-off-automatic-updates){: target="_blank" }.

### Turn On Automatic Builds

Automatic builds are normally on after a new setup. If you set up *Xcode* Cloud before the feature was added, they are off until you turn them on. When you tap **Check**, the form tells you which you have. If they are off and you want them:

1. In your fork at *GitHub*, tap **Sync fork**, then **Update branch**
    * You can do this step on your iPhone or on a computer
    * You do not need to do this again while automatic builds are on
    * If you turn them off, sync your fork before each build
1. If your shortcut is an old one, [replace it](#replace-an-old-shortcut)
1. **On your iPhone**, in Safari, open [App Store Connect](https://appstoreconnect.apple.com/apps){: target="_blank" }
1. Tap **Share**, then **View More** if you see it, scroll all the way to the bottom, and tap **Set Up Loop Builds**
    * If you cannot find Share or the shortcut, see [Find Share in Safari](xcode-cloud-setup.md#find-share-in-safari){: target="_blank" }
1. Tap **Check**, then **Turn on automatic updates**
    * The form then says "Automatic updates are on"

![the form after Check, with the button Turn on automatic updates](img/xcode-cloud-automatic-updates.png){width="350"}
{align="center"}

This picture shows the `dev` branch. If you build the released version, yours says `main`.

When it worked, the form looks like this:

![the form says Automatic updates are on, and Apple builds the latest main every Sunday](img/xcode-cloud-automatic-updates-on.png){width="350"}
{align="center"}

If you do not see the button, read the text in the form. It says whether automatic builds are on or off. You can turn them off in the same form.

### Automatic Builds Follow One Branch

This matters only if you build both `main`, the released version, and `dev`, the development version. Most people build only `main` and can skip this.

The Sunday build is for the branch you had chosen when you turned on automatic builds. It stays that way, even if you later start a build of the other branch. A build you start by hand uses the latest version of the branch you choose.

You can [move the Sunday build to the other branch](#move-the-sunday-build-to-the-other-branch), or [give each branch its own Sunday build](#give-each-branch-its-own-sunday-build).

#### Move the Sunday Build to the Other Branch

1. If a build is running, let it finish first
1. **On your iPhone**, in Safari, open [App Store Connect](https://appstoreconnect.apple.com/apps){: target="_blank" }
1. Tap **Share**, then **View More** if you see it, scroll all the way to the bottom, and tap **Set Up Loop Builds**
    * If you cannot find Share or the shortcut, see [Find Share in Safari](xcode-cloud-setup.md#find-share-in-safari){: target="_blank" }
1. Choose the branch you want, and tap **Check**
1. Tap **Turn off automatic updates**
1. Tap **Check** again
    * You must tap **Check** before each change, because the buttons for automatic builds go away after you use one
1. Tap **Turn on automatic updates**
    * The form then says "Automatic updates are on" and names the branch you chose

The other branch no longer builds by itself. You can still start a build of either branch by hand.

#### Give Each Branch Its Own Sunday Build

Use this if some people get `main` and other people get `dev`. Each branch then has its own Sunday build and its own *TestFlight* groups.

!!! warning "One Phone, One *Loop* App"
    A phone can have only one *Loop* app. Put each person in a group for `main` or a group for `dev`, not both. If someone gets both, *TestFlight* can change their app to the other version by itself.

This was added on December 30, 2026, and we have not tested it. You need the newest shortcut, so [replace yours](#replace-an-old-shortcut) if you added it on that day or earlier.

1. In App Store Connect, open your *Loop* app, choose **TestFlight**, and make a group for the people who will get the second branch
1. [Turn on automatic builds](#turn-on-automatic-builds) for the first branch, if they are not on
1. In your fork at *GitHub*, choose the second branch, tap **Sync fork**, then **Update branch**
    * If your fork does not have a `dev` branch, see how to [add the `dev` branch](../browser/build-dev-browser.md#check-current-branch){: target="_blank" }; stop after you tap **Create branch**, and come back here
1. **On your iPhone**, in Safari, open [App Store Connect](https://appstoreconnect.apple.com/apps){: target="_blank" }
1. Tap **Share**, then **View More** if you see it, scroll all the way to the bottom, and tap **Set Up Loop Builds**
1. Choose the second branch, and tap **Check**
1. Tap **Set up dev separately**, or **Set up main separately**
1. Choose the groups that get this branch, then tap the green button
    * Nothing is created until you tap it

The builds of the first branch stay as they are. To change later who gets a branch, run the shortcut for that branch, tap **Check**, choose the groups, and tap **Save**.

## Build Again

You do not need a setup guide to build again, and it does not matter which one you used the first time. Both have the same shortcut, so keep the one you have unless it is [an old one](#replace-an-old-shortcut).

You do not need to wait for Sunday. Use these steps to get a new version sooner, or if automatic builds are off:

1. If automatic builds are off, open your fork at *GitHub*, tap **Sync fork**, then **Update branch**
    * You can do this step on your iPhone or on a computer
1. **On your iPhone**, in Safari, open [App Store Connect](https://appstoreconnect.apple.com/apps){: target="_blank" }
    * Use this page, not *Apple*'s developer site; the form there has no **Start a build** button
1. Tap **Share**, then **View More** if you see it, scroll all the way to the bottom, and tap **Set Up Loop Builds**
    * If you cannot find Share or the shortcut, see [Find Share in Safari](xcode-cloud-setup.md#find-share-in-safari){: target="_blank" }
    * If the shortcut has changed since your last build, or yours is called **Set Up New Loop**, [replace it](#replace-an-old-shortcut) first
1. Tap **Check**, then **Start a build**
1. Wait for the build to appear in the *TestFlight* app
    * If it does not, see [The Build Is Not in TestFlight](xcode-cloud-errors.md#the-build-is-not-in-testflight){: target="_blank" }
    * To see how far it is, see [Watch the Build](xcode-cloud-setup.md#watch-the-build){: target="_blank" }
1. Install it from *TestFlight* onto your phone, and set your next monthly reminder

## Send Builds to External Testers

Most people can skip this. If you added yourself or your family under **Internal Testing** in App Store Connect, you have internal testers, and they already get your builds. This section is for people who also have a group under **External Testing**.

!!! warning "This Is Very New"
    It was added on December 30, 2026. One person has tested it successfully. If it does not work for you, [ask for help](../intro/loopdocs-how-to.md#how-to-find-help){: target="_blank" } and say what the form told you.

*Apple* reviews a build before external testers can get it. Internal testers do not wait for the review.

**If you already set up *Xcode* Cloud:**

1. [Replace the old shortcut](#replace-an-old-shortcut)
1. **On your iPhone**, in Safari, open [App Store Connect](https://appstoreconnect.apple.com/apps){: target="_blank" }
1. Tap **Share**, then **View More** if you see it, scroll all the way to the bottom, and tap **Set Up Loop Builds**
    * If you cannot find Share or the shortcut, see [Find Share in Safari](xcode-cloud-setup.md#find-share-in-safari){: target="_blank" }
1. Tap **Check**, then **Send builds to my external testers too**
    * This button appears only if you have an external group with at least one person in it
1. Tap **Start a build**
    * Builds you already have stay with your internal testers only

**If you set up *Xcode* Cloud with the current shortcut,** and your external group already has people in it, they are included automatically. The form tells you this when you tap **Check**, before anything is set up.

From then on, external testers are sent every new build. This includes the Sunday builds. It also includes builds of the `dev` branch if you make any, unless you [gave each branch its own Sunday build](#give-each-branch-its-own-sunday-build). To stop, [run the shortcut](xcode-cloud-setup.md#find-share-in-safari){: target="_blank" } on your iPhone, tap **Check**, then **Stop sending builds to external testers**.

If other people work with you in your *Apple Developer* account, only those with the role Admin or App Manager can start or change your builds after you turn this on.

## Replace an Old Shortcut

The shortcut on your iPhone does not update itself. During early testing it may change often, so you may need to replace it more than once.

Replace it when:

* An announcement tells you to
* The form does not match the setup guide
* A button described on these pages is missing

This is safe. It does not change your *Loop* app, your builds, or what you set up at *Apple* and *GitHub*.

### Delete the Old Shortcut

1. **On your iPhone**, open the Shortcuts app
1. Find **Set Up Loop Builds**
    * An older one may be called **Set Up New Loop**; if you have both, delete both
1. Touch and hold the shortcut, tap **Delete**, then tap **Delete Shortcut**
1. On the same iPhone, open the Files app, tap **Browse**, then **Downloads**
    * If a search shows you two items called Files, see [Find the Downloaded File](xcode-cloud-setup.md#find-the-downloaded-file){: target="_blank" }
1. Touch and hold each file whose name starts with **Set Up Loop Builds** or **Set Up New Loop**, then tap **Delete**
    * This way you do not add the old shortcut again by mistake

The shortcut and the downloaded file are two separate things, so delete both.

If you use the same *Apple* Account on an iPad or another iPhone, the old shortcut is deleted there too.

### Add the New Shortcut

1. **On your iPhone**, in Safari, open the setup guide: [Build Loop with Xcode Cloud](https://loopkit.github.io/xcode-cloud-setup/){: target="_blank" }
    * Everyone can use this link, because both setup guides have the same shortcut
1. Scroll to the step called "Add the shortcut", and follow only that step
    * You enter your *GitHub* username again
    * For help and pictures, see [Add the Shortcut](xcode-cloud-setup.md#add-the-shortcut){: target="_blank" }
1. Make sure **Allow Running Scripts** is on, as shown in [Allow Running Scripts](xcode-cloud-setup.md#allow-running-scripts){: target="_blank" }

### Check the New Shortcut

1. **On your iPhone**, in Safari, open [App Store Connect](https://appstoreconnect.apple.com/apps){: target="_blank" }
1. Tap **Share**, then **View More** if you see it, scroll all the way to the bottom, and tap **Set Up Loop Builds**
    * If you cannot find Share or the shortcut, see [Find Share in Safari](xcode-cloud-setup.md#find-share-in-safari){: target="_blank" }
1. Tap **Check**, and read what the form says before you start a build
    * You do not need to set up *Xcode* Cloud again

!!! info "`dev` Branch (*Loop* 4)"
    To build the `dev` branch, choose `dev` when the shortcut asks. You do not need to set up *Xcode* Cloud a second time. Read [Loop Development](../version/development.md){: target="_blank" } first.
