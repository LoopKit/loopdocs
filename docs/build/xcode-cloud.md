## Build with *Xcode* Cloud

*Apple* can build the *Loop* app from your copy of *Loop* at *GitHub* and send it to *TestFlight*. You do the setup once, on your iPhone. You do not need a Mac. It is included with a paid *Apple Developer* account.

!!! warning "This Method Is New, December 2026"
    A few people have tested it successfully. The steps may still change. The setup uses parts of *Apple*'s websites that *Apple* has not published, so it could stop working. If you get stuck, [ask for help](../intro/loopdocs-how-to.md#how-to-find-help){: target="_blank" }.

## Find the Page You Need

* **[Set Up *Xcode* Cloud](xcode-cloud-setup.md){: target="_blank" }**: set it up once, start your first build and install the app
    * If the text on your iPhone is hard to read, see [Use a Larger Screen](xcode-cloud-setup.md#use-a-larger-screen){: target="_blank" }
* **[Update with *Xcode* Cloud](xcode-cloud-update.md){: target="_blank" }**: build again every month, and replace the shortcut when it changes
* **[Errors with *Xcode* Cloud](xcode-cloud-errors.md){: target="_blank" }**: what to do when something goes wrong

New to *Loop*? Read the rest of this page first, then go to [Set Up *Xcode* Cloud](xcode-cloud-setup.md){: target="_blank" }.

## Know This Before You Start

**The app expires 90 days after it was built.** Put a reminder in your calendar to build again every month. With v3.14.17 or newer, the *Loop* app shows the expiration date at the bottom of Settings. If you built an older version with *Xcode* Cloud, build again, because that app does not warn you before it stops working. See [The App Does Not Show When It Expires](xcode-cloud-errors.md#the-app-does-not-show-when-it-expires){: target="_blank" }.

**Each build goes to everyone in your *TestFlight* group.** A phone with Automatic Updates turned on can install it without asking. Turn that off in the *TestFlight* app on every phone that gets your builds.

**For now, no build starts by itself.** You update your fork and start each build. This is about to change: automatic builds are coming soon.

**For now, some customizations are left out.** Developers are working to improve this. Until then, only those in the [`patches` folder](../browser/edit-browser.md#how-to-use-the-patches-folder){: target="_blank" } of your fork are used. If you added customizations by editing `build_loop.yml`, your app is built without them, and nothing tells you. This can change how the *Loop* app doses.

**If you already build with a browser, do not keep using both methods.** Two builds could get the same number, and *TestFlight* refuses the second one. The setup guide tells you how to turn off the *GitHub* build.

**If you already use the *Loop* app, install over it.** Do not delete the app first. Your settings and history are kept, and your pump and CGM stay connected.

!!! info "For Experienced Loopers"
    At this time, only the `main` and `dev` branches can be built with the current shortcuts. `main` is the released version, and `dev` is the development version.
