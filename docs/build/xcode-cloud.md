## Build with *Xcode* Cloud

*Apple* can build the *Loop* app from your copy of *Loop* at *GitHub* and send it to *TestFlight*. You do the setup once, on your iPhone. You do not need a Mac. It is included with a paid *Apple Developer* account.

!!! warning "This Method Is New, December 2026"
    A few people have tested it successfully. If you get stuck, [ask for help](../intro/loopdocs-how-to.md#how-to-find-help){: target="_blank" }.

    * **The shortcut may change often** during early testing; before you use it again, check whether you need to [replace it](xcode-cloud-update.md#replace-an-old-shortcut){: target="_blank" }
    * **Automatic builds are being tested for the *Loop* app only**; they are not available for other apps, such as *LoopFollow* and *Trio*, at this time
    * The shortcut depends on *Apple*'s websites, so it could stop working if *Apple* changes them

## Find the Page You Need

* **[Set Up *Xcode* Cloud](xcode-cloud-setup.md){: target="_blank" }**: set it up once, start your first build and install the app
    * If the text on your iPhone is hard to read, see [Use a Larger Screen](xcode-cloud-setup.md#use-a-larger-screen){: target="_blank" }
* **[Set Up from a Computer](xcode-cloud-computer.md){: target="_blank" }**: use a computer instead of the shortcut on your iPhone
* **[Update with *Xcode* Cloud](xcode-cloud-update.md){: target="_blank" }**: use automatic builds, build again, and replace the shortcut when it changes
* **[Errors with *Xcode* Cloud](xcode-cloud-errors.md){: target="_blank" }**: what to do when something goes wrong

New to *Loop*? Read the rest of this page first, then go to [Set Up *Xcode* Cloud](xcode-cloud-setup.md){: target="_blank" }.

## Know This Before You Start

**The app expires 90 days after it was built.** Put a reminder in your calendar to install a new build from *TestFlight* onto your phone every month. With v3.14.17 or newer, the *Loop* app shows the expiration date at the bottom of Settings. If you built an older version with *Xcode* Cloud, build again, because that app does not warn you before it stops working. See [The App Does Not Show When It Expires](xcode-cloud-errors.md#the-app-does-not-show-when-it-expires){: target="_blank" }.

**Each build goes to everyone in your *TestFlight* group.** These are the people you chose to get your app, including yourself. A phone with Automatic Updates turned on can install it without asking. Turn that off in the *TestFlight* app on every phone that gets your builds.

If you also have external testers, see [Send Builds to External Testers](xcode-cloud-update.md#send-builds-to-external-testers){: target="_blank" }. Most people do not have any.

**You can choose to have *Apple* build a new version every Sunday.** This new feature is called [automatic builds](xcode-cloud-update.md#automatic-builds){: target="_blank" }, and it is being tested for the *Loop* app only. The form you open with the shortcut on your iPhone calls it automatic updates. It is normally on after a new setup. If you set up *Xcode* Cloud before the feature was added, you turn it on yourself. You can change it at any time. When you tap **Check**, the form tells you whether it is on or off. Either way, you can start a build yourself when you want one.

**Your customizations are used in every build.** If you have never changed the code of your *Loop* app, you can skip this. With v3.14.18 or newer, *Xcode* Cloud uses the customizations you added to `build_loop.yml` and those in the [`patches` folder](../browser/edit-browser.md#how-to-use-the-patches-folder){: target="_blank" } of your fork. This includes the builds *Apple* starts on Sunday. Some customizations change how the *Loop* app doses, so check your fork before you build, and remove any you no longer want. If you built an older version with *Xcode* Cloud, some may have been left out. See [Your Customizations Are Missing](xcode-cloud-errors.md#your-customizations-are-missing){: target="_blank" }.

**If you already build with a browser, do not keep using both methods.** Two builds could get the same number, and *TestFlight* refuses the second one. To turn off the *GitHub* build, see [Stop Building](../browser/automatic.md#stop-building){: target="_blank" }.

**If you already use the *Loop* app, install over it.** Do not delete the app first. Your settings and history are kept, and your pump and CGM stay connected.

!!! info "For Experienced Loopers"
    At this time, only the `main` and `dev` branches can be built with the current shortcuts. `main` is the released version, and `dev` is the development version.
