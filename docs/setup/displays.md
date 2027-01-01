This page explains the *Loop* main screen: the Heads-Up Display, charts and toolbar. The icons and messages in the Heads-Up Display are explained on [Status Details](status-details.md).

## Main Loop Screen

The main screen has a Heads-Up Display ([HUD](#heads-up-display)) at the top, charts in the middle and a toolbar at the bottom. Important messages appear in the HUD's [Status Row](status-details.md#hud-status-row).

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

Turn your phone sideways to see more hours on each chart. The HUD is hidden in landscape; the toolbar stays, and you can scroll to see each chart.

## Heads-Up Display

The Heads-Up Display (HUD) shows 3 icons:

* Left: [Glucose status](status-details.md#glucose-status-icon)
* Middle: [Loop status](status-details.md#loop-status-icon)
* Right: [Pump status](status-details.md#pump-status-icon)

Under the icons, the `Status Row` shows bolus progress, some alerts and other important messages. Tap it to act on the message; see [HUD Status Row](status-details.md#hud-status-row). The `Status Row` only shows in portrait, so hold your phone upright to see these messages.

## Charts

Each chart on the main screen helps you understand what *Loop* is doing. Tap a chart to see more.

### Glucose Chart

![Graph of Blood Glucose showing measured points and predicted dashed line](img/glucose_graph.jpg){width="400"}
{align="center"}

The Glucose Chart shows your glucose readings and the *Loop* prediction in your chosen units.

!!! info "mg/dL or mmol/L"
    To change units, see [Glucose Units](onboarding.md#glucose-units).

*Loop* sets the vertical scale so the highest and lowest readings fit.

The chart goes forward from now through your insulin duration, so you can see where *Loop* thinks your glucose will end up. It goes back in time as far as the screen allows; turn your phone sideways to see further back.

Your [Correction Range](therapy-settings.md#correction-range) shows as a blue bar. A single-value range, such as 100-100 mg/dL, gives a narrower bar. When a preset is on, a darker blue bar shows its correction range.

!!! question "Why is my Prediction so High?"
    New Loopers are often worried when they bolus for a meal and *Loop* then lowers basal and predicts a high glucose.

    That prediction shows what would happen if *Loop* took no further action. The recommended meal bolus keeps near-term glucose above your Glucose Safety Limit. As the food is absorbed and glucose rises, *Loop* gives more insulin once your glucose is above the low end of your correction range. You can also bolus earlier yourself, or start a preset with a lower correction range for a few hours.

!!! warning "Negative Glucose Prediction"
    A very negative glucose prediction usually means a [Preset](../operation/features/overrides.md#avoid-extreme-insulin-needs-setting){: target="_blank" } with a tiny Overall Insulin Needs percentage is on.

    * Don't panic: it is only a prediction. Follow the link above.

Tap the Glucose Chart to open the Predicted Glucose chart.

#### Predicted Glucose Chart

=== "Loop 3"

    The Predicted Glucose chart shows the parts that make up the *Loop* prediction. The GIF below shows how the chart changes when you turn Insulin off and on.

    ![Tap Graph of Blood Glucose to reveal separate elements of prediction selectable to demonstrate effects](img/glucose_hidden.gif){width="250"}
    {align="center"}

    Below the chart is a list of the parts *Loop* uses to predict your glucose. For more about each one, follow these links:

    * [Carbohydrates](../operation/algorithm/prediction.md#carbohydrate-effect){: target="_blank" }
    * [Insulin](../operation/algorithm/prediction.md#insulin-effect){: target="_blank" }
    * [Glucose Momentum](../operation/algorithm/prediction.md#glucose-momentum-effect){: target="_blank" }
    * [Integral Retrospective Correction](../operation/algorithm/prediction.md#integral-retrospective-correction-effect){: target="_blank" } (or [Retrospective Correction](../operation/algorithm/prediction.md#retrospective-correction-effect){: target="_blank" })
    * Suspension of Insulin Delivery

    Tap any part to show its effect as a dashed line. Suspension of Insulin Delivery shows how long you could safely delay a site change or suspend your pump.

    !!! tip "Algorithm Experiments"
        Integral Retrospective Correction (IRC) is a recommended Algorithm Experiment. It is off until you turn it on. When it is on, the Retrospective Correction part of the list has an extra line, `Integral effect`, as in the GIF above.

        IRC is known for helping when you are stuck high, but it also helps when glucose drops faster than *Loop* expects.

=== "Loop 4"

    ![Loop 4 Predicted Glucose screen with the chart at the top and the list of parts below](img/loop4-predicted-glucose.png){width="250"}
    {align="center"}

    Tap the Glucose chart to see the parts that make up the *Loop* prediction. Scroll down to see the whole list. Tap any part to show its effect as a dashed line on the chart.

    The forecast includes a pump suspend or manual temp basal that is still running.

    !!! tip "Algorithm Experiments"
        The picture above has two optional Algorithm Experiments turned on. Both are off by default. An experiment shows in the list only when it is on.

        * **Guard + Runway v2**: makes *Loop* more careful about lows when your glucose has been changing a lot, and can give a little more automatic insulin when you are high and steady
            * The dotted line is the lower forecast *Loop* uses to check for lows; the dashed line is still your prediction
        * **Slow Retrospective Correction**: adjusts your insulin sensitivity when your glucose over the last 3 days does not match what your settings predict
            * The list shows how much your insulin sensitivity was changed

!!! note "Display Only"
    Tapping a part does not change the *Loop* prediction. It only changes the chart so you can compare the effects.

### Active Insulin Chart

=== "Loop 3"

    ![Plot of insulin on board (IOB); active amount above or below basal using insulin type](img/active_insulin.jpg){width="400"}
    {align="center"}

    The Active Insulin chart shows active insulin from both temp basals and boluses.

=== "Loop 4"

    ![Loop 4 Active Insulin chart with bolus markers at the top, active insulin below and the last bolus under the chart](img/loop4-active-insulin.png){width="400"}
    {align="center"}

    *Loop* 4 has one Active Insulin chart in place of the Active Insulin and Insulin Delivery charts:

    * A strip at the top marks each bolus: a triangle for a bolus you give and a dot for an automatic bolus
    * The area below shows your active insulin (insulin on board) from temp basals and boluses
    * A line under the chart shows your last manual bolus, for example `Last Bolus: 2 U at 9:00 AM`

Active insulin (IOB) can be positive or negative. It goes negative when *Loop* delivers less than your scheduled basal.

The number in the upper right corner of the chart updates as soon as *Loop* sends a command to your pump. It may change later, and the Event History is updated, if:

* *Loop* is sure the command did not go through
* You cancel a bolus
* You cancel a temp basal

Sometimes communication is cut off at a critical moment. Then the [Loop Alert - Unable to Reach Pump](../operation/features/notifications.md#loop-alert-unable-to-reach-pump){: target="_blank" } screen appears. It usually clears by itself.

**Medtronic Only**: When Event History is the Preferred Data Source in *Loop* settings, priming insulin (cannula fills or manual primes) is not counted in IOB.

### Insulin Delivery Chart

=== "Loop 3"

    ![Plot of insulin delivery shown as bolus triangles and relative temp basal settings](img/insulin_delivery.jpg){width="400"}
    {align="center"}

    The Insulin Delivery chart shows the temp basals *Loop* has set, compared with your scheduled basal rates. A rate of `+0 units` means no temp basal was set, so the scheduled rate was used. Each bolus shows as an orange triangle (near the left of the picture above). The upper right corner shows the total insulin delivered since midnight, including basal, boluses and, for Medtronic only, priming insulin.

    For safety, *Loop* assumes a bolus went through even when it isn't sure the pump got the command. Once communication settles, *Loop* almost always confirms whether the dose was delivered. Until then, a bolus may be drawn as a very high temp basal instead of a triangle. *Loop* did not set a high temp basal; it is only drawn that way.

=== "Loop 4"

    There is no separate Insulin Delivery chart in *Loop* 4. Boluses are shown on the [Active Insulin Chart](#active-insulin-chart).

### Event History, Reservoir and Non-Pump Insulin

=== "Loop 3"

    Tap the Active Insulin or Insulin Delivery chart to open your insulin history. The top of the screen shows current IOB and the total insulin delivered since midnight (or since you started *Loop*, if that was later). There are three tabs; Event History shows first:

    ![figure showing event history, reservoir and non-pump insulin tabs](img/insulin-detail.svg){width="250"}
    {align="center"}

    * **Event History**: a full record of pump or pod actions. Tap an event for details; turn your phone sideways to read them more easily. For more, see [Pump Event Details](../troubleshooting/pump-event-details.md){: target="_blank" }.

    * **Reservoir**:

        - **Omnipod**: a blank reservoir display is normal. Pods only report insulin remaining below 50 units. Once a pod is deactivated, its reservoir history is no longer shown.
        - **All other pumps**: reservoir history is shown every 5 minutes, unless *Loop* has had trouble talking to the pump.

    * **Non-Pump Insulin**: enter insulin you took another way, such as an injection or inhaled insulin. It can be a different insulin type than your pump uses. See [Non-Pump Insulin](features.md#non-pump-insulin){: target="_blank" }.

=== "Loop 4"

    Tap the Active Insulin chart to open the Insulin screen. What you see depends on your [Dosing Strategy](settings.md#dosing-strategy):

    * **Automatic Bolus** (left), the recommended choice: increases in insulin are a combination of manual and automatic boluses
    * **Temp Basal Only** (right), which some people prefer: increases in insulin are a combination of manual boluses and higher basal rates, so there is no last automatic bolus

    ![two Loop 4 Insulin screens: Automatic Bolus dosing strategy on the left, Temp Basal Only on the right](img/loop4-insulin-log.png){width="500"}
    {align="center"}

    * **Current Delivery**: what the pump is doing now, the current basal rate and the last automatic bolus
    * **Total Insulin Delivery**: insulin delivered since midnight, compared with what you usually have by this time
    * **Insulin Delivery Log**: every dose, newest first; tap `Filter` to show all doses or only the ones you started
        * A meal bolus shows the recommended amount and the carbs it was for (right)
        * Tap a dose to see its details. For more, see [Pump Event Details](../troubleshooting/pump-event-details.md){: target="_blank" }.
    * **+** (top right): log insulin you took another way, such as an injection
    * If no pump is added, the *Loop* 3 screen (see the `Loop 3` tab) is shown instead

<a id="event-history-and-details"></a>
<a id="manual-bolus-example"></a>
<a id="automatic-temporary-basal-rate-example"></a>
<a id="modify-insulin-history"></a>

### Active Carbohydrates Chart

![Active carbohydrate chart showing measured rise and fall based on entries and settings](img/carb_graph.jpg){width="400"}
{align="center"}

The Active Carbohydrates chart shows the carbs *Loop* uses to predict glucose. Active carbs (COB) show in the upper right corner. Tap the chart to open your carb entries, where you can edit or delete them. See [Meal Entry](../operation/features/carbs.md){: target="_blank" } for more.

#### ICE Chart

![Editable Carbohydrate History with Insulin Counteraction Effects (ICE) graph](img/carb_edit.png){width="300"}
{align="center"}

The carb entries screen also shows the Insulin Counteraction Effects (ICE) chart. Read both [Meal Entry](../operation/features/carbs.md){: target="_blank" } and [Insulin Counteraction Effects](../operation/features/ice.md){: target="_blank" }; this is an important idea.

!!! info "`dev` Branch (*Loop* 4)"
    In *Loop* 4, the meal details show two full days of meal entries.

## Toolbar

The toolbar is always at the bottom of the main screen, in portrait and landscape.

=== "Loop 3"

    ![Loop Toolbar showing meal entry, pre-meal, bolus, presets and settings icons](img/toolbar.png){width="400"}
    {align="center"}

    From left to right, the icons are:

    * **Meal Entry**: enter a meal, see [Meal Entry](../operation/features/carbs.md){: target="_blank" }
        * _If you used to enter carbs on a Medtronic pump or in another open-source system, such as Trio or AAPS: *Loop* does not read carbs from a Medtronic pump or Nightscout, so use the meal entry tool._
    * **Pre-Meal Range**: start the [Pre-Meal Range](../operation/features/premeal.md){: target="_blank" } for one hour or until you enter carbs; the plate turns dark green while it is on
    * **Bolus**: open the [Bolus](../operation/features/bolus.md){: target="_blank" } tool
    * **Presets** (also called overrides): start a saved or custom [Preset](../operation/features/overrides.md){: target="_blank" }, or cancel the one that is on; the heart turns dark blue while one is on
    * **Loop Settings**: change your [*Loop* settings](settings.md){: target="_blank" }

=== "Loop 4"

    The *Loop* 4 toolbar has 4 buttons, each with a label:

    * **Add Carbs**: enter a meal, see [Meal Entry](../operation/features/carbs.md){: target="_blank" }
    * **Bolus**: open the bolus tool, see [Bolus](../operation/features/bolus.md){: target="_blank" }
    * **Presets**: start, stop or edit presets; Pre-Meal is one of the presets, so it no longer has its own button
    * **Settings**: change your *Loop* settings, see [Settings](settings.md){: target="_blank" }

## HUD Details

<a id="loop-status-icon"></a><a id="loop-cycle"></a><a id="example-loop-status-modal-messages"></a><a id="glucose-status-icon"></a><a id="glucose-color-code"></a><a id="cgm-display"></a><a id="pump-status-icon"></a><a id="time-zone"></a><a id="other-time-changes"></a><a id="hud-status-row"></a>

The details for the icons and messages at the top of the main screen are on their own page: [Status Details](status-details.md).

* [Loop Status Icon](status-details.md#loop-status-icon)
* [Glucose Status Icon](status-details.md#glucose-status-icon)
* [Pump Status Icon](status-details.md#pump-status-icon)
* [Time Zone](status-details.md#time-zone)
* [HUD Status Row](status-details.md#hud-status-row)
