!!! warning "🚧 Documentation Under Construction 🚧"
    
    This page is under development. 
    
    The addition of the Medtrum Nano pump to iOS Open-Source Automated Insulin Delivery systems is new.
    
    Please review the [MedtrumKit Issues](https://github.com/jbr7rr/MedtrumKit/issues) page for open issues reported for the MedtrumKit Pump Manager. In a few cases, the documentation on this page may anticipate some of the fixes planned for those minor issues.
 
## Medtrum Nano Pump

The Medtrum Nano Pump support is included in both the `main` and `dev` branches as of version 3.14.2.

* The pump patch is designed to be changed every 3 days
* The pump base is reusable - do not accidentally discard the base after removing the patch
* Versions 200U (MD0201 & MD8201) and 300U (MD8301) are supported 

- - -

## Medtrum Nano Screen

The Medtrum Nano screen, shown in the graphic below, displays the patch status along with various options for adjusting settings.

![consolidated view of the status and command screen for Metrum Nano pumps](img/medtrum-screen.svg){width="300"}
{align="center"}

### Patch Life

There is an 8-hour grace period following expiration.

* Normal Life
    * Patch expires at 72 hours
    * Patch stops delivery at 80 hours

!!! important ""
    The patch can be operated with the [Extended Lifetime Setting](#extended-lifetime-setting), but this is not recommended.

### Patch Summary

There is a summary of the patch status at the top of the screen.

* Just below the graphic of a Nano pump is an "Expires in:" line showing a graphical representaion of how long the patch has been operating and includes a text string reporting duration until expiration
    * The solid bar is proportional to patch hours from activation through expiration
        * It is blue for at least the first 48 hours
        * The line turns orange to warn the patch is within 24 hours of expiration
        * When the patch expires, the line turns red and the text indicates how much time until No Delivery
        * The warning orange and red lifecycle lines also appear in the [HUD Pump Status](../setup/displays.md#pump-status-icon){: target="_blank" } icon at the top of the *Loop* main screen
* The left side of the next row reports the current (absolute) basal rate
* The right side of the next row reports the reservoir level

### Patch Alerts

If [Patch Errors and Alerts](#patch-error-messages) occur, they will show up just below the Patch Summary.

## Actions

### Suspend Delivery

Tapping on `Suspend Delivery` halts all insulin delivery from the patch for a duration of 2 hours. You can resume insulin delivery before that by tapping on resume delivery.

* The user is alerted that pump is suspended by an icon on the OS-AID main screen header.
* The patch itself might vibrate or beep every 15 minutes

![pump status icon when suspended](../setup/img/pump-alert-suspended.svg){width="150"}
{align="center"}

* For the *Loop* app, the [HUD Status Row](../setup/displays.md#hud-status-row){: target="_blank" } message can be tapped to resume delivery.

![status row message when pump is suspended](../setup/img/status-row-pump-suspended.svg){width="300"}
{align="center"}

#### No Manual Bolus While Patch is Suspended

If you request a manual bolus with *Loop* while a patch is suspended, *Loop* will send a notification that Bolus Failed with instructions that Pump is Suspended, Resume Delivery.  In other words, you must resume delivery before you will be allowed to bolus with pods.

### Stop Temp Basal

If a temporary basal rate is currently active, the Stop Temp Basal button is provided to immediately cancel that temporary basal and restore scheduled basal delivery.

The graphic below shows a nominal display with scheduled basal running on the left and temporary basal running on the right.

![Medtrum Nano screen when connected](img/medtrum-connected.svg){width="600"}
{align="center"}

### Sync Patch Data

If the last sync was in the far past, you can force an immediate sync by tapping on Sync patch data.

!!! info "Items Updated by Sync"
    * Patch state (active, reservoir empty, fault, etc)
    * Patch datetime
    * Reservoir levels
    * Bolus/basal state
    * Patch battery voltage
    * Patch starttime


### Disconnect or Reconnect

The Nano pump is normally always connected to the phone with Bluetooth. The action button will show Disconnect and the Status will report Connected with a green dot. (See [Stop Temp Basal](#stop-temp-basal) for example screenshots.)

If you wanted to disconnect Bluetooth, tap on Disconnect and the display modifies as shown below. The action button will show Reconnect and the Status will report Disconnected with a red dot.

![Medtrum Nano screen when disconnected](img/medtrum-disconnected.svg){width="400"}
{align="center"}

If the phone and pump are within Bluetooth range, the app will reconnect them almost immediately.

When the phone and pump are separated, the app will report Bluetooth is disconnected. It should reconnect promptly when the phone and pump are within range again. The Reconnect row allows you to hurry the process if desired.

### Deactivate Patch

The Deactivate Patch should only be tapped when you are ready to halt insulin permanently and remove the patch. Once you select this row, you are asked if you want to deactivate and then you must provide authentication to do so.

Once the patch is deactivated, use the Medtrum-provided tool to retract the needle before removing the patch.  Remove the patch and then promptly remove the pump base (brain) from the patch and put it in a safe place. The easiest way to remove the base is to turn the patch upside down and gently press on the plastic tab to release the base.

### Patch State

The Patch State refers to the patch itself, whereas [Status](#status) refers to the Bluetooth status.

The icon shown in the *Loop* main screen may not be as specific as the string in the Patch State row. So if you see Patch Error with the stop sign on the main screen, tap on the icon to determine the exact issue.

* **Active** (normal operation)
* **Fault**
* **Occlusion**
* **Battery Empty**
* **Suspended** (usually a manual action)
* **Suspended - Hourly max** (insulin delivered in the last hour exceeds patch setting)
* **Suspended - Daily max** (insulin delivered since midnight exceeds patch setting)
* **Expired**

The Suspended states can be updated by resuming, or modifying the hourly or daily maximum values in [Patch Settings](#patch-settings) and then clearing the alert.


### Status

The Status row reports the Bluetooth status:

* **Connected** (normal configuration)
* **Disconnected** (out of Bluetooth range)
* **Reconnecting...** (after tap on Reconnect)

- - -

## Configuration

The configuration section displays:

* [**Insulin Type**](#insulin-type) shows the Insulin Brand selected; be sure to modify this between patches if you change your insulin
* [**Patch Settings**](#patch-settings) tap on this row to modify settings for the patch


### Insulin Type

You selected [Insulin Type](../setup/add-pump.md#insulin-type){: target="_blank"} when connecting to this pump.

Tap on this row if you switch to a different type of insulin.

* The model used by *Loop* for all the rapid insulin brands are the same, but it's a good idea to record if you change brands - some people notice differences
* If you switch between rapid and ultra-rapid insulin, you need to let *Loop* know so it will use the appropriate model

### Patch Settings

Typically the default Patch Settings are selected during onboarding of the Medtrum Nano pump. However, you can modify these setting during or between pods.

Any changes made to Patch Settings after onboarding requires authentication to be saved.

1. **Max hourly insulin** & **Max daily insulin**: Medtrum Nano does not work with max bolus and max basal settings, it uses max hourly & max daily insulin. Just like the names suggests, it controls the maximum amount of insulin per hour or per day (measured since midnight). 
1. **Alarm setting**: The Medtrum Nano has the ability to make a beep if there is an occlusion, patch fault, empty battery, etc. These alarms can also be silenced using this setting.
1. **Patch lifetime**: Normally, the Medtrum Nano runs for 3 days and 8 hours. This is recommended to ensures the functioning of the patch and cannula. You can disable this limit but it is not recommended.  See [Extended Lifetime Setting](#extended-lifetime-setting) for more information.
1. **Notification for expiration**: If the **Patch lifetime** setting is set to normal lifetime, you have the ability to update this setting. You can control at what point the patch will alert you that patch is nearing expiration.
1. **Notification for low reservoir**: You can select the reservoir level at which you want to be notified or disable the notification.


- - -

## Information

The next section on the Medtrum Nano screen reports information about the current patch and the previous patch:

* **Cannula Age**: Time since the cannula was inserted (coming soon)
* **Activation**: Time at which patch was Activated
* **Expiration:** Time at which patch will Expire (8 hours before No Delivery time)
* **No Delivery**: Time at which patch will stop delivering insulin
    * If using extended life, please read [Extended Lifetime Setting](#extended-lifetime-setting)
    * If a Patch Fault was detected, this will give the time at which the fault was detected
* Access to [**Patch Details**](#patch-details)
* Access to [**Previous Patch Details**](#previous-patch-details)

#### Patch Details

Some additional details for the most recent patch are provided by tapping on this row.

Some items reported:

* Pump base serial number
* Pump base firmware version
* Pump base model
* Battery level (V)
* Insulin used (U)

#### Previous Patch Details

When you tap on the `Previous Patch Details` row, summary information is displayed about the patch before the one currently in use.

## Patch Time

Click on [Time Zone](../setup/displays.md#time-zone){: target="_blank" } to understand how *Loop* treats "pump" time for pods.

When the Pump time zone matches the phone time zone, the Pump Time is displayed with black font. 

When the phone time zone and pump time zone do not match, there is a clock icon on the main screen in the Pump Status Icon of the HUD.

* Tap on the Pump Status Icon in the HUD (top red rectangle in graphic below)
* Information about Time Change is provided on the Nano screen
* The Pump Time displays the clock icon and yellow font
    * The `Sync to Current Time` row appears
    * Tap on the `Sync to Current Time` row to choose whether to make Pump Time match Phone Time or not (bottom red rectangle in graphic below)

🚧 TODO: The graphic below will be prepared later 🚧

![graphic showing display when Medtrum Nano pump and phone time do not match](img/medtrum-timezone.svg){width="600"}
{align="center"}

### Other Time Changes

What about other time changes?  Suppose the iOS -> General -> Time & Date is modified to manually change the time, but the time zone is not adjusted. (Sometimes this is done to defeat limits on games. **Do Not** do this on an OS-AID phone.  If you have an "old" glucose reading in the "future" - *Loop* will not predict correctly which may have dangerous consequences.) There will not be an obvious display in the main display or Nano screen (which keys off time zone) but you will get regular warnings that phone does not have automatic time set.

> When automatic time is disabled on the iPhone settings, *Loop* will not automatically modify insulin delivery and the pump will revert to scheduled basal after the last temporary basal rate duration completes.

The *Loop* app will display this warning modal screen if it detects a problem with the Phone time. It leaves it up the user to decide what action should be taken. To make this warning stop, go to iOS -> General -> Time & Date and enable Set Automatically. 

![graphic warning user of a problem with the time on the phone](../setup/img/omnipod-time-change.svg){width="300"}
{align="center"}

- - -

## Prepare Patch

!!! danger "Attach Pump Base Before Filling the Pump Patch with Insulin"
    Make sure the pump base matches the patch.

    * Before connecting your pump base with your patch, always check the REF on your patch with the REF on your pump base
    * The first 3 digits should always match, the patch always ends with 0, while the pump base always ends with 1
    * Do not use the patch with that base if they do not match

        ![Medtrum REF](../setup/img/medtrum-ref.JPG){width="450"}
        {align="center"}


### Activation flow

!!! warning "IMPORTANT"
    Connect your pump base to the patch before adding insulin to your patch.
    Otherwise, you might corrupt the activation flow.

After the [pump base serial number](../setup/add-pump.md#check-pump-base-serial-number){: target="_blank" } prompt, the *Loop* app takes you through two screens:

* **Fill and Prime the Patch**: tap **How to Fill and Prime the Patch** for the step-by-step guide, then tap **Start priming**
* **Attach and Activate the Patch**: tap **How to Attach the Patch** for the step-by-step guide, then tap **Activate Patch**

![overview of the Medtrum activation screens: pump base settings, fill and prime, attach and activate](../setup/img/medtrum-activation-flow.png){width="600"}
{align="center"}

#### How to Fill and Prime the Patch

![the seven steps of the How to Fill and Prime the Patch guide](img/medtrum-prime-guide.png){width="700"}
{align="center"}

1. **Connect pump base**: Insert the pump base straight down into a new patch and push it all the way until it clicks into place
    * The pump beeps 4 times; check that the serial number on the pump base matches the one in the pump base settings
1. **Prepare syringe**: Push air into the insulin vial
1. **Prepare syringe**: Fill the syringe with insulin
1. **Remove air**: Insert the needle straight into the fill port and gently pull the plunger back to draw one to two air bubbles into the syringe
1. **Remove air**: Remove the needle from the fill port, hold the syringe upright, tap it to move the air bubbles to the top, and push the plunger until a drop of insulin appears at the tip
1. **Fill patch**: Insert the needle straight into the fill port again and slowly fill the patch with insulin
    * At least 70 U is required to activate the patch
    * Do not inject air into the fill port; it may cause unintended or interrupted insulin delivery
1. **Prime patch**: With the safety lock still on, press the needle button, then tap "Start priming"
    * Do not attach the patch to your body yet
    * Priming takes about 3 minutes; keep your phone within about 30 cm (1 ft) of the pump

When the patch is filled, the Fill and Prime the Patch screen shows "Patch is filled and ready" with the reservoir amount, and the **Start priming** button is enabled.

!!! warning "IMPORTANT"
    While the priming is running, DO NOT USE THE CANCEL BUTTON.
    This might corrupt the activation flow, so please be patient while the priming process is running.

#### How to Attach the Patch

When priming is complete, the Attach and Activate the Patch screen opens.

![the six steps of the How to Attach the Patch guide](img/medtrum-attach-guide.png){width="600"}
{align="center"}

1. **Prepare site**: Choose a site on your abdomen, hips, lower back, upper arms or thighs; wash your hands, clean the site with an alcohol wipe and let it dry completely
    * Pick a site with enough fat, at least 2.5 cm (1 inch) from the last one and away from your navel
    * On the abdomen, back or buttocks, apply the patch horizontally; on the upper arm or thigh, apply it vertically
1. **Apply patch**: Slide the safety lock off horizontally
1. **Apply patch**: Peel off the adhesive liners
1. **Apply patch**: Attach the patch to your skin
1. **Apply patch**: Run your finger around the entire edge of the adhesive pad and press the patch in place for 5 to 10 seconds
1. **Insert needle**: Press the needle button with one quick motion to insert the needle, then tap "Activate Patch"

In a few seconds you will see the nominal [Medtrum Nano Screen](#medtrum-nano-screen).

- - -

## Patch Error Messages

🚧 TODO: This section is under construction 🚧

Most Patch Error messages are for information and there is no action that can be taken other than to replace the patch. (This statement needs review)

There are two states that can be handled by taking the appropriate action.

### Alert: Suspended - Hourly Max

The patch has an internal setting for the maximum amount of total insulin that can be delivered per hour. If this is exceeded then the patch indicates an alert and suspends insulin delivery.

* Consider if there might be a cannula issue if your **Max hourly insulin** is reasonable and you do not think you should exceed that amount
    * Remember to include scheduled basal rate, temporary basal rate and any boluses for that hour
* Go to the [Patch Settings](#patch-settings)
    * Examine the current value for **Max hourly insulin**
    * You can modify that value to a larger amount and save it
    * Once a larger amount is saved, you can then return to the Nano screen and clear the alert at the top of the screen
    * Insulin Delivery should resume providing normal close-loop operation


### Alert: Suspended - Daily max

The patch has an internal setting for the maximum amount of total insulin that can be delivered in a day. If this is exceeded then the patch indicates an alert and suspends insulin delivery. Note that the insulin delivery is calculated from midnight local time.

* Consider if there might be a cannula issue if your **Max daily insulin** is reasonable and you do not think you should exceed that amount
    * Remember to include scheduled basal rate, temporary basal rate and any boluses for that day
* Go to the [Patch Settings](#patch-settings)
    * Examine the current value for **Max daily insulin**
    * You can modify that value to a larger amount and save it
    * Once a larger amount is saved, you can then return to the Nano screen and clear the alert at the top of the screen
    * Insulin Delivery should resume providing normal close-loop operation

- - -

## Extended Lifetime Setting

!!! warning "Extended Life"
    The Medtrum Nano allows operation using Extended Life, although this is not recommended.

    New firmware stictly limits delivery after 120 hours. After 120 hours, the patch will continue delivering scheduled basal rates until the batteries die. 
    
    The OS-AID pump manager assumes this 120-hour limit is enforced and provides suitable messages. Older Medtrum brains might allow full operation to continue. Please be exceedly cautious if you choose to extend your pump operation past the recommended 80 hours.


* Exended Life
    * Patch expires at 112 hours (this is an OS-AID notation)
    * Patch might stop accepting bolus or temporary basal rate commands at 120 hours

![extended life warning](img/medtrum-extended.svg){width="300"}
{align="center"}
