## Preset or Override?

*Loop* calls these **presets**. Mentors, posts in Facebook and Zulipchat, and *Nightscout* often call them **overrides**. They mean the same thing.

A preset changes selected settings for a limited time, for example while you exercise or when you are sick.

## New Loopers - Please Read

**Please do not use this feature until you understand it.**

Many new Loopers interpret Loop Presets as a one-for-one replacement for manual pump options where a temporary basal was applied for a particular activity. Although Loop Presets can help in a situation where you previously used a temporary basal rate, presets are more powerful.

!!! danger "Changing Overall Insulin Needs is NOT like Manual Pump Temp Basal Change"
    Loop Presets are **not** the same as adjusting temporary basal on a manual pump. The easiest way to restrict basal rates with an automated system is to raise your correction target temporarily. In some cases, you may need to also adjust insulin needs, but begin just by changing that target.

    When you modify insulin needs, you are affecting **basal rates**, **carb ratios**, and **insulin sensitivity factors (ISF)** for the duration of the preset.

    A common mistake is to think selecting a preset with 10% Overall Insulin Needs is like selecting 10% basal rate with a manual pump. **With Loop, that selection modifies all your normal settings by a factor of 10!**

## Manual Temp Basal

Sometimes you need to set a manual temp basal and you need it to keep working whether or not you are near your gear. How you do this depends on your pump:

* **All pumps except Medtronic**: set it in the *Loop* app. Tap your pump on the main screen to open its settings, then look for the row to set a temporary basal rate. The screens and the wording are different for each pump
* **Medtronic**: select Open Loop in the *Loop* app and use the temp basal feature on the pump itself

<a id="how-overrides-work"></a>
## How Presets Work

Presets let Loop know selected settings are modified for the duration of the preset. The preset can change either the correction range or the overall insulin needs or both. When you set a preset on insulin needs, the preset adjusts basal schedule, ISF, and CR together. Examples where this can be helpful include hormone cycles, steroid medications, and/or exercise.

The **target range** replaces the correction range target for the duration of the preset.

* If the preset has no target range of its own, your scheduled correction range continues to be in effect
* If the target range is specified, that range is used instead of your scheduled correction range

The **overall insulin needs** is applied to your basal rates, insulin sensitivities and carb ratios for the duration of the preset.

* If the insulin needs is left at 100%, no change is made to basal rates, ISF or CR
* If you set an overall insulin needs adjustment _below_ 100%, you are telling Loop you are more insulin sensitive and need a lighter touch.
    * Loop uses basal rates decreased from scheduled rates
    * Loop uses ISF and CR numbers increased from settings
* If you set an overall insulin needs adjustment _above_ 100%, you are telling Loop you are less insulin sensitive and need a heavier touch.
    * Loop uses basal rates increased from scheduled rates
    * Loop uses ISF and CR numbers decreased from settings

=== "Loop 3"

    Presets are optional. Create them, and turn them on and off, with the workout icon (the little blue heart) in the *Loop* toolbar.

    ![Loop 3 toolbar with the heart icon](img/toolbar-override.svg){width="450"}
    {align="center"}

    * While the preset is active, the modified basal rates, ISF and CR are applied for **every** automated or manual insulin delivery and affect the calculation for future IOB while the preset is active
        * Those ISF and CR numbers are associated with the carbs and/or insulin delivered during the preset
        * As the carbs and/or insulin "ages" during their absorption-time/duration-of-action, Loop maintains the sensitivity values associated with those during-the-preset entries

=== "Loop 4"

    !!! warning "In the `dev` branch"
        The `dev` branch will become [*Loop* 4](../../version/development.md#status-for-dev-branch){: target="_blank" }. Details of this development branch may change before release.

    Presets are optional. Tap **Presets** in the *Loop* toolbar to see, start, edit and create them. You can also open them from Settings.

    ![Loop 4 toolbar with the Presets button circled](img/loop4-toolbar-presets.png){width="450"}
    {align="center"}

    The Presets screen lists all your presets:

    ![Loop 4 Presets screen with activity presets and Pre-Meal](img/loop4-presets-list.png){width="300"}
    {align="center"}

    * A change in insulin needs applies only while the preset is running. When the preset ends, basal rates, ISF and CR all return to your scheduled values, also for insulin and carbs that are still active
    * While the preset is running, *Loop* aims for the preset's correction range over its whole prediction

    !!! important "Check Your Loop 3 Presets"
        Presets you made in *Loop* 3 are still there after you update. Because insulin needs work differently, the same numbers can give a different result. Review each preset before you rely on it.

<a id="features-of-an-override"></a>
### Types of Presets

=== "Loop 3"

    Presets allow you to specify:

    * an overall insulin needs adjustment
    * a correction target range
    * a duration in 15-minute increments (or indefinite)
    * a start time

    The preset only works when your Loop gear is with you. For example, if Loop sets a zero temporary basal rate based on a preset and then you leave your gear behind, your pump will resume scheduled insulin delivery in 30 minutes or less.

    ![Loop 3 screen to enter a custom preset](img/override-entry.jpeg){width="300"}
    {align="center"}

    For a preset to be accepted:

    * You must change either insulin needs or target range
    * A named preset can be saved and used again
        * To save the preset, you must supply a name and an icon
        * Named presets can be set to occur at a scheduled time
    * A Custom preset is used only once
    * Any preset can be edited while it is active

=== "Loop 4"

    **Activity presets**

    *Loop* 4 comes with four activity presets for you to consider. Each one starts out with a duration of 1 hour 30 minutes:

    | Activity | Insulin Needs | Correction Range |
    |---|:---:|:---:|
    | Biking | 22% | 150 - 170 mg/dL |
    | Jogging | 21% | 150 - 170 mg/dL |
    | Strength Training | 39% | 150 - 170 mg/dL |
    | Walking | 23% | 150 - 170 mg/dL |

    * These are starting values, marked with a blue check; what works for you may be different
    * If you change the insulin needs or range, the check goes away. To go back, edit the preset and tap **Revert to recommended values**
    * If you don't want to see them, scroll to the bottom of the Presets screen and turn off **Show Activity Presets**. You cannot delete them

    **Your own presets**

    You can create your own custom presets, see [Create a Preset](#create-a-preset). Presets you made in *Loop* 3 are already in the list.

    !!! info "Take the Training Once"
        You must complete a training of about 10 minutes, one time, before you can:

        * create a preset
        * change the insulin needs or correction range of an activity preset or one of your own presets, including those from *Loop* 3

        You don't need the training to start a preset, or to change its duration or schedule.

    **Pre-Meal**

    * Set its range in Therapy Settings; until you do, Pre-Meal is not in the list
    * It ends when you enter carbs, or after 1 hour, whichever comes first (the screen only says `until carbs added`)
    * It works only in closed loop

<a id="how-overrides-do-not-work"></a>
## How Presets Do NOT Work

Presets will work while you are Looping. Sounds obvious, right? But, the thing to remember is that the adjustments (multipliers) that presets make are not saved to your pump. They exist only in the *Loop* app.

!!! warning "If You Walk Away from Your Phone"

    A preset works only while the *Loop* app can reach your pump and gets current glucose readings. If you walk away from your phone (or from your RileyLink, if your pump needs one), or your glucose readings stop:

    * The temporary basal rate that is running finishes, in 30 minutes or less
    * Your pump then goes back to the scheduled basal rates in your Therapy Settings, without the changes from the preset

    For example, you cannot start a 50% preset, leave your phone on the beach for a 2-mile swim, and expect your basal to stay at 50%.

    If you need a lower basal rate for longer while you are away from your phone, use a [Manual Temp Basal](#manual-temp-basal) or edit your scheduled basal rates.

### Avoid Extreme Insulin Needs Setting

=== "Loop 3"

    There have been users who select a 10% overall insulin need. This is NOT the same as choosing a 10% temporary basal on a manual pump. This changes your basal rates, ISF and CR by a factor of 10!

    !!! warning "Scenario for 10% Insulin Need"

        * User really wants insulin reduced and chooses 10% insulin need
        * User doesn't think about the 10% and enters carbs while the preset is active
            - Loop suggests a tiny bolus and the user accepts
                - User goes high because CR was 10 times higher than Therapy Setting Value
                - User stays high because ISF is also 10 times higher than Therapy Setting Value
                    - Automated corrections are 10% of typical corrections
                    - Basal supplied is 10% of the Therapy Setting value
            - OR
            - Loop suggests a tiny bolus and the user manually boluses the amount they know the food needs
                - User glucose may be normal BUT
                    - Loop predicts a negative eventual glucose (prediction only - this will never happen)
                    - Loop immediately withholds all basal until prediction normalizes


    Instead of selecting 10%, raise your correction range with a moderate needs adjustment. Loop tends to suspend insulin delivery via temp basals with the next CGM reading.

    There is a warning message in the meal entry screen when a preset is active with an overall insulin needs value other than 100%. The user can decide whether to proceed with the meal entry with the preset active.

    If you feel the need to immediately halt insulin delivery, consider a [Manual Temp Basal](#manual-temp-basal) or suspend command to the pump. If you choose to suspend, be sure to resume insulin delivery later. Some pumps remind you, others do not.

    !!! tip "Extreme Athletes"
        There are athletes who do need those extreme overall insulin need changes and know how to use them appropriately. This typically involves extreme or prolonged exercise.

=== "Loop 4"

    Insulin needs can be set from 15% to 200%. The number changes color as a warning when it is above 165%.

    **Low insulin needs**

    A low number is not the same as a low temporary basal. It also makes ISF and CR much weaker, so if you enter carbs while the preset is running, the recommended bolus is much smaller than usual. The bolus screen tells you when a preset changed the recommendation.

    **High insulin needs**

    When insulin needs are above 165%, *Loop* protects you from lows while the preset is running:

    * The correction range is raised to 110 mg/dL (6.1 mmol/L) or higher, even if the preset has a lower range
    * The Glucose Safety Limit is raised to 110 mg/dL in the same way

    The preset shows a warning when this applies.

<a id="create-an-override-preset"></a>
## Create a Preset

=== "Loop 3"

    To create a preset, tap on the workout icon. Then click the &plus; sign in the upper right corner to start a new preset entry.

    You must select an emoji, name the preset and modify either the overall insulin needs or target range or both to save your new preset

    * Pick an emoji
    * Enter a name for the preset
    * Optional: change insulin needs
        - Default is 100% - no change to your settings
        - You may use the picker wheel or [Select 1% Insulin Needs](#select-1-insulin-needs) increments
    * Optional: enter a target range
        - If you do not enter a target range, Loop will use your existing scheduled target range
    * Select whether you want the preset to run indefinitely or for a finite time

    When you've made your selections, save the preset using the "Save" button in the upper right corner.

=== "Loop 4"

    The first time you create a preset, *Loop* asks you to complete a training of about 10 minutes. It explains the settings and gives examples for illness, daily activity and exercise. Afterward, you can read it again under **Learning Hub** at the bottom of the Presets screen.

    ![three Loop 4 training screens: training required, list of topics, training complete](img/loop4-preset-training.png){width="650"}
    {align="center"}

    To create a preset, tap **Presets** in the toolbar, then the &plus; sign:

    1. **Insulin needs**: use the &plus; and &minus; buttons, in steps of 5%. *Loop* shows what your basal rate, carb ratio and ISF would be
    2. **Correction range**: keep your scheduled range, or turn off **Use Scheduled Range** and choose another one
    3. **Name, duration and schedule**
        * Turn off **Save Preset** if you want to use the preset only once
        * Choose a duration of 5 minutes to 8 hours, or **Until I turn off** (see [Keep a Preset On](#keep-a-preset-on)). The wheel starts at 1 hour, but you must move it before *Loop* accepts the duration
        * Optional: turn on **Schedule**, see [Schedule a Preset](#schedule-a-preset)
    4. **Review**: check the values, then tap **Start Preset** or **Save for Later**. With a schedule, the button is **Save and Schedule for Later**

    ![four Loop 4 screens to create a preset: insulin needs, correction range, name and schedule, review](img/loop4-preset-create.png){width="750"}
    {align="center"}

    To change a saved preset, tap it in the list and then tap **Edit Preset**. Changes are saved as you make them. You cannot edit a preset while it is running.

### Select 1% Insulin Needs

=== "Loop 3"

    The selectable Overall Insulin Needs values are not limited by the default picker values of 10%.

    * When adjusting Needs, press and hold the "orange" bar, highlighted by the red rectangle in the graphic below
    * Move your finger left and right to adjust by 1%
    * Release to select the desired level

    ![press and hold within the insulin needs bar to make 1% adjustments](img/override-one-percent.svg){width="200"}
    {align="center"}

=== "Loop 4"

    *Loop* 4 uses steps of 5%. There is no 1% selection.

<a id="activate-an-override"></a>
## Start a Preset

=== "Loop 3"

    To enact your preset, tap on the workout icon toolbar and select a preset from your list of saved presets, create a new one or use the custom preset for one-time use.

    ![Loop 3 list of saved presets](img/override-selection.PNG){width="300"}
    {align="center"}

    The heart will be highlighted in a blue square while active and the [HUD Status Row](../../setup/displays.md#hud-status-row) will indicate the active preset name. The Glucose Chart will show a darker blue bar indicating the active target range and duration.

    ![Loop 3 main screen with a preset running](img/override-enacted.PNG){width="300"}
    {align="center"}

=== "Loop 4"

    Tap **Presets** in the toolbar, tap the preset you want and then tap **Start Preset** (left side of the graphic below).

    Only one preset can run at a time. If **Start Preset** is grey, end the running preset first.

    ![Loop 4 Start Preset screen on the left and End Preset screen on the right](img/loop4-preset-start-end.png){width="500"}
    {align="center"}

    While a preset is running:

    * A blue banner at the top of the main screen shows its name and when it ends
    * The **Presets** icon in the toolbar is highlighted
    * The Glucose Chart shows the preset's correction range as a darker blue bar
    * The carb and bolus screens show the same banner

    ![Loop 4 main screen with the Biking preset running](img/loop4-preset-active.png){width="300"}
    {align="center"}

### Keep a Preset On

A preset does not need an end time. You can set it to stay on until you turn it off, for example when you are sick and don't know how long it will last.

=== "Loop 3"

    Turn on **Enable Indefinitely** when you create or edit the preset.

=== "Loop 4"

    Choose **Until I turn off** as the duration of a custom preset. Activity presets and Pre-Meal always have an end.

    * While the preset is running, the banner says `on until turned off`
    * Once a day, *Loop* shows a message that the preset is still active, so you can decide whether you still want it
    * If you tap **OK**, or do nothing, the preset stays on. To turn it off, see [End a Preset](#end-a-preset)
    * To give it an end time while it is running, see [Change a Running Preset](#change-a-running-preset)

<a id="schedule-an-override"></a>
### Schedule a Preset

=== "Loop 3"

    You can set up a future start time when selecting a saved preset by tapping on the calendar icon to the right of the preset. Adjust the "Start time" row. Tap the "Enable" button in the top right corner.

    A [Future Preset](#future-override) can be very helpful, for example, to set an exercise preset the night before your workout. You'll wake up with less insulin on board and at your desired exercise targets.

    <a id="future-override"></a>**Future Preset**

    When a preset is scheduled to start in the future, it can have an effect earlier than you might think. The closed loop automated insulin increase or restriction at each cycle is calculated to map your predicted glucose to the desired target range over the duration of insulin action (6 hours). If the future preset has a higher target, that higher target is factored into the Loop calculations.

    Example:

    * At 10 pm, you set a preset with a higher correction range target to start the following morning at 6 am
    * At approximately midnight, Loop will begin taking that future target into account in the dosing for each Loop cycle
    * By the time you awaken at 6 am, Loop should have your glucose in that higher target range
    * The insulin needs modification, if any, associated with that preset do not affect the Loop prediction until the scheduled start time for the preset

=== "Loop 4"

    !!! warning "A Scheduled Preset Does Not Start by Itself"
        At the scheduled time, *Loop* asks `Start Scheduled Preset?`. The preset starts only if you tap **Yes, Start Now**. If you miss the message or tap **Don't Start**, nothing changes.

    You can schedule activity and custom presets. Turn on **Schedule** when you create or edit the preset:

    * Choose the date and time
    * To repeat it, set **Repeat** to **Weekly** and tap **Selected days** to choose the days of the week

    A scheduled preset has a small alarm clock in the Presets list. It has no effect on your insulin until you start it. If you want a higher range to act before you exercise, start the preset early or schedule the reminder for an earlier time. The training suggests at least 1 hour before an activity that often makes you go low.

    If another preset is running when you tap **Yes, Start Now**, that preset ends.

<a id="deactivating-an-override"></a>
## End a Preset

=== "Loop 3"

    Tap the heart icon to turn off your preset at any time. This happens without confirmation, so be sure to lock your phone when you have a preset running to avoid accidentally turning it off.

    Presets with a finite duration will automatically deactivate when the duration is over.

=== "Loop 4"

    Tap the blue banner on the main screen, then tap **End Preset** (right side of the graphic in [Start a Preset](#start-a-preset)). You can also tap **Presets** in the toolbar and then the running preset at the top of the list.

    A preset with a duration ends by itself when the time is over. A preset set to **Until I turn off** ends only when you end it.

<a id="editing-an-active-override"></a>
## Change a Running Preset

=== "Loop 3"

    Tap on the active preset in the [HUD Status Row](../../setup/displays.md#hud-status-row) with the phone in portrait orientation. This brings up a screen to edit the preset currently running. This only affects this preset during the current period. It is not saved to that named preset. You can extend the duration or modify the needs value or target value based on a temporary situation.

    When you **edit Overall Insulin Needs**, then the *Loop* app **recalculates** some effects, such as IOB, over the duration of the preset and if you also **quit and restart the app**, it **recalculates** all effects. See [Recalculate When Needs Change](#recalculate-when-needs-change) for more information.

    !!! info "Higher Priority Messages"
        If the HUD Status Row is displaying a higher priority message, you must wait for that message to complete before you'll be able to edit an active preset. If you want to edit an active preset, you can choose to cancel an active bolus and edit the preset immediately.  The edited preset will then be in effect for the next Loop cycle or manual recommendation.

        HUD Status Row messages with higher priority:

        * Bolus starting, in-progress or canceling
        * Pump suspended
        * No recent glucose

=== "Loop 4"

    You can change only the end time:

    * Tap the blue banner on the main screen
    * Tap **Adjust Preset Duration**
    * Choose a new time and tap **Save**

    Check the time before you save. If you choose a time that has already passed today, the preset runs until that time tomorrow.

    The new end time applies only to this run. The saved preset keeps its usual duration.

    To change insulin needs or the correction range, end the preset, edit it and start it again.

### Recalculate When Needs Change

=== "Loop 3"

    Here's a cool tip for more advanced users. Suppose you have a preset running but you realize your overall insulin needs percent wasn't quite right. You can edit the preset and force the *Loop* app to recalculate the effect from the beginning of the preset. A change in IOB may show up immediately when you edit insulin needs in the preset. If you also quit and restart the app, this forces a recalculation from the beginning of the preset.

    This is demonstrated in the following set of graphics contributed by a user - note the change in the ICE graph for carbohydrates absorbed - this requires you to quit and restart the *Loop* app. These examples use extreme modifications to illustrate what happens - typically the modification of insulin needs would be much smaller.

    The first graphic is where the Overall Insulin need value was dramatically decreased (user much more sensitive).

    ![effect of modifying a preset on predictions - decrease needs](img/override-recalculate-1.svg){width="750"}
    {align="center"}

    The second graphic is where the Overall Insulin need value was dramatically increased (user much less sensitive).

    ![effect of modifying a preset on predictions - increase needs](img/override-recalculate-2.svg){width="750"}
    {align="center"}


    !!! tip "Example"
        I set my biking preset to be longer than my expected ride. When I return, I edit the insulin needs from 65% (needed while I'm actively biking) back to 100%. My negative IOB typically doubles at that change. I then disable the preset and take the full negative IOB as a bolus. This helps prevent a post-exercise high that often follows my ride.

        I do not enter any carbs while biking and almost always ride first thing in the morning while fasting, so I just edit the preset. If no carbohydrates are active, there is no need to quit and restart the app.

=== "Loop 4"

    This does not apply to *Loop* 4. You cannot change the insulin needs of a running preset.

## Performance History

=== "Loop 3"

    Performance History is new in *Loop* 4.

=== "Loop 4"

    To see how your presets worked out, tap **Presets** in the toolbar, scroll down and tap **Performance History**. It lists the presets you used in the last 7 days. Each one is shown with the name and settings it had when it ran, even if you changed or deleted the preset later. A preset you did not save is listed as `Single Use Preset`.

    Tap one to see a summary: starting and average glucose, time in range, total carbs, total bolus and time in automation.

    * **During Preset** covers the time the preset was running
    * **Preset +6 Hours** also includes the 6 hours after the preset ended, so it is ready 6 hours after the end

    ![four Loop 4 screens: Performance History on the Presets screen, the list, a summary during the preset, a summary with 6 more hours](img/loop4-preset-history.png){width="750"}
    {align="center"}

## Apple Watch

=== "Loop 3"

    Saved presets can be turned on and off by tapping on the blue heart icon on your watch.

=== "Loop 4"

    Open the presets on your watch, tap the one you want and turn the Digital Crown to start it. To end a running preset, open it and turn the Digital Crown again.

    ![Loop 4 watch screen for a preset, with Turn Digital Crown to Start](img/loop4-watch-preset.png){width="200"}
    {align="center"}

    If you turned off **Show Activity Presets** on your phone, they are not on your watch either.

## Remote Overrides

You can also use your Nightscout site to activate/deactivate your Loop's presets. To accomplish this, you will need to do some legwork as outlined on [this page for how to set up Remote Overrides in Nightscout](../../nightscout/remote-overview.md) and you will need to be using a paid Apple developer account. Remote overrides require Apple Push Notifications service, and that is only available on paid accounts.

=== "Loop 3"

    All the presets you saved in the *Loop* app are available in *Nightscout*.

=== "Loop 4"

    You can start these presets from *Nightscout*:

    * **Your own presets**: all the ones you saved in the *Loop* app
    * **Activity presets**: only the ones you have edited. For example, Biking is not in the *Nightscout* list until you change something in it and save it
    * **Pre-Meal** is not available

    What you see in *Nightscout*:

    * The list shows the word "undefined" in front of an activity preset, for example "undefined Biking". You can ignore that word; the preset works
    * The override pill does not appear while a preset is running. Look for the entry with the name of the preset on the graph instead
