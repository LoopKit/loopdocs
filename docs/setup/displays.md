This page has detailed information about the *Loop* main screen: the Heads-Up Display, charts and toolbar. The icons and messages in the Heads-Up Display are explained on [Status Details](status-details.md).

## Main Loop Screen

The main Loop screen contains a Heads-Up Display ([HUD](#heads-up-display)) at the top (when in portrait mode) with various charts in the middle and a toolbar at the bottom. As part of the HUD, important messages will appear in the [Status Row](status-details.md#hud-status-row) location.

=== "Loop 3"

    ![Loop 3 main screen with the heads-up display, charts and toolbar labeled](img/main-loop3-labeled.svg){width="400"}
    {align="center"}

=== "Loop 4"

    The *Loop* 4 main screen looks different. The *Loop* 3 screen is on the left and the *Loop* 4 screen is on the right, with the Heads-Up Display, charts and toolbar labeled for both.

    ![Loop 3 and Loop 4 main screens side by side, with the heads-up display, charts and toolbar labeled](img/main-loop3-loop4.svg){width="600"}
    {align="center"}

    !!! info "What Changed in *Loop* 4"
        * One Active Insulin chart replaces the Active Insulin and Insulin Delivery charts, with your last manual bolus shown under it
        * The time since the last loop shows under the Loop status icon
        * Tapping the Active Insulin chart opens a new Insulin screen with an [Insulin Delivery Log](#event-history-reservoir-and-non-pump-insulin)
        * The toolbar has 4 buttons with labels: Add Carbs, Bolus, Presets and Settings; see [Toolbar](#toolbar)
        * Settings, Display lets you add a Now Line to each chart, choose a fixed glucose scale and choose how many hours each chart shows; see [Display Settings](#loop-4-display-settings) below

    <a id="loop-4-display-settings"></a>**Display Settings**

    Tap Settings, then Display, to change how the charts look. The *Loop* 4 main screen picture above uses `6 Hours`.

    ![Loop 4 Display settings with Now Line, Glucose Scale and Time Window](img/loop4-display-settings.png){width="250"}
    {align="center"}

    * **Now Line**: a vertical line on each chart at the current time
    * **Glucose Scale**: `Auto` fits the glucose chart to your recent and forecast glucose; `Fixed 40–400` always uses the same scale (2–22 in mmol/L)
    * **Time Window**:
        * `Full Forecast` (default): as much history as fits, plus the full forecast
        * `3 Hours`: 3 hours back and 3 hours ahead
        * `6 Hours` or `12 Hours`: that many hours back, plus the full forecast

#### Landscape

When the device is in landscape mode, the HUD is no longer visible, but the chart history is increased.  In landscape, the exact number of hours varies by phone, but on my test phone, each chart displays the last 8 hours of history along with the next 6 hours of glucose prediction. The toolbar is always visible while the chart display can be scrolled up and down to view charts of interest.

## Heads-Up Display

The Heads-Up Display (HUD) shows 3 icons:

=== "Loop 3"

    * Left: [Glucose status](status-details.md#glucose-status-icon)
    * Middle: [Loop status](status-details.md#loop-status-icon)
    * Right: [Pump status](status-details.md#pump-status-icon)

=== "Loop 4"

    * Left: [Glucose status](status-details.md#glucose-status-icon)
    * Middle: [Loop status](status-details.md#loop-status-icon), with the time since the last loop under it, for example `0 mins ago`
    * Right: [Pump status](status-details.md#pump-status-icon)

There is a `Status Row` underneath those three icons that is used to display bolus progress, some alerts and important messages. The `Status Row` is also a button that performs an action depending on the message.  These are described in the table in the [HUD Status Row](status-details.md#hud-status-row) section. The `Status Row` is only visible in portrait mode, so make sure to orient your device to look for these messages.

## Charts

There are several charts on the main screen to help you navigate and understand Loop.  Tapping on a chart on your phone opens up additional information.

### Glucose Chart

![Graph of Blood Glucose showing measured points and predicted dashed line](img/glucose_graph.jpg){width="400"}
{align="center"}

The Glucose Chart displays glucose values in your preferred units.

!!! info "mg/dL or mmol/L"
    If your preferred glucose unit is not selected, follow these instructions to change [Glucose Units](onboarding.md#glucose-units).

The vertical scale is automatically adjusted by Loop to be as useful as possible while including the highest and lowest readings in the chart.

The horizontal axis is set to go forward from the current time through your DIA (insulin duration), so you can see what Loop thinks glucose will be eventually. It then goes back in time as far as there is room, based upon the width in pixels of your screen. Note, if you turn your device to landscape mode you will have more screen real estate and thus will be able to see further back in time.

The glucose [Correction Range](therapy-settings.md#correction-range) is shown as a blue bar on the glucose chart.  Single-value ranges (such as 100-100 mg/dL), will have a narrower blue bar.  When a temporary override range is enabled, a darker blue bar indicates the correction range during that override.

!!! question "Why is my Prediction so High?"
    New Loopers are often concerned when they bolus for a meal and Loop then reduces basal and predicts a high future glucose.

    That prediction is what would happen if Loop took no further action (or if you walked away from your phone). Loop suggests a bolus for that meal that keeps near-term glucose above your Glucose Safety Limit. As the food is absorbed and glucose rises, Loop will provide additional insulin. The automated part of this waits until your actual glucose is above the low-end of your correction range. But you can manually bolus earlier, or set an override for a few hours with a lower correction range.

!!! warning "Negative Glucose Prediction"
    If you have a crazy negative glucose prediction - it is likely that you set an [Override](../operation/features/overrides.md#avoid-extreme-insulin-needs-setting){: target="_blank" } with a tiny Overall Insulin Needs percentage.

    * Do not panic - this is a prediction only; not reality - follow the link above.

If you tap on the Glucose Chart itself, it will open the Predicted Glucose chart described below.

#### Predicted Glucose Chart

The predicted glucose view is a great way to gain insight into the various components that are included in the *Loop* glucose prediction. The GIF below illustrates how the graph is changed by turning off one component of the prediction.

![Tap Graph of Blood Glucose to reveal separate elements of prediction selectable to demonstrate effects](img/glucose_hidden.gif){width="250"}
{align="center"}

Below the chart you will see an explanation of the variables Loop takes into account in predicting your future glucose value. For more information about each effect, click on one of the links below:

* [Carbohydrates](../operation/algorithm/prediction.md#carbohydrate-effect){: target="_blank" }
* [Insulin](../operation/algorithm/prediction.md#insulin-effect){: target="_blank" }
* [Glucose Momentum](../operation/algorithm/prediction.md#glucose-momentum-effect){: target="_blank" }
* [Integral Retrospective Correction](../operation/algorithm/prediction.md#insulin-effect){: target="_blank" } (or [Retrospective Correction](../operation/algorithm/prediction.md#retrospective-correction-effect){: target="_blank" })
* Suspension of Insulin Delivery

You can tap on any of the entries to see the effects of that component by looking at the dashed lines. The last item, Suspension of Insulin Delivery, is new and was added to assist people wondering how long can they safely delay changing a site or suspending a pump.

!!! note "Display Only"
    These elements are not turned on and off in the Loop predictions. They just modify the graph so you can view the relative effects.

!!! tip "Algorithm Experiments"
    Algorithm Experiments is a feature added with version 3.4. One of the items available is Integral Retrospective Correction (IRC). When you have this enabled, the Predicted Glucose Chart displays the retrospective and integral retrospective components as shown on the graphic above. When this is disabled, (the default setting), only the retrospective component is calculated and used.

    The example above illustrates a time when having IRC enabled helped Loop to "put on the breaks" earlier, leading to a soft landing in the target range. IRC is often advertised as helping "stuck on high", but can also assist when glucose is dropping faster than the model (without IRC) would expect.

### Active Insulin Chart

=== "Loop 3"

    ![Plot of insulin on board (IOB); active amount above or below basal using insulin type](img/active_insulin.jpg){width="400"}
    {align="center"}

    The Active Insulin chart displays the total insulin contribution from both temp basals and boluses.

=== "Loop 4"

    ![Loop 4 Active Insulin chart with bolus markers at the top, active insulin below and the last bolus under the chart](img/loop4-active-insulin.png){width="400"}
    {align="center"}

    *Loop* 4 has one Active Insulin chart in place of the Active Insulin and Insulin Delivery charts:

    * A strip at the top marks each bolus: a triangle for a bolus you give and a dot for an automatic bolus
    * The area below shows your active insulin (insulin on board) from temp basals and boluses
    * A line under the chart shows your last manual bolus, for example `Last Bolus: 2 U at 9:00 AM`

    There is no Insulin Delivery chart in *Loop* 4, so skip the [Insulin Delivery Chart](#insulin-delivery-chart) section.

Active IOB can be either positive or negative.  Negative IOB results from the suspension of normally scheduled basals.

The active insulin displayed in the upper right corner of the chart updates as soon as Loop issues a command to your pump.

It may later be modified and the Event History updated if:

* The command does not go through and Loop is sure it did not go through
* The user cancels a bolus
* The user cancels a temp basal

There are some times when communication is interrupted at a critical moment in the communication cycle. When that happens the [Loop Alert - Unable to Reach Pump](../operation/features/notifications.md#loop-alert-unable-to-reach-pump) modal screen appears on your device. Typically, this resolves by itself. Click the link above for more information.

**Medtronic Only**: So long as you have Event History as the Preferred Data Source in Loop settings, primed insulin deliveries (e.g., cannula fills or manual primes) will not be counted towards IOB.

### Insulin Delivery Chart

![Plot of insulin delivery shown as bolus triangles and relative temp basal settings](img/insulin_delivery.jpg){width="400"}
{align="center"}

The Insulin Delivery chart displays a history of the temp basals enacted by Loop.  The display is relative to the scheduled basal rates entered in the Loop settings.  So, a rate displayed in this chart as `+0 units` would indicate no temp basal was set, and Loop defaulted to the scheduled basal rate.  Individual boluses are indicated by an orange triangle on the chart (shown in the graphic above, near the left-most time).  The total insulin delivered since midnight, including all basals and boluses **AND (Medtronic Only) priming insulin**, is given in the upper right corner of the graph.

Please note that for safety reasons, Loop will assume a bolus was successful, even if it is not sure that the pump responded as expected.  Once the communications with the pump settle down, Loop will (almost always) be able to reconcile whether a dose went through as expected. Occasionally, the bolus may be temporarily rendered (drawn) as a very high temp basal rate vs. a (triangle) discrete bolus event.  This does NOT mean that the Loop actually enacted a high temp basal rate...only that the bolus is being **drawn** on the chart as the equivalent of a high temp basal rate.

### Event History, Reservoir and Non-Pump Insulin

=== "Loop 3"

    The *Loop* 3 Insulin Delivery history is described in the rest of this section.

=== "Loop 4"

    Tapping on the Active Insulin chart opens the Insulin screen.

    ![Loop 4 Insulin screen with current delivery, total insulin delivery and the insulin delivery log](img/loop4-insulin-log.png){width="250"}
    {align="center"}

    * **Current Delivery**: what the pump is doing now, the current basal rate and the last automatic bolus
    * **Total Insulin Delivery**: insulin delivered since midnight, compared with what you usually have by this time
    * **Insulin Delivery Log**: every dose, newest first; tap `Filter` to show all doses or only the ones you started
        * A meal bolus shows the recommended amount and the carbs it was for
        * Tap a dose to see its details, including why *Loop* gave it
    * **+** (top right): log insulin you took another way, such as an injection
    * If no pump is added, the *Loop* 3 screen below is shown instead

Tapping on either the Active Insulin or Insulin Delivery charts will open your Insulin Delivery history.  The top of the screen will display the current IOB and the total insulin delivered for the day since midnight (or since the time the loop became active if you started Loop after midnight). There are three tabs that can be viewed, with Event History shown by default:

![figure showing event history, reservoir and non-pump insulin tabs](img/insulin-detail.svg){width="250"}
{align="center"}

* **Event History**: Event history is a detailed accounting of all pump/pod actions. All pump managers provide a detailed record of event history. If you tap on an event, you get more detail. Turn your phone to landscape to improve readability.

* **Reservoir**:

    - **Omnipod** users: Do not not worry if the reservoir display is blank. Pods do not report or track insulin remaining until their reservoirs get below 50 units remaining. When a pod is deactivated, the reservoir history for that pod is no longer displayed.
    - **All other pump** users: The reservoir history is displayed in 5-minute increments, unless Loop has been having communication issues.

* **Non-Pump Insulin**: The user can enter insulin taken by another method such as inhaled or by injection. The user can choose a different insulin type than used by the pump. This is explained further at this [link](features.md#non-pump-insulin).

#### Event History and Details

The event history lists pump events such as Temp Basal and Bolus, Suspend and Resume along with other events provided by the pump manager. In general, when the pump returns to Scheduled Basal, there is no indication in the list because that action is implied when the preceding Temp Basal event completed (the end of temp basal restores the pump to scheduled basal delivery unless a new temp basal rate event is started.)

Additional details are available for every pump event. These are displayed by tapping on the event.

#### Manual Bolus Example

The graphic below shows pump event details for a manual bolus of 1 U. The `automatic: false` indicates this was a manual event initiated by the user. 

* The left side shows a bolus-in-progress
    * The variable `isMutable` remains true while the bolus is in progress
    * The `deliveredUnits` value is set to `nil` to indicate the final amount is not yet known
    * The value for `units` is the requested bolus amount
* The right side shows the same event once delivery is finalized
    * The variable `isMutable` is set to false
    * The `deliveredUnits` value is the final dose as reported by the pump manager and is used by *Loop* to update the earlier estimates *Loop* assumed for this event

> ![figure showing event details for bolus](img/insulin-event-detail-bolus.svg){width="700"}
{align="center"}

#### Automatic Temporary Basal Rate Example

The graphic below shows an automatic temporary basal rate (TBR) event. The `automatic: true` indicates this was an automatic event initiated by *Loop*. 

* The left side shows a temporary basal rate (TBR) in progress
    * The variable `isMutable` remains true while the TBR is in progress
    * The `deliveredUnits` value is set to `nil` to indicate the final amount is not yet known
    * The value for `units` is the current temporary basal rate (in U/hr)
    * The end date is based on the planned duration for this TBR
* The right side shows this same event once it is finalized. In this case, the TBR was superceded by another command
    * The end date was updated to show the actual end time for this TBR
    * The variable `isMutable` is set to false
    * The `deliveredUnits` value is the final dose as reported by the pump manager and is used by *Loop* to update the earlier esimates *Loop* assumed for this event

> ![figure showing event details for a temporary basal rate](img/insulin-event-detail-tbr.svg){width="700"}
{align="center"}

#### Modify Insulin History

!!! abstract "Previous Insulin History"
    For those who want to delete some recorded insulin when a site was not absorbing properly, this can be done in Apple Health.

    Before attempting that modification, please read this entire section on [How does Loop use Apple HealthKit](../faqs/apple-health-faqs.md#how-does-loop-use-apple-healthkit) in detail.

    Pay special attention to [Insulin and Apple HealthKit](../faqs/apple-health-faqs.md#insulin-and-apple-healthkit){: target="_blank" } section.

### Active Carbohydrates Chart

![Active carbohydrate chart showing measured rise and fall based on entries and settings](img/carb_graph.jpg){width="400"}
{align="center"}

The Carbohydrate chart displays the carbs used by Loop to predict glucose changes.  The active COB is displayed in the upper right corner of the chart.  Clicking on the chart will open the Carb Entries history and you can edit/delete any previous entries through that screen.  Please read the [Meal Entry](../operation/features/carbs.md){: target="_blank" } page for more information about entering and editing carb entries.

#### ICE Chart

![Editable Carbohydrate History with Insulin Counteraction Effects (ICE) graph](img/carb_edit.png){width="300"}
{align="center"}

Click this link for even more details about [Insulin Counteraction Effects](../operation/features/ice.md){: target="_blank" }. It's a good idea to read both the Meal Entry and ICE pages - this is an important concept.

## Toolbar

=== "Loop 3"

    The *Loop* 3 toolbar has 5 icons, described below.

=== "Loop 4"

    The *Loop* 4 toolbar has 4 buttons, each with a label:

    * **Add Carbs**: enter a meal, see [Meal Entry](../operation/features/carbs.md){: target="_blank" }
    * **Bolus**: open the bolus tool, see [Bolus](../operation/features/bolus.md){: target="_blank" }
    * **Presets**: start, stop or edit presets; Pre-Meal is one of the presets, so it no longer has its own button
    * **Settings**: change your *Loop* settings, see [Settings](settings.md){: target="_blank" }

![Loop Toolbar showing meal entry, pre-meal, bolus, override and settings icons](img/toolbar.png){width="400"}
{align="center"}

The toolbar is always found at the bottom of the main Loop screen in both portrait and landscape orientation. By tapping on one of these icons, you can begin a Meal Entry, start a Pre-Meal Range, initiate a Manual Bolus, select an Override or go to the Loop Settings screen.

From left to right, the icons are:

* **Meal Entry**- click on this icon to enter meals. Detailed info regarding how to enter, save, and edit meal entries can be found in the [Meal Entry](../operation/features/carbs.md){: target="_blank" } page.
    * _For those used to entering carbs on a Medtronic pump or coming from other open-source systems, such as Trio or AAPS, Loop will not read carb entries from a Medtronic pump or Nightscout, so you must use the meal entry tool._

* **Pre-Meal Range** - click on this icon to start the [Pre-Meal Range](../operation/features/premeal.md){: target="_blank" } for one hour or until carbs are entered. (plate symbol turns dark green when active)

* **Bolus** - click on this icon to open the [Bolus](../operation/features/bolus.md){: target="_blank" } tool.

* **Overrides** - click on this icon to select a saved or custom [Override](../operation/features/overrides.md){: target="_blank" } or to cancel an override if one is active (heart symbol turns dark blue when active)

* **Loop Settings** - click on this icon to make changes to any of your [Loop settings](settings.md){: target="_blank" }.

## HUD Details

<a id="loop-status-icon"></a><a id="loop-cycle"></a><a id="example-loop-status-modal-messages"></a><a id="glucose-status-icon"></a><a id="glucose-color-code"></a><a id="cgm-display"></a><a id="pump-status-icon"></a><a id="time-zone"></a><a id="other-time-changes"></a><a id="hud-status-row"></a>

The details for the icons and messages at the top of the main screen are on their own page: [Status Details](status-details.md).

* [Loop Status Icon](status-details.md#loop-status-icon)
* [Glucose Status Icon](status-details.md#glucose-status-icon)
* [Pump Status Icon](status-details.md#pump-status-icon)
* [Time Zone](status-details.md#time-zone)
* [HUD Status Row](status-details.md#hud-status-row)
