## Preset or Override?

*Loop* calls this a **preset**. Mentors, posts in Facebook and Zulipchat, and *Nightscout* often call it an **override**. They mean the same thing.

A preset changes selected settings for a limited time, for example while you exercise or when you are sick.

## New Loopers - Please Read

**Please do not use this feature until you understand it.**

Many new Loopers think a preset is the same as a temporary basal rate on a manual pump. It is not. A preset can help in the same situations, but it can change much more than your basal rate.

!!! danger "Changing Overall Insulin Needs is NOT like a Temporary Basal Rate"
    If you want less insulin for a while, start with a preset that only raises your correction range. This is the easiest way to lower insulin delivery with an automated system. Change insulin needs only if a higher range is not enough.

    Insulin needs changes three settings at the same time while the preset is on: your **basal rates**, your **carb ratios (CR)** and your **insulin sensitivity factors (ISF)**.

    A common mistake is to think that 10% overall insulin needs is like a 10% basal rate on a manual pump. **With *Loop*, 10% changes all three settings by a factor of 10!**

## Manual Temp Basal

Sometimes you need a temporary basal rate that keeps working when you are away from your phone. For that, set a manual temp basal. How you do this depends on your pump:

* **All pumps except Medtronic**: set it in the *Loop* app. Tap your pump on the main screen to open its settings, then look for the row to set a temporary basal rate. The screens and the wording are different for each pump
* **Medtronic**: select Open Loop in the *Loop* app and use the temp basal feature on the pump itself

<a id="how-overrides-work"></a>
## How to Use a Preset

A preset can change your correction range, your overall insulin needs, or both. It can help with exercise, hormone cycles or steroid medicines, for example.

**Correction range** (also called target range)

* If the preset has its own range, *Loop* uses that range while the preset is on
* If it does not, *Loop* keeps using your scheduled correction range

**Overall insulin needs**

* **100%**: no change to your basal rates, ISF or CR
* **Below 100%**: you need less insulin than usual. *Loop* uses lower basal rates, and higher numbers for ISF and CR
* **Above 100%**: you need more insulin than usual. *Loop* uses higher basal rates, and lower numbers for ISF and CR

=== "Loop 3"

    A preset is optional. Create one, and turn it on and off, with the workout icon (the little blue heart) in the *Loop* toolbar.

    ![Loop 3 toolbar with the heart icon](img/toolbar-override.svg){width="450"}
    {align="center"}

    * While the preset is on, its basal rates, ISF and CR are used for **all** insulin, automatic or manual
    * Carbs you enter and insulin you get while the preset is on keep the preset's ISF and CR until they are used up, even after the preset ends

=== "Loop 4"

    !!! warning "In the `dev` branch"
        The `dev` branch will become [*Loop* 4](../../version/development.md#status-for-dev-branch){: target="_blank" }. Details of this development branch may change before release.

    A preset is optional. Tap **Presets** in the *Loop* toolbar to see, start, edit or create one. You can also open the list from Settings.

    ![Loop 4 toolbar with the Presets button circled](img/loop4-toolbar-presets.png){width="450"}
    {align="center"}

    The Presets screen lists all your presets:

    ![Loop 4 Presets screen with activity presets and Pre-Meal](img/loop4-presets-list.png){width="300"}
    {align="center"}

    * A change in insulin needs applies only while the preset is active. When the preset ends, basal rates, ISF and CR all return to your scheduled values, also for insulin and carbs that are still active
    * While the preset is active, *Loop* aims for the preset's correction range over its whole prediction

    !!! important "Check Your Loop 3 Presets"
        Presets you made in *Loop* 3 are still there after you update. Because insulin needs work differently, the same numbers can give a different result. Review each preset before you rely on it.

<a id="features-of-an-override"></a>
### Preset Types

=== "Loop 3"

    In a preset, you can choose:

    * overall insulin needs
    * a correction range
    * how long it lasts, in steps of 15 minutes, or with no end time
    * a start time

    You must change insulin needs, the correction range, or both.

    ![Loop 3 screen to enter a custom preset](img/override-entry.jpeg){width="300"}
    {align="center"}

    There are two kinds:

    * **Saved preset**: has a name and an icon. You can use it again, and you can schedule it
    * **Custom preset**: is used only once

    You can change either kind while it is active.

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
## When a Preset Does NOT Work

A preset works only while you are Looping. Its changes are not saved to your pump. They exist only in the *Loop* app.

!!! warning "If You Walk Away from Your Phone"

    A preset works only while the *Loop* app can reach your pump and gets current glucose readings. If you walk away from your phone (or from your RileyLink, if your pump needs one), or your glucose readings stop:

    * The temporary basal rate that is running finishes, in 30 minutes or less
    * Your pump then goes back to the scheduled basal rates in your Therapy Settings, without the changes from the preset

    For example, you cannot start a 50% preset, leave your phone on the beach for a 2-mile swim, and expect your basal to stay at 50%.

    If you need a lower basal rate for longer while you are away from your phone, use a [Manual Temp Basal](#manual-temp-basal) or edit your scheduled basal rates.

### Avoid Extreme Insulin Needs Setting

=== "Loop 3"

    Some users choose 10% overall insulin needs. This is NOT the same as a 10% temporary basal on a manual pump. It changes your basal rates, ISF and CR by a factor of 10!

    !!! warning "What Can Happen with 10% Insulin Needs"

        You want much less insulin, so you start a preset with 10% insulin needs. Later you forget about it and enter carbs while the preset is on. *Loop* recommends a tiny bolus, because your CR number is now 10 times higher.

        **If you accept the tiny bolus**, your glucose goes high and stays high:

        * The bolus was much too small for the food
        * Automatic corrections are only 10% of the usual amount
        * Basal is only 10% of your scheduled rate

        **If you give the bolus you know the food needs**, your glucose may be fine, but:

        * *Loop* predicts a very low glucose, even below zero. This is only a prediction; it will not happen
        * *Loop* stops all basal until the prediction is back to normal

    Instead of 10%, raise your correction range and make only a moderate change to insulin needs. With a higher range, *Loop* often stops basal insulin at the next CGM reading.

    If a preset with insulin needs other than 100% is on when you enter a meal, the meal screen shows a warning. You decide whether to continue.

    If you need to stop insulin right away, consider a [Manual Temp Basal](#manual-temp-basal) or suspend the pump. If you suspend, remember to resume insulin later. Some pumps remind you, others do not.

    !!! tip "Extreme Athletes"
        Some athletes do need very low insulin needs for very hard or very long exercise, and know how to use them safely.

=== "Loop 4"

    Insulin needs can be set from 15% to 200%. The number changes color as a warning when it is above 165%.

    **Low insulin needs**

    A low number is not the same as a low temporary basal. It also raises your ISF and CR numbers, so if you enter carbs while the preset is active, the recommended bolus is much smaller than usual. The bolus screen tells you when a preset changed the recommendation.

    **High insulin needs**

    When insulin needs are above 165%, *Loop* protects you from lows while the preset is active:

    * The correction range is raised to 110 mg/dL (6.1 mmol/L) or higher, even if the preset has a lower range
    * The Glucose Safety Limit is raised to 110 mg/dL in the same way

    The preset shows a warning when this applies.

<a id="create-an-override-preset"></a>
## Create a Preset

=== "Loop 3"

    Tap the workout icon, then the &plus; sign in the upper right corner.

    * Pick an emoji
    * Enter a name for the preset
    * Change insulin needs, the correction range, or both:
        * **Insulin needs**: starts at 100%, which means no change. Use the picker wheel, or see [Select 1% Insulin Needs](#select-1-insulin-needs)
        * **Target range**: if you leave it empty, *Loop* uses your scheduled correction range
    * Choose how long the preset lasts, or let it stay on with no end time

    Tap **Save** in the upper right corner.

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

    To change a saved preset, tap it in the list and then tap **Edit Preset**. Changes are saved as you make them. You cannot edit a preset while it is active.

### Select 1% Insulin Needs

=== "Loop 3"

    The picker wheel moves in steps of 10%. To choose a value in between:

    * Press and hold the orange bar, marked by the red rectangle in the graphic below
    * Move your finger left or right to change the value by 1%
    * Lift your finger at the value you want

    ![press and hold within the insulin needs bar to make 1% adjustments](img/override-one-percent.svg){width="200"}
    {align="center"}

=== "Loop 4"

    *Loop* 4 uses steps of 5%. There is no 1% selection.

<a id="activate-an-override"></a>
## Start a Preset

=== "Loop 3"

    Tap the workout icon in the toolbar and choose a saved preset. You can also create a new one, or use the custom preset one time.

    ![Loop 3 list of saved presets](img/override-selection.PNG){width="300"}
    {align="center"}

    While the preset is on:

    * The heart has a blue square around it
    * The [HUD Status Row](../../setup/status-details.md#hud-status-row) shows the name of the preset
    * The Glucose Chart has a darker blue bar that shows the preset's range and how long it lasts

    ![Loop 3 main screen with an active preset](img/override-enacted.PNG){width="300"}
    {align="center"}

=== "Loop 4"

    Tap **Presets** in the toolbar, tap the preset you want and then tap **Start Preset** (left side of the graphic below).

    Only one preset can be active at a time. If **Start Preset** is grey, end the active preset first.

    ![Loop 4 Start Preset screen on the left and End Preset screen on the right](img/loop4-preset-start-end.png){width="500"}
    {align="center"}

    While a preset is active:

    * A blue banner at the top of the main screen shows its name and when it ends
    * The **Presets** icon in the toolbar is highlighted
    * The Glucose Chart shows the preset's correction range as a darker blue bar
    * The carb and bolus screens show the same banner

    ![Loop 4 main screen with the Biking preset active](img/loop4-preset-active.png){width="300"}
    {align="center"}

### Keep a Preset On

A preset does not need an end time. You can set it to stay on until you turn it off, for example when you are sick and don't know how long it will last.

=== "Loop 3"

    Turn on **Enable Indefinitely** when you create or edit the preset.

=== "Loop 4"

    Choose **Until I turn off** as the duration of a custom preset. Activity presets and Pre-Meal always have an end.

    * While the preset is active, the banner says `on until turned off`
    * Once a day, *Loop* shows a message that the preset is still active, so you can decide whether you still want it
    * If you tap **OK**, or do nothing, the preset stays on. To turn it off, see [End a Preset](#end-a-preset)
    * To give it an end time while it is active, see [Change an Active Preset](#change-an-active-preset)

<a id="schedule-an-override"></a>
### Schedule a Preset

=== "Loop 3"

    Tap the workout icon, then the calendar icon to the right of a saved preset. Change the **Start time** and tap **Enable** in the upper right corner.

    This is helpful if you exercise in the morning, for example. Schedule the preset the night before, and you wake up with less insulin on board and your glucose in the range you want for exercise.

    <a id="future-override"></a>**A scheduled preset can act before it starts**

    *Loop* predicts your glucose for the next 6 hours. If a preset with a different correction range starts within those 6 hours, *Loop* already plans for that range.

    Example:

    * At 10 pm, you schedule a preset with a higher correction range for 6 am
    * Around midnight, *Loop* begins to plan for the higher range
    * When you wake up at 6 am, your glucose should be in or near the higher range

    Only the correction range acts early. A change in insulin needs waits until the preset starts.

=== "Loop 4"

    !!! warning "A Scheduled Preset Does Not Start by Itself"
        At the scheduled time, *Loop* asks `Start Scheduled Preset?`. The preset starts only if you tap **Yes, Start Now**. If you miss the message or tap **Don't Start**, nothing changes.

    You can schedule activity and custom presets. Turn on **Schedule** when you create or edit the preset:

    * Choose the date and time
    * To repeat it, set **Repeat** to **Weekly** and tap **Selected days** to choose the days of the week

    A scheduled preset has a small alarm clock in the Presets list. It has no effect on your insulin until you start it. If you want a higher range to act before you exercise, start the preset early or schedule the reminder for an earlier time. The training suggests at least 1 hour before an activity that often makes you go low.

    If another preset is active when you tap **Yes, Start Now**, that preset ends.

<a id="deactivating-an-override"></a>
## End a Preset

=== "Loop 3"

    Tap the heart icon to turn off the preset at any time. *Loop* does not ask you to confirm, so lock your phone while a preset is on to avoid turning it off by accident.

    A preset with an end time turns off by itself.

=== "Loop 4"

    Tap the blue banner on the main screen, then tap **End Preset** (right side of the graphic in [Start a Preset](#start-a-preset)). You can also tap **Presets** in the toolbar and then the active preset at the top of the list.

    A preset with a duration ends by itself when the time is over. A preset set to **Until I turn off** ends only when you end it.

<a id="editing-an-active-override"></a>
## Change an Active Preset

=== "Loop 3"

    Hold your phone upright and tap the preset name in the [HUD Status Row](../../setup/status-details.md#hud-status-row). You can change how long the preset lasts, the insulin needs or the correction range. The changes apply only this time. The saved preset stays the same.

    If you change insulin needs, *Loop* also recalculates some past effects, such as IOB. See [Recalculate When Needs Change](#recalculate-when-needs-change).

    !!! info "If You Don't See the Preset Name"
        The HUD Status Row shows more important messages first. Wait until the message is gone, then tap the preset name:

        * A bolus is starting, running or being canceled (you can also cancel the bolus, if you don't want to wait)
        * The pump is suspended
        * There is no recent glucose

=== "Loop 4"

    You can change only the end time:

    * Tap the blue banner on the main screen
    * Tap **Adjust Preset Duration**
    * Choose a new time and tap **Save**

    Check the time before you save. If you choose a time that has already passed today, the preset stays on until that time tomorrow.

    The new end time applies only this time. The saved preset keeps its usual duration.

    To change insulin needs or the correction range, end the preset, edit it and start it again.

### Recalculate When Needs Change

=== "Loop 3"

    This is a tip for experienced Loopers. Suppose a preset is active and you notice that its insulin needs value isn't quite right. When you change the value, *Loop* recalculates from the start of the preset. You may see your IOB change right away.

    To recalculate everything, including how your carbs were absorbed, also quit and restart the *Loop* app.

    The graphics below, shared by a user, show this. Look at the change in the ICE graph, which shows the carbs absorbed. The changes are much larger than you would normally make, so the effect is easy to see.

    In the first graphic, insulin needs was changed to a much lower value (the user needs much less insulin).

    ![effect of modifying a preset on predictions - decrease needs](img/override-recalculate-1.svg){width="750"}
    {align="center"}

    In the second graphic, insulin needs was changed to a much higher value (the user needs much more insulin).

    ![effect of modifying a preset on predictions - increase needs](img/override-recalculate-2.svg){width="750"}
    {align="center"}


    !!! tip "Example"
        I set my biking preset to be longer than my expected ride. When I return, I edit the insulin needs from 65% (needed while I'm actively biking) back to 100%. My negative IOB typically doubles at that change. I then disable the preset and take the full negative IOB as a bolus. This helps prevent a post-exercise high that often follows my ride.

        I do not enter any carbs while biking and almost always ride first thing in the morning while fasting, so I just edit the preset. If no carbohydrates are active, there is no need to quit and restart the app.

=== "Loop 4"

    This does not apply to *Loop* 4. You cannot change the insulin needs of an active preset.

## Performance History

=== "Loop 3"

    Performance History is new in *Loop* 4.

=== "Loop 4"

    To see how your presets worked out, tap **Presets** in the toolbar, scroll down and tap **Performance History**. It lists the presets you used in the last 7 days. Each one is shown with the name and settings it had when it was active, even if you changed or deleted the preset later. A preset you did not save is listed as `Single Use Preset`.

    Tap one to see a summary: starting and average glucose, time in range, total carbs, total bolus and time in automation.

    * **During Preset** covers the time the preset was active
    * **Preset +6 Hours** also includes the 6 hours after the preset ended, so it is ready 6 hours after the end

    ![four Loop 4 screens: Performance History on the Presets screen, the list, a summary during the preset, a summary with 6 more hours](img/loop4-preset-history.png){width="750"}
    {align="center"}

## Apple Watch

=== "Loop 3"

    Tap the blue heart icon on your watch to turn a saved preset on or off.

=== "Loop 4"

    Open the presets on your watch, tap the one you want and turn the Digital Crown to start it. To end an active preset, open it and turn the Digital Crown again.

    ![Loop 4 watch screen for a preset, with Turn Digital Crown to Start](img/loop4-watch-preset.png){width="200"}
    {align="center"}

    If you turned off **Show Activity Presets** on your phone, they are not on your watch either.

## Remote Overrides

You can also start and stop a preset from your *Nightscout* site. You need:

* a paid Apple Developer account
* the setup described in [Remote Overrides in Nightscout](../../nightscout/remote-overview.md)

=== "Loop 3"

    All the presets you saved in the *Loop* app are available in *Nightscout*.

=== "Loop 4"

    You can start these presets from *Nightscout*:

    * **Your own presets**: all the ones you saved in the *Loop* app
    * **Activity presets**: only the ones you have edited. For example, Biking is not in the *Nightscout* list until you change something in it and save it
    * **Pre-Meal** is not available

    What you see in *Nightscout*:

    * The list shows the word "undefined" in front of an activity preset, for example "undefined Biking". You can ignore that word; the preset works
    * The override pill does not appear while a preset is active. Look for the entry with the name of the preset on the graph instead
