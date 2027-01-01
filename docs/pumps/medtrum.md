## Medtrum Nano Pump

The Medtrum Nano is a patch pump. It works with the *Loop* app v3.14.2 and newer.

* The **patch** holds the insulin and the needle; change it every 3 days
* The **pump base** clips into the patch and is reusable; do not throw it away when you remove a patch
* The 200 U (MD0201 and MD8201) and 300 U (MD8301) versions are supported

To add a Medtrum Nano to the *Loop* app for the first time, follow [Add Pump: Medtrum Nano Setup](../setup/add-pump.md#medtrum-nano-setup){: target="_blank" }. This page covers everything after that: changing patches, the Medtrum Nano screen, and alerts.

!!! tip "MedtrumKit Issues"
    Known issues with the Medtrum pump manager are listed on the [MedtrumKit Issues](https://github.com/jbr7rr/MedtrumKit/issues) page.

### Patch Life

* The patch expires at 72 hours
* After that, there is an 8-hour grace period; the patch stops delivering insulin at 80 hours

You can extend the patch life with the [Extended Lifetime Setting](#extended-lifetime-setting), but this is not recommended.

- - -

## Change Patch

Change the patch when it expires, when the reservoir runs low, or when the patch has an error that cannot be cleared.

### Deactivate and Remove the Patch

1. Open the [Medtrum Nano Screen](#medtrum-nano-screen) and tap **Deactivate Patch**
1. Tap **Authenticate & deactivate patch** and authenticate with Face ID, Touch ID or your passcode
    * You cannot deactivate while a bolus is in progress
1. Tap **How to Remove the Patch** for the step-by-step guide:
    * Retract the needle with the needle-eject tool
    * Gently remove the entire patch from your body; use a medical adhesive remover or baby oil if needed
    * Once the patch is off your skin, do not press the needle button again; doing so will result in injury
    * Fold down and break the tab of the patch, then push the pump base up from the bottom to remove it
    * Throw away the patch according to your local rules; keep the pump base

The *Loop* app then takes you to the pump base settings to [activate a new patch](#activate-a-new-patch).

!!! info "Force Remove"
    If the *Loop* app cannot deactivate the patch, for example because it cannot reach the pump base, tap **Force remove** and confirm. Deactivate first when you can.

### Check the REF Numbers

!!! danger "Make Sure the Pump Base Matches the Patch"
    Before you connect the pump base to a new patch, compare the REF on the patch with the REF on the pump base.

    * The first 3 digits must match
    * The patch REF ends with 0; the pump base REF ends with 1
    * Do not use the patch with that pump base if they do not match

    ![Medtrum REF](../setup/img/medtrum-ref.JPG){width="450"}
    {align="center"}

### Activate a New Patch

The *Loop* app takes you through two screens:

* **Fill and Prime the Patch**: follow the steps in [How to Fill and Prime the Patch](#how-to-fill-and-prime-the-patch), then tap **Start priming**
    * In the *Loop* app, tap the **How to Fill and Prime the Patch** button on this screen to see the same step-by-step graphics
* **Attach and Activate the Patch**: follow the steps in [How to Attach the Patch](#how-to-attach-the-patch), then tap **Activate Patch**
    * In the *Loop* app, tap the **How to Attach the Patch** button on this screen to see the same step-by-step graphics

![overview of the Medtrum activation screens: pump base settings, fill and prime, attach and activate](../setup/img/medtrum-activation-flow.png){width="600"}
{align="center"}

!!! warning "Important for a Successful Activation"
    * Connect the pump base to the patch **before** you put insulin in the patch
    * Do **not** tap Cancel while priming is running; priming takes about 3 minutes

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
1. **Prime patch**: With the safety lock still on, press the needle button, then tap **Start priming**
    * Do not attach the patch to your body yet
    * Keep your phone within about 30 cm (1 ft) of the pump while it primes

When the patch is filled, the Fill and Prime the Patch screen shows "Patch is filled and ready" with the reservoir amount, and the **Start priming** button is enabled.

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
1. **Insert needle**: Press the needle button with one quick motion to insert the needle, then tap **Activate Patch**

In a few seconds, the [Medtrum Nano Screen](#medtrum-nano-screen) opens.

- - -

## Medtrum Nano Screen

To open the Medtrum Nano screen, tap the pump icon in the [HUD](../setup/status-details.md#pump-status-icon){: target="_blank" } at the top of the *Loop* main screen.

![consolidated view of the status and command screen for Metrum Nano pumps](img/medtrum-screen.svg){width="300"}
{align="center"}

### Patch Summary

The top of the screen summarizes the patch:

* **Expires in**: the time until the patch expires, with a bar for patch life
    * The bar is blue for at least the first 48 hours
    * It turns orange in the last 24 hours before expiration
    * After expiration, it turns red and the text shows the time until the patch stops delivering insulin
    * The orange and red warnings also show on the [Pump Status Icon](../setup/status-details.md#pump-status-icon){: target="_blank" } in the HUD
* **Basal rate**: the insulin rate being delivered now
* **Insulin Remaining**: the reservoir level

Notices and alerts show just below the Patch Summary:

* After the patch expires: "Change your Patch now. Insulin delivery will stop in" the time left, "or when no more insulin remains"
* Time Change Detected: see [Patch Time](#patch-time)
* Alert: Hourly max insulin or Alert: Daily max insulin: see [Suspended - Hourly Max or Daily Max](#suspended-hourly-max-or-daily-max)

### Actions

#### Suspend Insulin Delivery

Tap **Suspend Insulin Delivery** and choose 30 minutes, 1 hour, 1.5 hours or 2 hours to stop all insulin delivery from the patch. To start delivery sooner, tap **Resume Insulin Delivery**.

* The patch might vibrate or beep every 15 minutes while it is suspended
* A suspended icon shows in the HUD

    ![pump status icon when suspended](../setup/img/pump-alert-suspended.svg){width="150"}
    {align="center"}

* You can also tap the [HUD Status Row](../setup/status-details.md#hud-status-row){: target="_blank" } message to resume delivery

    ![status row message when pump is suspended](../setup/img/status-row-pump-suspended.svg){width="300"}
    {align="center"}

!!! info "No Bolus While Suspended"
    If you try to bolus while the patch is suspended, the *Loop* app shows Bolus Failed with the message Pump is Suspended, Resume Delivery. Resume delivery before you bolus.

#### Stop Temp Basal

When a temporary basal rate is running, tap **Stop Temp Basal** to cancel it and go back to the scheduled basal rate.

The graphic below shows scheduled basal running on the left and a temporary basal running on the right.

![Medtrum Nano screen when connected](img/medtrum-connected.svg){width="600"}
{align="center"}

#### Manual Temp Basal

Tap **Manual Temp Basal** to set a temporary basal rate yourself. Choose the rate and a duration from 30 minutes to 12 hours, in 30-minute steps. This row is hidden while a manual temp basal is running.

While a manual temp basal is running:

* The patch delivers the rate you chose for the duration you chose, with no automated adjustments
* The Closed Loop symbol on the *Loop* main screen changes to the Open Loop symbol
* The *Loop* app keeps reading glucose every 5 minutes and making predictions
* To end it early, tap **Stop Temp Basal**

This works the same way as a [Manual Temp Basal with Omnipod](omnipod.md#manual-temp-basal){: target="_blank" }.

#### Sync Patch Data

The Last Sync row shows when the *Loop* app last synced with the patch. Tap **Sync Patch Data** to sync now. A sync updates:

* Patch state (active, reservoir empty, fault and so on)
* Patch date and time
* Reservoir level
* Bolus and basal state
* Patch battery voltage
* Patch start time

#### Disconnect or Reconnect

The pump base normally stays connected to the phone with Bluetooth. The button shows **Disconnect**, and Status shows Connected with a green dot.

If you tap **Disconnect**, the button changes to **Reconnect** and Status shows Disconnected with a red dot.

![Medtrum Nano screen when disconnected](img/medtrum-disconnected.svg){width="400"}
{align="center"}

When the phone and pump are in Bluetooth range, they reconnect almost at once. If they are out of range, they reconnect when they are back in range; tap **Reconnect** to hurry this along.

#### Deactivate Patch

Only tap **Deactivate Patch** when you are ready to stop insulin delivery and remove the patch. See [Deactivate and Remove the Patch](#deactivate-and-remove-the-patch).

### Patch State and Status

* **Patch State** shows the state of the patch; see [Patch States and Alerts](#patch-states-and-alerts)
* **Last Sync** shows when the *Loop* app last synced with the patch
* **Status** shows the Bluetooth connection:
    * **Connected**: normal
    * **Disconnected**: out of Bluetooth range, or you tapped Disconnect
    * **Reconnecting...**: after you tap Reconnect

### Configuration

* **Insulin Type**: the insulin brand you selected; tap to change it
    * If you switch between rapid and ultra-rapid insulin, change this so the *Loop* app uses the right insulin model
    * All rapid insulin brands use the same model, but it is still good to record a change of brand; some people notice a difference
* **Patch Settings**: tap to change the [Patch Settings](#patch-settings)

#### Patch Settings

You choose these settings when you add the pump. You can change them at any time, with or without an active patch. Saving a change requires authentication.

| Setting | What it does |
|:--|:--|
| **Max hourly insulin** | The most insulin the patch delivers in one hour, counting basal, temp basal and boluses; the Medtrum Nano uses this instead of maximum bolus and maximum basal settings |
| **Max daily insulin** | The most insulin the patch delivers in one day, counted from midnight |
| **Alarm setting** | Whether the patch beeps for an occlusion, patch fault, empty battery and so on, or is silent |
| **Patch lifetime** | Normal lifetime (recommended): the patch stops delivering insulin at 80 hours; see [Extended Lifetime Setting](#extended-lifetime-setting) for the other choice |
| **Notification for expiration** | With normal lifetime, when you are reminded that the patch is about to expire |
| **Notification for low reservoir** | Off by default; or choose a level from 5 to 50 U, in steps of 5 U, to be notified when the reservoir drops below it |

If the patch goes over Max hourly insulin or Max daily insulin, it suspends delivery. See [Suspended - Hourly Max or Daily Max](#suspended-hourly-max-or-daily-max).

### Information

* **Cannula Age**: the time since the needle was inserted
* **Activation**: when the patch was activated
* **Expiration**: when the patch expires, 8 hours before No Delivery
* **No Delivery**: when the patch stops delivering insulin
    * If a patch fault was detected, this shows when the fault was detected
    * If you use extended lifetime, read [Extended Lifetime Setting](#extended-lifetime-setting)
* **Patch Details**: tap to see the pump base serial number, firmware version and model, the battery level (V) and the insulin used (U)
* **Previous Patch Details**: tap to see a summary of the patch before this one

### Patch Time

The *Loop* app compares the patch time zone with the phone time zone. See [Time Zone](../setup/status-details.md#time-zone){: target="_blank" } for how the *Loop* app handles pump time.

The Pump Time section shows the patch time and when it was last checked. When the patch time and phone time don't match:

* A clock icon shows on the Pump Status Icon in the HUD
* A Time Change Detected notice shows at the top of the Medtrum Nano screen
* Scroll down to Pump Time and tap **Manually sync Pump time**, then tap **Yes, Sync to Current Time** to change the patch time to the phone time, or **No, Keep Pump As Is**

- - -

## Patch States and Alerts

The Patch State row shows one of these states. The HUD icon may be less specific; for example, it may show a general error. Tap the icon to open the Medtrum Nano screen and see the exact state.

| Patch State | What to do |
|:--|:--|
| **Active** | Nothing: normal operation |
| **Suspended** | Usually you suspended delivery; tap **Resume Delivery** |
| **Suspended - Hourly max** | See [Suspended - Hourly Max or Daily Max](#suspended-hourly-max-or-daily-max) |
| **Suspended - Daily max** | See [Suspended - Hourly Max or Daily Max](#suspended-hourly-max-or-daily-max) |
| **Expired** | [Change Patch](#change-patch) |
| **Occlusion** | [Change Patch](#change-patch) |
| **Fault** | [Change Patch](#change-patch) |
| **Battery Empty** | [Change Patch](#change-patch) |

### Suspended - Hourly Max or Daily Max

The patch suspends delivery when the insulin it delivered goes over Max hourly insulin (in the last hour) or Max daily insulin (since midnight). Basal, temp basal and boluses all count.

1. If your maximum is reasonable and you did not expect to go over it, check for a problem with the cannula
1. Open [Patch Settings](#patch-settings) and look at **Max hourly insulin** or **Max daily insulin**
1. If it is too low, increase it and save
1. Go back to the Medtrum Nano screen and tap **Clear alert** on the Alert: Hourly max insulin or Alert: Daily max insulin message at the top
1. Insulin delivery resumes, and the *Loop* app goes back to normal closed loop operation

- - -

## Extended Lifetime Setting

!!! warning "Extended Lifetime Is Not Recommended"
    The Medtrum Nano allows extended lifetime, but it is not recommended.

    Newer pump base firmware strictly limits delivery after 120 hours: the patch keeps delivering scheduled basal until the battery dies, but may stop accepting boluses and temp basal rates. The *Loop* app assumes this 120-hour limit and shows messages for it.

    Older pump bases might allow full operation to continue. Be extremely cautious if you use a patch past the recommended 80 hours.

With extended lifetime:

* The patch expires at 112 hours; this time is set by the *Loop* app, not the patch
* The patch might stop accepting boluses or temp basal rates at 120 hours

![extended life warning](img/medtrum-extended.svg){width="300"}
{align="center"}
