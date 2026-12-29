## Steps for a Larger Screen

This page is a copy of the iPhone steps for [Set Up *Xcode* Cloud](xcode-cloud-setup.md){: target="_blank" }. Read it on an iPad or a computer, where the text can be larger, while you do the steps on your iPhone.

!!! warning "Read Here, Do the Steps on Your iPhone"
    * Use this page only as a guide while you set up *Xcode* Cloud
    * Open every link and tap every button on your iPhone, in the Safari app
    * The setup steps on this page have no links, so you cannot start one on the wrong device by mistake

**To make the text larger on a computer:** hold Ctrl (Command on a *Mac*) and press the plus key.

**To make the text larger on an iPad:** in Safari, open the menu beside the address and tap the larger letter A.

This copy matches the setup guides of December 29, 2026. The guides can change. If your iPhone shows something different, follow your iPhone.

## Which Steps Do I Need?

* You have never built the *Loop* app, or you do not have a `LoopWorkspace` fork at *GitHub*: use [First-Time Steps](#first-time-steps)
* You have built the *Loop* app with Browser Build, and you have a `LoopWorkspace` fork in your *GitHub* account: use [Steps If You Build with a Browser](#steps-if-you-build-with-a-browser)

Before you start, read [Know This Before You Start](xcode-cloud.md#know-this-before-you-start){: target="_blank" }. Have another way to manage your diabetes ready.

## First-Time Steps

### First Time: Open the Guide on Your iPhone

1. On your iPhone, open the Safari app
1. Type this address: `loopkit.github.io/xcode-cloud-setup/new`
1. Check that the title is "Build Loop for the first time"

Keep the guide open on your iPhone. You tap its links in the steps below.

### First Time, Step 1: Get Your Two Accounts

1. Get a paid *Apple Developer* account; *Apple* can take a few days to approve it
1. Sign in to your *Apple Developer* account page and accept any agreement it shows
1. Sign in to App Store Connect, open **Business**, and accept any agreement there
1. Get a free *GitHub* account

### First Time, Step 2: Make Your Copy of *Loop*

1. In the guide, tap **Copy Loop on GitHub**
1. Leave the name as `LoopWorkspace`
1. Tap **Create fork**

### First Time, Step 3: Add the Shortcut

1. In the guide, tap **Download the shortcut**
1. Tap **Download** when Safari asks
    * This only saves a file, and it can look as if nothing happened
1. Tap the menu button beside the address, then **Downloads**, then **Set Up New Loop**
    * If you do not see Downloads, open the Files app and look in its Downloads folder
1. The Shortcuts app opens; tap **Set Up Shortcut**
1. Enter your *GitHub* username
1. Tap **Add Shortcut**
    * If the keyboard covers that button, tap the X above the keyboard first
1. Open the Settings app and go to **Apps**, **Shortcuts**, **Advanced**
1. Turn on **Allow Running Scripts**
    * You can turn it off again when you finish

### First Time, Step 4: Prepare Your *Apple* Account

1. In the guide, tap **Open Apple's developer site**
1. Sign in, and stay on that page
1. Tap **Share** at the bottom of the screen: a square with an arrow pointing up
    * If you do not see it on iOS 27, tap the button with lines, to the left of the address, then **Share**
    * If you do not see it on iOS 26, tap the button with three dots, to the right of the address, then **Share**
1. Tap **View More** if you see it, scroll to the bottom, and tap **Set Up New Loop**
1. Choose `main`, the released version
1. Tap **Allow** each time your iPhone asks whether the shortcut can connect
    * It connects to `api.github.com` and then to `apple.com`
1. Tap **Check**; this changes nothing
1. Tap **Create what is missing**
1. Wait until it says your *Apple* account is ready

### First Time, Step 5: Set Up the Builds

1. In the guide, tap **Open App Store Connect**
1. Sign in, and stay on that page
1. Run **Set Up New Loop** again the same way: **Share**, then **Set Up New Loop**
1. Tap **Check**
    * It suggests a name for your app; you can change it, but every app at *Apple* needs a different name
1. Tap **Check** again
1. If it shows **Connect GitHub**, tap that and allow your `LoopWorkspace` copy only
    * Tap **Authorize**; if you see a list of accounts, tap the one that has your `LoopWorkspace` copy
    * Choose **Only select repositories**, tap **Select repositories**, choose `LoopWorkspace`, then tap **Install**
    * When it says it is connected, or keeps loading for more than half a minute, use Safari's tabs button (two squares) to go back to the form
    * If you see three dots instead of the tabs button, tap them, then **All Tabs**
    * Tap **Check** again
1. Tap **Set up Xcode Cloud** and wait for **Done**
    * If *Apple* first wants you to accept an agreement or give a company name, the form says so
1. Tap **Add me to TestFlight**
    * If *Apple* refuses, the form says how to do it by hand
1. Tap **Start a build**

### First Time, Step 6: Install the App

1. Get *Apple*'s *TestFlight* app from the App Store
1. Open the invitation email from *Apple* on your iPhone and accept it
    * It is sent to the email address of your *Apple* Account
    * If you do not accept it, the *Loop* app does not appear in *TestFlight*
1. Wait 15 to 40 minutes for the *Loop* app to appear in *TestFlight*
1. Install the *Loop* app
1. In *TestFlight*, open the *Loop* app page and turn off **Automatic Updates**

You are done with the build. Go to [After the Build](#after-the-build).

## Steps If You Build with a Browser

### Browser Builders: Open the Guide on Your iPhone

1. On your iPhone, open the *TestFlight* app, open your *Loop* app and turn off **Automatic Updates**
1. Open the Safari app
1. Type this address: `loopkit.github.io/xcode-cloud-setup`
1. Check that the title is "Build Loop with Xcode Cloud"

Keep the guide open on your iPhone. You tap its links in the steps below.

### Browser Builders, Step 1: Update Your Copy of *Loop*

1. At *GitHub*, open your `LoopWorkspace` fork
1. Tap **Sync fork**, then **Update branch**

### Browser Builders, Step 2: Add the Shortcut

1. In the guide, tap **Download the shortcut**
1. Tap **Download** when Safari asks
    * This only saves a file, and it can look as if nothing happened
1. Tap the menu button beside the address, then **Downloads**, then **Set Up Loop Builds**
    * If you do not see Downloads, open the Files app and look in its Downloads folder
1. The Shortcuts app opens; tap **Set Up Shortcut**
1. Enter your *GitHub* username
1. Tap **Add Shortcut**
    * If the keyboard covers that button, tap the X above the keyboard first
1. Open the Settings app and go to **Apps**, **Shortcuts**, **Advanced**
1. Turn on **Allow Running Scripts**
    * You can turn it off again when you finish

### Browser Builders, Step 3: Sign In to App Store Connect

1. In the guide, tap **Open App Store Connect**
1. Sign in with the *Apple* Account you use to build the *Loop* app
1. Stay on that page; do not open your *Loop* app there

### Browser Builders, Step 4: Run the Shortcut

1. Tap **Share** at the bottom of the screen: a square with an arrow pointing up
    * If you do not see it on iOS 27, tap the button with lines, to the left of the address, then **Share**
    * If you do not see it on iOS 26, tap the button with three dots, to the right of the address, then **Share**
1. Tap **View More** if you see it, scroll to the bottom, and tap **Set Up Loop Builds**
    * If it is not there, the shortcut has not been added yet; go back to step 2
1. Choose `main`, the released version
1. Tap **Allow** each time your iPhone asks whether the shortcut can connect
    * It connects to `api.github.com` and then to `apple.com`
1. In the form, tap **Check**; this changes nothing
    * If it says your fork has no build script, do step 1 again, then run the shortcut again
1. If it shows **Connect GitHub**, tap that and allow your `LoopWorkspace` fork only
    * Tap **Authorize**; if you see a list of accounts, tap the one that has your `LoopWorkspace` fork
    * Choose **Only select repositories**, tap **Select repositories**, choose `LoopWorkspace`, then tap **Install**
    * When it says it is connected, use Safari's tabs button (two squares) to go back to the form
    * If you see three dots instead of the tabs button, tap them, then **All Tabs**
    * Tap **Check** again
1. Tap **Set up Xcode Cloud** and wait for **Done**

### Browser Builders, Step 5: Start Your First Build

1. In the same form, tap **Start a build**
1. Wait 15 to 40 minutes for the *Loop* app to appear in *TestFlight*
1. Install it over the app on your phone when you are ready; do not delete the old app first
1. Turn off your *GitHub* build: in your fork, open **Actions**, then **4. Build Loop**
1. Tap the menu with three dots and choose **Disable workflow**

## After the Build

* If the build is not in *TestFlight*, see [The Build Is Not in TestFlight](xcode-cloud-errors.md#the-build-is-not-in-testflight){: target="_blank" }
* The app expires 90 days after it was built, so set a reminder to [build again](xcode-cloud-update.md#build-again){: target="_blank" } every month
* If you get stuck, [ask for help](../intro/loopdocs-how-to.md#how-to-find-help){: target="_blank" }
