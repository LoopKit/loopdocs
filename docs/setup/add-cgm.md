## CGM Choices

A CGM can be added from the Heads-Up-Display ([HUD](displays.md#heads-up-display)) or from the [Loop Settings](settings.md) screen ⚙️.

The HUD will look like the graphic below if no CGM or Pump is connected with Loop:

![Loop HUD when CGM and Pump have not been added](img/add-cgm-add-pump.svg){width="350"}
{align="center"}

Loop can be connected to the following CGMs:

=== "Loop 3"

    * CGMs that reside on the same phone (internet not required)
        * [Dexcom G5](#dexcom-g5-g6-one)
        * [Dexcom G6 or ONE](#dexcom-g5-g6-one)
        * [Dexcom G7 or ONE+](#dexcom-g7-or-one)
        * [Libre](#libre) **(v3.4 or newer)**
            * Only some Libre sensors are supported; some have encryption that blocks use with open-source apps
            * Coming soon support for all *Libre* 2/2+ and *Libre* 3/3+ sensors is available in the [`dev` branch](../version/development.md#status-for-dev-branch){: target="_blank"} for experienced users
        * [Eversense E3/365](#eversense-e3365) **v3.14.2 or newer**
    * CGMs that require active internet (WiFi or Cell)
        * [*Dexcom Share*](#dexcom-share-as-a-cgm)
        * [Nightscout Remote CGM](#nightscout-remote-cgm)
    * CGM Simulator - useful to learn the app interface

=== "Loop 4"

    --8<-- "includes/loop4-dev-note.md"

    * CGMs that reside on the same phone (internet not required)
        * [Dexcom G5](#dexcom-g5-g6-one)
        * [Dexcom G6 or ONE](#dexcom-g5-g6-one)
        * [Dexcom G7, ONE+ or Stelo](#dexcom-g7-or-one), with or without the *Dexcom* app
        * [Libre](#libre)
            * All *Libre* 2/2+ and *Libre* 3/3+ sensors are supported
            * Other *Libre* sensors work the same as in *Loop* 3; some have encryption that blocks use with open-source apps
        * [Eversense E3/365](#eversense-e3365)
    * CGMs that require active internet (WiFi or Cell)
        * [*Dexcom Share*](#dexcom-share-as-a-cgm)
        * [Nightscout Remote CGM](#nightscout-remote-cgm)
    * CGM Simulator - useful to learn the app interface

## Add CGM

=== "Loop 3"

    To add a CGM, go to the Settings screen ⚙️, tap on `Add CGM`, and tap on your CGM.

    ![Loop 3 Settings screen: tap Add CGM to choose CGM Simulator, Dexcom G5, Dexcom G6 / ONE, Dexcom G7 / ONE+, Dexcom Share, Eversense E3/365, FreeStyle Libre, FreeStyle Libre Demo or Nightscout Remote CGM](img/setting-add-cgm.svg){width="500"}
    {align="center"}

=== "Loop 4"

    --8<-- "includes/loop4-dev-note.md"

    To add a CGM, go to the Settings screen ⚙️ and tap on `Add CGM`. A full-screen chooser opens with the CGMs grouped by manufacturer. Each one shows an icon and a list of the supported models. Tap on your CGM.

    ![Loop 4 Settings screen: tap Add CGM to open the chooser with FreeStyle Libre, Dexcom, Eversense, Dexcom Share, Nightscout Remote CGM and the simulators grouped by manufacturer](img/setting-add-cgm-loop4.svg){width="500"}
    {align="center"}

If you later decide to use a different CGM type, you must first delete the CGM and then add CGM to choose the new one.

*   For Dexcom G5, G6 or ONE, you must delete the CGM when you change transmitters (about once every 90 days)

!!! warning "Set up *Focus* Mode"
    Don't forgot to check your [iOS *Focus* Notifications](../faqs/safety-faqs.md#ios-focus-notifications) when you add or change your CGM.

    * Dexcom CGM must have the app for G6 or G7 added separately
    * Libre CGM must have Loop notifications turned on to get CGM alerts
    * Nightscout or other alerts: if you use another app to provide alerts, be sure to add them to *Focus* as well

### Remote Upload from Loop

Loop provides an option to upload CGM values to a remote service like Nightscout or Tidepool. In many cases this can be a preferred solution.

The data-store on the Loop phone keeps a full week of data. If there is an interruption in the upload, when it is restored, Loop will fill in up to 1-week of CGM data that was not previously uploaded.

Some people use Dexcom Share to feed their remote services. There have been outages with Share. When those occur, the data is not back-filled like it is with Loop.

This is the reason why there's an option under each CGM, as shown in the G7 example below, to enable Upload Readings if desired.

* This setting was set **off by default** for earlier versions of Loop. 
* With Loop v3.14.2 and newer, it is **on by default**. 
* The default setting is what is selected when you install the app on your phone for the first time. 
* If you modified this setting to be **on**, it should remain **on** through a rebuild. 

It's a good idea to check this setting to ensure you have CGM data in Tidepool and Nightscout.

* Tap on the CGM pill in the top left corner of Loop
* Scroll down and tap the **Upload Readings** toggle under **CONFIGURATION**

![Toggle for Upload Readings in CGM Settings](img/cgm-upload-readings.jpg){width="350"}
{align="center"}

### Dexcom G5, G6, ONE

To use the Dexcom G5, G6 or ONE:

* Select Dexcom model, use `Dexcom G6` for either  G6 or ONE
* Dexcom app must be running on the Loop iPhone and paired to an active transmitter
* User must enter that active transmitter ID in the location indicated by the red rectangle in the graphic below
* Do **not** enter your `Share Credentials`
    * The graphic below shows `Tap to set`
    * Do not tap, leave it alone
* Only add the **transmitter ID** to Loop **after** it is paired with the *Dexcom app* on your phone

![interface to add transmitter ID for Dexcom](img/setting-add-dexcom.svg){width="300"}
{align="center"}

#### Where to get the Transmitter ID for Dexcom G6? 

You can find the **transmitter ID** in your Dexcom G6 app or on the back of the transmitter box (see screenshots below). 

* In your Dexcom G6 app
  * Tap "⚙️ Settings"
  * The **transmitter ID** is located under the section "CGM" where it says "Transmitter" with a 6-digit string.
  * Alternatively, while in Settings, tap on the <kbd>></kbd> in the "Transmitter" row: your **transmitter ID** is the 6-digit identifier next to "SN" (short for serial number). 

![dexcom app settings to retrieve transmitter id](img/dexcom-g6-transmitter-id.svg){width="550"}
{align="center"}

* On the back of your transmitter box 
  * Your transmitter ID is the 6-digit number next to "SN" and the QR code on the back of the carton.

![picture of transmitter box with arrow and marking of transmitter id (sn)](img/dexcom-g6-transmitter-box-sn.svg){width="350"}
{align="center"}

It is suggested that you enable [Remote Upload from Loop](#remote-upload-from-loop).

#### Change Dexcom Sensor

When you change a Dexcom G5, G6, or ONE sensor, you do this in the Dexcom app. When the sensor completes warmup and CGM values are once again reported in the Dexcom app, Loop picks these values up because you are using the same Dexcom Transmitter.

#### Change Dexcom Transmitter

When you change the Dexcom G5, G6, or ONE Transmitter, you need to delete your CGM selection from Loop and then add it back after you complete the pairing with the transmitter in your Dexcom app.

??? info "FYI: When You Change Dexcom Transmitters (click to open)"

    Before you change Dexcom transmitters, select the `Delete CGM` button at the very bottom of the CGM info page in Loop. If you leave the transmitter connected in Loop, you may have trouble pairing your new transmitter. If pairing does work, then Loop will not get CGM data from the Dexcom app on your phone.

    Follow the instructions here: [What do I do when I switch Dexcom transmitters?](../faqs/cgm-faqs.md#what-do-i-do-when-i-switch-dexcom-transmitters).

    The Dexcom G7 is handled differently - Loop automatically detects when a new sensor/transmitter pair is added to the Dexcom G7 app.

Your selection to enable [Remote Upload from Loop](#remote-upload-from-loop) must be repeated with each new Transmitter. The default setting is disabled.

#### About *Dexcom Share* credentials

You do **NOT** need your Share account info listed in Loop settings if you are using a G5 or G6 system. The transmitter ID is sufficient. In fact, you should leave your Share credentials blank so that you don't accidentally become internet-dependent for CGM data if you forget to update your transmitter ID when you start a new transmitter.

### Dexcom G7 or ONE+

=== "Loop 3"

    You must have the G7 app on the same phone as Loop. When the G7 app switches to the next sensor/transmitter assembly, Loop automatically switches too.

    It is suggested that you enable [Remote Upload from Loop](#remote-upload-from-loop).

    ![graphic showing Loop searching for G7](img/g7.svg){width="500"}
    {align="center"}

=== "Loop 4"

    --8<-- "includes/loop4-dev-note.md"

    *Loop* 4 supports the *Dexcom* G7, ONE+ and *Stelo* sensors. You can use them in either of two ways:

    * **With the *Dexcom* app** on the same phone, the same as *Loop* 3
    * **Paired directly**, without the *Dexcom* app: pair the sensor using its 4-digit code
        * *Loop* handles sensor warm-up, backfill of missed readings, calibration and sensor alerts
        * *Loop* can upload readings to *Dexcom Share* for your followers; manage followers in the *Dexcom Follow* app
        * With **Read on Apple Watch** turned on in the G7 settings, the watch reads the sensor itself, so readings continue when your phone is out of range

    !!! abstract "Graphics needed"
        Graphics of the *Loop* 4 G7 pairing screens will be added here.

!!! tip "Don't forget Health Permissions"
    For those switching from *Dexcom G6* to *Dexcom G7*, you might forget to add permission for the *G7* app to write to *Apple Health*. If you want the long-term history of those CGM readings to persist in *Apple Health*, turn on the permission for the *Dexcom* app to write glucose to *Health*.

    If either the G6 or the G7 has permission to write to *Apple Health*, then *Loop* will delete the *Loop* glucose data in *Apple Health* that are older than 3 hours and newer than 1 week. The *Dexcom* app will write its glucose values to Health when each value is 3 hours old.

### Libre

=== "Loop 3"

    * *Libre* 1 is supported but must use a third-party transmitter (miaomiao and bubble transmitters are supported)
    * European *Libre* 2/2+ Gen 1 sensors can be used directly or via transmitter
        * To use one directly, follow the steps in [Start a Libre 2/2+ Sensor](#start-a-libre-22-sensor)
    * *Libre* 2/2+ Gen 2 sensors are not supported
    * *Libre* 3/3+ is not supported

    > Coming soon support for all *Libre* 2/2+ and *Libre* 3/3+ sensors is available in the [`dev` branch](../version/development.md#status-for-dev-branch){: target="_blank"} for experienced users

=== "Loop 4"

    --8<-- "includes/loop4-dev-note.md"

    * *Libre* 1 is supported but must use a third-party transmitter (miaomiao and bubble transmitters are supported)
    * All *Libre* 2/2+ sensors, Gen 1 and Gen 2, can be used directly; follow the steps in [Start a Libre 2/2+ Sensor](#start-a-libre-22-sensor)
        * European *Libre* 2/2+ Gen 1 sensors can also be used via transmitter
        * The first time you pair a Gen 2 sensor, your phone needs an internet connection; if it is offline, the *Loop* app shows a message, so connect to the internet and scan again
    * *Libre* 3/3+ can be used directly

!!! tip "Connecting to Libre"
    The first reading for a new sensor will often take 2-4 minutes. This is due to some technicalities on how the Libre sensor announces its presence via Bluetooth.

Part of the problem with Libre sensors is that there are differences in region, type and "security generations" which makes it hard to account for all variants. Gen 1 and Gen 2 are the "security generations" of the *Libre* 2/2+: they encrypt the data sent over Bluetooth differently. For example, the *Libre* 2 sold in the US is Gen 2.

Libre sensors that are unsupported: Libre Pro, Libre H, and Libre Sense Glucose Sport Biosensors.

#### Start a Libre 2/2+ Sensor

The *Loop* app cannot start a new *Libre* 2/2+ sensor. To use the sensor directly with the *Loop* app:

1. Start the sensor with the *Libre* app, which begins the warmup
1. Right away, before the warmup ends, turn off Bluetooth for the *Libre* app: in the iPhone Settings app, find the *Libre* app in the list of apps and turn off its Bluetooth permission
1. Wait for the warmup to finish
1. In the *Loop* app, add the *Libre* CGM and scan the sensor

!!! warning "Do not let the *Libre* app connect after warmup"
    If the *Libre* app connects to the sensor by Bluetooth after the warmup, you cannot use that sensor with the *Loop* app.

    With Bluetooth off, the *Libre* app cannot give you glucose alarms. Set them up in the *Loop* app instead:

    * *Loop* 3: tap **Alarms** in the *Libre* CGM settings
    * *Loop* 4: use the glucose alerts of the *Loop* app

### Eversense E3/365

!!! warning "Eversense Transmitter Connects to a Single App"
    You can move back and forth between your OS-AID app with Eversense or the Eversense native app but you can only use one at a time.

    When transitioning:

    * Disconnect the Transmitter from the app you are leaving
    * Go into phone settings: Bluetooth, find the Transmitter ID and select "Forget this device"
    * Go to the app you want to use with Eversense, log in if needed and select the Transmitter
 
With Eversense added to *Loop* you get direct connection to your transmitter for glucose readings and can configure alert notifications. Because the transmitter can only connect to one app at a time, you must first disconnect from the Eversense app before you can connect to the *Loop* app.

The *Loop* app does not have glucose notification features, at this time. You can enable the on-transmitter notification within the *Loop* app so the transmitter will vibrate to alert you of an issue.

The Eversense implementation for Loop (and other OS-AID systems) enables you to upload your readings through the Eversense system and to use the Eversense NOW app. You can invite people to follow your CGM values.

Review the graphic and text below for the steps to add the Eversense CGM. Note the middle screen of that graphic is only shown for the 365 transmitter. The E3 does not require a login step.

![Steps to add Eversense CGM](img/eversense-login-screen.png){width="750"}
{align="center"}

Step 1: Choose the type of Eversense Transmitter

* Eversense E3: click the radio button for E3 and tap Continue to proceed to Step 2
* Eversense 365: click the radio button for 365 and tap Continue to proceed to the login screen
    * If you already have an Eversense login, and you should, just enter the credential here to login and continue to Step 2
    * Note that you must have internet access at this point, but only at this point. After the login, all required communication is through Bluetooth between the OS-AID and the Transmitter

Step 2: Select the correct transmitter name (see SN at the bottom of your transmitter) and accept the iOS pairing prompt (if shown) and wait till the pairing has completed

* If this is the first time you pair this transmitter with this phone / app, you might need to put the Transmitter into pairing mode before 

Step 3: Once connected to the Eversense Transmitter, tap on the row that says DMS Settings

* Choose if you want to upload your readings to Eversense DMS
* If you enable upload, you can invite followers to Eversense Now

#### Troubleshooting

If you are having trouble with connecting to the Eversense, try these steps, one at a time.

* Make sure the official Eversense app is not connected to the Transmitter
* In your phone settings under Bluetooth, find the Transmitter name and forget that device
* Reboot your phone

#### Important Information


!!! important "Wait till initialization phase is completed"
    During the initialization phase after insertion of a new sensor, the glucose reading might be incorrect.
    Before using automated insulin delivery, be sure to complete the initialization phase using the official Eversense app.

!!! warning "Transmitter is read by only one app: Eversense app or the *Loop* app"
    The transmitter is not able to support multiple connections to the same device due to the security protocol.
    
    From Official to *Loop* app:

    * In the official app, go to Connections and tap on the Transmitter and select Disconnect
    * In the *Loop* app, choose Eversense, login and then select the Transmitter
        * If this is the first time you pair this transmitter with this phone / app, you might need to put the Transmitter into pairing mode before it will show up

    From *Loop* to Official app:

    * In the *Loop* app, go to Settings, CGM and delete CGM
    * In the official app, go to Connections and tap on the Transmitter and select Connect

### *Dexcom Share* as a CGM

!!! warning "If you need to use *Dexcom Share*"

    If the Dexcom is on another phone, you can use *Dexcom Share* if Internet/cell coverage is good.
    
    *Dexcom Share* is not available for Dexcom ONE CGM.
    
    The *Dexcom Share* credentials (in other words, account login) is the same as what you used to log in to the active Dexcom app on your iPhone. ***Dexcom Share* account is not always the same login info as your Dexcom Clarity account.** The information is entered when you first log in to the app and then is never displayed again, nor visible under any information screens. If you have forgotten your G5/G6 account info, you can delete the Dexcom app and redownload it to try logging in again. This will not cause a restart of any sensor sessions in progress.
    
    If you do not enter your Share credentials correctly into Loop, you will get an error when Loop tries to access your Share account to backfill CGM data. An example of the error message is shown in the graphic below. If you see that message, delete your Share account from Loop settings and try again.
    
    ![img/shareclient.jpg](img/shareclient.jpg){width="300"}
    {align="center"}


### Nightscout Remote CGM

If the user is already uploading CGM data to their Nightscout URL, they can select that as a source for CGM data for Loop. The user must acknowledge they understand the risks of using a remote source that requires internet, as shown in the graphic below. 

In addition to the risks of missing data, if the internet is not reliable, you must also make sure the CGM data sent to Nightscout is reliable.

!!! important "DANGER - Make sure Nightscout CGM Data is Reliable"
    Just because you can use Nightscout as a CGM source does not mean you should.

    If you decide to use Nightscout as a CGM source, make sure the data stored in Nightscout is reliable. If the app you choose uploads bad results to Nightscout, you don't want Loop to use that bad data.
    
    _Sensors that can be added to Nightscout via other apps include Dexcom, some Libre, and some Medtronic sensors. Please refer to [Nightscout Docs: Configure your Uploader](https://nightscout.github.io/uploader/setup/)._
    
    There are third-party apps that bring some models of Libre data to your Loop phone. Customization instructions are provided at the `Loop and Learn` website: [New CGM and Pump](https://www.loopandlearn.org/custom-code-add-cgm-pump/) that explain how to modify Loop to add a CGM or Pump that is not part of the released `Loop` code.
    
    It is suggested that you use Open Loop during warmup until the new sensor begins to provide reasonable data. This is especially important with European *Libre* 2/2+ using a direct Bluetooth connection.

![Nightscout Remote CGM acknowledgement screen](img/nightscout-cgm-acknowledge.svg){width="350"}
{align="center"}


The user must enter both the URL and API_SECRET for their site to ensure the security of the data. 

!!! important "Format of the Nightscout URL"
    The *Nightscout* URL must start with `https://`. 
    It cannot have any extra spaces in the line. 
    The `s` character is required after `http` and before `://`.

![Nightscout Remote CGM entry screen](img/nightscout-cgm-entry.svg){width="350"}
{align="center"}

When using Nightscout Remote CGM, if the user needs to change credentials or switch to a different CGM, the user must go through the Loop->Settings ⚙️->CGM menu.


## Change CGM

To change CGM Types, you first delete your existing CGM selection and then add a new CGM.

### Change a Nightscout Remote CGM

For **Nightscout Remote CGM**, the Nightscout URL is opened when tapping on the CGM icon in the Heads-Up Display, while the credential sections with the `Delete CGM` row are shown when tapping on Loop `Settings` ⚙️, and selecting CGM.

After deleting a CGM, the [Head-Up-Display](#cgm-choices) at the top of the Loop main screen will show the `Add CGM` icon.

### Change Other CGM

Other CGM, you can tap on the CGM from either the Heads-Up Display or tap on `Settings` ⚙️, and select your CGM.

Scroll to the bottom of the screen and select `Delete CGM`.

### Dexcom G5, G6 and One (not G7)

For older Dexcom sensors, the transmitter is replaced separately about once every three months. To enter a new transmitter number, you must first delete the CGM and then add the CGM.

Detailed instructions are found at [CGM FAQs: What do I do when I switch Dexcom transmitters?](../faqs/cgm-faqs.md#what-do-i-do-when-i-switch-dexcom-transmitters).

With the Dexcom G7, the user only needs to let the Dexcom G7 app know when to use the new sensor. The Loop app automatically switches to the new sensor with no additional steps required by the Looper.
