## Set Up *Xcode* Cloud from a *Mac*

You can set up *Xcode* Cloud from the *Xcode* app on a *Mac* instead of from your iPhone. After the setup, *Apple* builds the app, and you do not need the *Mac* for each build.

!!! warning "Most People Do Not Need This Page"
    [Set Up *Xcode* Cloud](xcode-cloud-setup.md){: target="_blank" } on your iPhone is easier and does not need a *Mac*. Use this page only if you already know *Xcode* and prefer to use your *Mac*.

    These steps come from a *Loop* developer. No one has tested them for *LoopDocs* yet, December 2026.

## What You Need

* A *Mac* with an up-to-date [*Xcode*](xcode-version.md){: target="_blank" }, with your *Apple* Account added in [*Xcode* Settings](xcode-settings.md#add-apple-id){: target="_blank" }
* A paid [*Apple Developer* account](../intro/apple-developer.md){: target="_blank" }
* A free [*GitHub* account](../browser/secrets.md#new-github-account){: target="_blank" }, with your own [fork of `LoopWorkspace`](../browser/prepare-fork.md#fork-loopworkspace){: target="_blank" }
* Your iPhone, for one build from the *Mac*

Before you start, read [Know This Before You Start](xcode-cloud.md#know-this-before-you-start){: target="_blank" }.

## Download Your Fork

*Xcode* Cloud builds from your fork at *GitHub*, so you need a copy of your fork on the *Mac*. The *Loop and Learn* build script does not download your fork.

1. Open the Terminal app
1. Copy the line below, change `YOUR-USERNAME` to your *GitHub* username, and press return

    ``` { .bash .copy title="Download your fork" }
    git clone --branch=main --recurse-submodules https://github.com/YOUR-USERNAME/LoopWorkspace
    ```

1. When the download is done, open it in *Xcode*

    ``` { .bash .copy title="Open your fork in Xcode" }
    cd LoopWorkspace && xed .
    ```

## Build Once from Your *Mac*

This build lets *Xcode* register the app with your *Apple Developer* account.

1. In *Xcode*, select the file `LoopConfigOverride.xcconfig`
1. On the last line, remove the two slashes at the start and replace the example with your own [Team ID](../browser/secrets.md#find-teamid){: target="_blank" }

    ``` { .text title="The last line, with an example Team ID" }
    LOOP_DEVELOPMENT_TEAM = ABCDE12345
    ```

    * Only your *Mac* uses this line, so you do not need to send the change to *GitHub*

1. At the top of the *Xcode* window, choose the scheme **LoopWorkspace**, not Loop
1. [Plug in your iPhone](build-app.md#plug-in-your-phone){: target="_blank" } and [build the app](build-app.md#start-build){: target="_blank" }

## Create the Workflow

A workflow tells *Xcode* Cloud what to build and when.

1. In the *Xcode* menu, choose **Integrate**, then **Create Workflow**
1. Choose the Loop app
1. Connect *GitHub* and allow your `LoopWorkspace` fork
    * *Xcode* also lists other packages; leave them as "Not connected"
1. Edit the workflow settings:
    * **Environment**: an *Xcode* version that can build the *Loop* app; see [Which version of Xcode do I need?](xcode-version.md#which-version-of-xcode-do-i-need){: target="_blank" }
    * **Start Conditions**: remove Pull Request Changes, then choose one:
        * Manual: you start each build
        * Branch Changes, for `main`: a build starts each time you update your fork
    * **Actions**: Archive, with the scheme LoopWorkspace and Deployment Preparation set to **TestFlight (Internal Testing Only)**
    * **Post-Actions**: TestFlight Internal Testing, with your group
1. If *Xcode* offers to create the app in App Store Connect, accept

If you do not see the *TestFlight* choice, create the workflow with only the Archive action. Run one build, then edit the workflow and add *TestFlight*. You may also need to [create your *TestFlight* group](../browser/tf-users.md#configure-testflight-group-for-the-app){: target="_blank" }.

## Start a Build

1. Start the workflow in *Xcode* or in [App Store Connect](https://appstoreconnect.apple.com/apps){: target="_blank" }
    * If the workflow is not listed in *Xcode*, use App Store Connect
1. [Find the build in *TestFlight*](xcode-cloud-setup.md#find-the-build-in-testflight){: target="_blank" } and install it

*Apple* includes 25 hours of building each month with your paid account. That is plenty for one person's builds.

If you built with a browser before, [disable the *GitHub* build](xcode-cloud-errors.md#testflight-refuses-the-build-number){: target="_blank" }.

## Build Again

The app expires 90 days after it was built. Build once a month, and when there is a new version:

1. In your fork at *GitHub*, tap **Sync fork**, then **Update branch**
1. If you chose Manual, or your fork was already up to date, start the workflow yourself
