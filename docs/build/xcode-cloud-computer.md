## Set Up *Xcode* Cloud from a Computer

Most people should [set up *Xcode* Cloud on their iPhone](xcode-cloud-setup.md){: target="_blank" }. Use this page if you want to use a computer, or if the shortcut does not work on your iPhone.

After the setup, *Apple* builds the app. You still need your iPhone to install it from *TestFlight*.

Before you start, read [Know This Before You Start](xcode-cloud.md#know-this-before-you-start){: target="_blank" }.

## Choose One Way

| | [Use the Bookmark](#use-the-bookmark) | [Use *Xcode*](#use-xcode) |
|---|---|---|
| **Who it is for** | Almost everyone | People who already know *Xcode* and want to do each step by hand |
| **Computer** | Any computer with a web browser | A *Mac* with *Xcode* |
| **Build number and *TestFlight* group** | Done for you | You do these yourself |
| **[Automatic builds](xcode-cloud-update.md#automatic-builds){: target="_blank" }** | You turn them on or off with a button | There is no button |

!!! warning "Choose Before You Start"
    **If you set up with *Xcode*, you cannot use the bookmark or the iPhone shortcut later.** Their form stops with the message "This app already has Xcode Cloud, set up some other way." It cannot start your builds or send them to your *TestFlight* group.

## Use the Bookmark

The bookmark opens the same form as the iPhone shortcut. You do not need the shortcut on your iPhone.

### Add the Bookmark

1. On your computer, open the setup guide that fits you:
    * **Never built *Loop*, or only with a *Mac*:** [Build Loop for the first time](https://loopkit.github.io/xcode-cloud-setup/new/){: target="_blank" }
    * **Have built *Loop* with Browser Build:** [Build Loop with Xcode Cloud](https://loopkit.github.io/xcode-cloud-setup/){: target="_blank" }
1. Show the bookmarks bar, a row just below the address at the top of the window
    * Chrome, Edge or Firefox: press Ctrl-Shift-B, or Shift-Command-B on a *Mac*
    * Safari: choose **View**, then **Show Favorites Bar**
1. Near the bottom of the guide, find the link **Set Up Loop Builds**
    * First-time guide: it is under "Doing this on a computer"
    * Other guide: click "No iPhone handy, or the shortcut doesn't work?" to see it
1. Point at the link, hold the mouse button down, move up to the bookmarks bar, and let go
1. Look for **Set Up Loop Builds** in the bookmarks bar
    * If you do not see it, the bar may be full: click **»** at the right end of the bar

![two drawings of a browser window: first the link Set Up Loop Builds is dragged up to the bookmarks bar, then the bookmark is in the bar](img/xcode-cloud-bookmark-drag.svg){width="700"}
{align="center"}

**Do nothing with the bookmark yet.** It works only on the correct *Apple* web page. The steps below tell you which page to open and when to click the bookmark.

If you cannot drag the link, click **Copy** in the same part of the guide. Bookmark any page, then edit the bookmark and replace its address with the text you copied. Do not paste it in the address box at the top of the window, because it does not work there.

Next, go to the part that fits you:

| You have | Where you use the bookmark |
|---|---|
| [Never built *Loop*, or only with a *Mac*](#never-built-loop) | First on *Apple*'s developer site, then on App Store Connect |
| [Built *Loop* with Browser Build](#have-built-loop) | Only on App Store Connect |

### Never Built *Loop*, or Only with a *Mac* {#never-built-loop}

!!! info "These Steps Are New"
    They were added to the setup guide on December 30, 2026. We tested that both forms open and that **Check** works, but not a complete first-time setup on a computer. If you get stuck, [ask for help](../intro/loopdocs-how-to.md#how-to-find-help){: target="_blank" }.

You click the bookmark twice, on two different *Apple* websites.

**Get ready:**

1. Get a paid [*Apple Developer* account](../intro/apple-developer.md){: target="_blank" }; *Apple* can take a few days to approve it
1. Get a free [*GitHub* account](../browser/secrets.md#new-github-account){: target="_blank" }
1. Make your fork, your own copy of the *Loop* code:
    * **If you do not have a fork**, sign in to *GitHub*, open [Create a new fork](https://github.com/LoopKit/LoopWorkspace/fork){: target="_blank" }, leave the name as `LoopWorkspace`, and click **Create fork**
    * **If you have a fork**, open it at *GitHub*, click **Sync fork**, then **Update branch**

**Prepare your *Apple* account:**

1. In the same browser as the bookmark, open [*Apple*'s developer site](https://developer.apple.com/account){: target="_blank" }
1. Sign in if *Apple* asks you to
1. Check that the address at the top of the window starts with `developer.apple.com`, and stay on that page
1. **Now click the bookmark Set Up Loop Builds**, and a form opens on that page

    ![the form on the developer site as it first opens: Team, and the buttons Check and Close](img/xcode-cloud-developer-form.png){width="450"}
    {align="center"}

1. Click **Check**
1. If you see the button **Create what is missing**, click it
    * If you do not see it, nothing is missing
1. Wait until the form says "Your Apple account is ready for Loop"

    ![the form says that each part is ready, and that your Apple account is ready for Loop](img/xcode-cloud-developer-ready.png){width="450"}
    {align="center"}


**Set up the builds:**

!!! warning "If you use a *GitHub* Organization"
   If you created a free *GitHub* Organization when you [created your *GitHub* Account](../browser/secrets.md#create-a-free-github-organization){: target="_blank" }, then you must use your *GitHub* `organization name` in Step 5, not your personal account username. If you do not know your *GitHub* `organization name`, you can use *GitHub's* documentation on [Accessing an organization](https://docs.github.com/en/account-and-profile/how-tos/organization-membership/accessing-an-organization) to locate it.

1. In the same browser, open [App Store Connect](https://appstoreconnect.apple.com/apps){: target="_blank" }
1. Sign in if *Apple* asks you to
1. Check that the address at the top of the window starts with `appstoreconnect.apple.com`, and stay on that page
1. **Now click the same bookmark**, and a second form opens on that page

    ![the form as it first opens: Team, GitHub username, Branch, and the buttons Check and Close](img/xcode-cloud-form-computer.png){width="400"}
    {align="center"}

1. Type your *GitHub* username, and leave the branch as `main`
1. Click **Check**
    * It says there is no *Loop* app yet and suggests a name for yours; you can change it
1. Click **Check** again, then continue with [Finish the Setup](#finish-the-setup)

### Have Built *Loop* with Browser Build {#have-built-loop}

1. On every phone that gets your builds, open your *Loop* app in *TestFlight* and turn off **Automatic Updates**
1. Open your fork at *GitHub*, click **Sync fork**, then **Update branch**
1. In the same browser as the bookmark, open [App Store Connect](https://appstoreconnect.apple.com/apps){: target="_blank" }
1. Sign in if *Apple* asks you to
1. Check that the address at the top of the window starts with `appstoreconnect.apple.com`, and stay on that page
1. **Now click the bookmark Set Up Loop Builds**, and the form opens on that page

    ![the form as it first opens: Team, GitHub username, Branch, and the buttons Check and Close](img/xcode-cloud-form-computer.png){width="400"}
    {align="center"}

1. Choose your team, type your *GitHub* username, and make sure the branch is right
1. Click **Check**, then continue with [Finish the Setup](#finish-the-setup)

### Finish the Setup

1. If you see **Connect GitHub**, click it and allow only your `LoopWorkspace` fork
    * For help, see [Connect GitHub](xcode-cloud-setup.md#connect-github){: target="_blank" }
    * Then go back to the browser tab with the form and click **Check** again
1. Follow [Start Your First Build](xcode-cloud-setup.md#start-your-first-build){: target="_blank" }; the form has the same buttons on a computer
1. On your iPhone, [install the app with *TestFlight*](xcode-cloud-setup.md#install-the-app-with-testflight){: target="_blank" }

### Use the Bookmark Again

Other pages tell you to run the shortcut on your iPhone, for example to [build again](xcode-cloud-update.md#build-again){: target="_blank" } or to change [automatic builds](xcode-cloud-update.md#automatic-builds){: target="_blank" }. Use the bookmark on your computer instead:

1. In the same browser as the bookmark, open [App Store Connect](https://appstoreconnect.apple.com/apps){: target="_blank" }
1. Sign in if *Apple* asks you to, and stay on that page
1. Click the bookmark **Set Up Loop Builds**
1. Type your *GitHub* username, make sure the branch is right, and click **Check**

When *Xcode* Cloud is already set up, the form looks like this:

![the form after Check: the build script was found in your fork, Xcode Cloud is already set up, and there is a button Start a build](img/xcode-cloud-check-computer.png){width="400"}
{align="center"}

!!! tip "Is Your Bookmark Old?"
    The bookmark does not update itself. It may be old if:

    * The form does not say "Build script: found in your fork" after you click **Check**
    * A button described on these pages is missing

    Delete the bookmark and [add it again](#add-the-bookmark). This is safe, and it does not change your *Loop* app or your builds.

## Use *Xcode*

!!! warning "Only If You Already Know *Xcode*"
    These steps come from *Loop* developers. We have not tested them for *LoopDocs*, December 2026.

    Read [Choose One Way](#choose-one-way) first, because you cannot switch to the bookmark or the shortcut later. If you already set up *Xcode* Cloud with one of those, do not use these steps.

??? abstract "Steps to Set Up with *Xcode* (click to open/close)"
    **What You Need**

    * A *Mac* with an up-to-date [*Xcode*](xcode-version.md){: target="_blank" }, with your *Apple* Account added in [*Xcode* Settings](xcode-settings.md#add-apple-id){: target="_blank" }
    * A paid [*Apple Developer* account](../intro/apple-developer.md){: target="_blank" }
    * A free [*GitHub* account](../browser/secrets.md#new-github-account){: target="_blank" }
    * Your iPhone, for one build from the *Mac*

    On every phone that already has *Loop* from *TestFlight*, turn off **Automatic Updates** in the *TestFlight* app.

    **Update and Download Your Fork**

    *Xcode* Cloud builds from your fork at *GitHub*. You also need a copy of the fork on your *Mac*. The *Loop and Learn* build script does not download your fork.

    1. Make your fork, or update the one you have:
        * **If you do not have a fork**, [make one](../browser/prepare-fork.md#fork-loopworkspace){: target="_blank" }
        * **If you have a fork**, open it at *GitHub*, click **Sync fork**, then **Update branch**; an old fork does not have the script that *Xcode* Cloud needs, and the build fails
    1. On your *Mac*, open the Terminal app
    1. Copy the line below, change `YOUR-USERNAME` to your *GitHub* username, and press return

        ``` { .bash .copy title="Download your fork" }
        git clone --branch=main --recurse-submodules https://github.com/YOUR-USERNAME/LoopWorkspace
        ```

    1. When the download is done, open it in *Xcode*

        ``` { .bash .copy title="Open your fork in Xcode" }
        cd LoopWorkspace && xed .
        ```

    **Add Your Team ID**

    *Xcode* on your *Mac* needs your Team ID to find the right app.

    1. In *Xcode*, select the file `LoopConfigOverride.xcconfig`
    1. On the last line, remove the two slashes at the start and replace the example with your own [Team ID](../browser/secrets.md#find-teamid){: target="_blank" }

        ``` { .text title="The last line, with an example Team ID" }
        LOOP_DEVELOPMENT_TEAM = ABCDE12345
        ```

        * Only your *Mac* uses this line, so you do not need to send the change to *GitHub*

    **Build Once from Your *Mac***

    This build registers the app with your *Apple Developer* account and shows signing problems early. If you already built the *Loop* app with Browser Build, the app is registered and you can probably skip this.

    1. At the top of the *Xcode* window, choose the scheme **LoopWorkspace**, not Loop
    1. [Plug in your iPhone](build-app.md#plug-in-your-phone){: target="_blank" } and [build the app](build-app.md#start-build){: target="_blank" }

    **Create the Workflow**

    A workflow tells *Xcode* Cloud what to build and when. If *Xcode* offers to start a build during these steps, wait until you finish the part called Set the Build Number.

    1. In the *Xcode* menu, choose **Integrate**, then **Create Workflow**
    1. Choose the Loop app
    1. Connect *GitHub* and allow your `LoopWorkspace` fork
        * *Xcode* also lists other packages; leave them as "Not connected"
    1. Edit the workflow settings:
        * **Environment**: an *Xcode* version that can build the *Loop* app; see [Which version of Xcode do I need?](xcode-version.md#which-version-of-xcode-do-i-need){: target="_blank" }
        * **Start Conditions**: remove Pull Request Changes and choose Manual, so you start each build
        * **Actions**: only Archive, with the scheme LoopWorkspace and Deployment Preparation set to **TestFlight (Internal Testing Only)**
        * **Post-Actions**: leave this empty for now
    1. If *Xcode* offers to create the app in App Store Connect, accept

    **Send Builds to Your *TestFlight* Group**

    Builds from *Xcode* Cloud do not reach your group by themselves, even if the group has automatic distribution turned on. The workflow must send them.

    1. If you do not have a *TestFlight* group, [create one](../browser/tf-users.md#configure-testflight-group-for-the-app){: target="_blank" } and add yourself
        * You can do this only after the app is in App Store Connect
    1. Edit the workflow, in *Xcode* or in App Store Connect
    1. Under **Post-Actions**, add **TestFlight Internal Testing** and choose your group
    1. Save the workflow

    If *TestFlight* is not offered under Post-Actions, finish the next section, run one build, and then add it. Start another build after that, because the first one was not sent to your group.

    **Set the Build Number**

    Skip this if you have never had a *Loop* build in *TestFlight*.

    *Xcode* Cloud starts counting at 1. *TestFlight* can refuse a build if its number is not higher than the ones you already have. Turning off your *GitHub* build does not fix this.

    1. In [App Store Connect](https://appstoreconnect.apple.com/apps){: target="_blank" }, open your *Loop* app and choose **TestFlight**
    1. Find the highest build number, the number in parentheses after the version
    1. In the same app, choose **Xcode Cloud**, then **Settings**, then **Build Number**
    1. Set the next build number to one more than the highest number you found

    **Start a Build**

    1. Start the workflow in *Xcode* or in [App Store Connect](https://appstoreconnect.apple.com/apps){: target="_blank" }
        * If the workflow is not listed in *Xcode*, use App Store Connect
    1. On your iPhone, [install the app with *TestFlight*](xcode-cloud-setup.md#install-the-app-with-testflight){: target="_blank" }

    If you built with a browser before, turn off your *GitHub* build now. See [Stop Building](../browser/automatic.md#stop-building){: target="_blank" }.

    **Build Again with *Xcode***

    The app expires 90 days after it was built. Build once a month, and when there is a new version:

    1. Open your fork at *GitHub*, click **Sync fork**, then **Update branch**
    1. Start the workflow in App Store Connect or in *Xcode*
    1. Install the new build from *TestFlight* onto your phone
