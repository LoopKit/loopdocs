## Update with *Xcode* Cloud

The app expires 90 days after it was built, and for now no build starts by itself. Automatic builds are coming soon. Until then, you use the same steps to get a new version and to build again before the app expires.

## Build Again

Build once a month, and when there is a new version:

1. In your fork at *GitHub*, tap **Sync fork**, then **Update branch**
1. In Safari, open [App Store Connect](https://appstoreconnect.apple.com/apps){: target="_blank" }
    * Use this page, not *Apple*'s developer site; the form there has no **Start a build** button
1. Tap **Share**, then the same shortcut you used before: **Set Up New Loop** or **Set Up Loop Builds**
    * If you cannot find Share or the shortcut, see [Find Share in Safari](xcode-cloud-setup.md#find-share-in-safari){: target="_blank" }
    * If the shortcut has changed since your last build, [replace the old shortcut](#replace-an-old-shortcut) first
1. Tap **Check**, then **Start a build**
1. Wait for the build to appear in the *TestFlight* app
    * If it does not, see [The Build Is Not in TestFlight](xcode-cloud-errors.md#the-build-is-not-in-testflight){: target="_blank" }
    * To see how far it is, see [Watch the Build](xcode-cloud-setup.md#watch-the-build){: target="_blank" }
1. Install it, and set your next reminder

## Replace an Old Shortcut

The shortcut on your iPhone does not update itself. When the setup guide changes, you need to delete the old shortcut and download the new one. Do this when an announcement tells you to, or when the form does not match the guide.

Deleting the shortcut is safe. It does not change your *Loop* app, your builds, or what you set up at *Apple* and *GitHub*.

1. Open the Shortcuts app and find **Set Up Loop Builds** or **Set Up New Loop**
1. Touch and hold the shortcut, tap **Delete**, then tap **Delete Shortcut**
1. Open the Files app, then Downloads, and delete any file with the same name
    * This way you do not add the old shortcut again by mistake
1. Open the guide you used before and follow only its step called "Add the shortcut":
    * You build with a browser, or did before: [Build Loop with Xcode Cloud](https://loopkit.github.io/xcode-cloud-setup/){: target="_blank" }
    * You had never built the *Loop* app: [Build Loop for the first time](https://loopkit.github.io/xcode-cloud-setup/new/){: target="_blank" }
1. Open [App Store Connect](https://appstoreconnect.apple.com/apps){: target="_blank" } in Safari, run the new shortcut and tap **Check**
    * Read what the form says before you start a build

If you use the same *Apple* Account on an iPad or another iPhone, the old shortcut is deleted there too.

!!! info "`dev` Branch (*Loop* 4)"
    To build the `dev` branch, choose `dev` when the shortcut asks. You do not need to set up *Xcode* Cloud a second time. Read [Loop Development](../version/development.md){: target="_blank" } first.
