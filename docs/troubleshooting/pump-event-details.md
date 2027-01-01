# Pump Event Details

Each pump event, such as a bolus or temp basal, has details you can look at in the *Loop* app. They are useful when you want to check whether a dose was delivered.

## Event History and Details

=== "Loop 3"

    Tap the Active Insulin or Insulin Delivery chart on the main screen. The `Event History` tab lists pump events such as Temp Basal, Bolus, Suspend and Resume. A return to scheduled basal is not listed: it is implied when a Temp Basal ends.

    Tap an event to see its details. Turn your phone sideways to make them easier to read. The details use the names stored by the app, such as `automatic`, `isMutable` and `deliveredUnits`. The two examples below show what they mean.

    **Manual Bolus Example**

    The graphic below shows pump event details for a manual bolus of 1 U. The `automatic: false` indicates this was a manual event initiated by the user.

    * The left side shows a bolus-in-progress
        * The variable `isMutable` remains true while the bolus is in progress
        * The `deliveredUnits` value is set to `nil` to indicate the final amount is not yet known
        * The value for `units` is the requested bolus amount
    * The right side shows the same event once delivery is finalized
        * The variable `isMutable` is set to false
        * The `deliveredUnits` value is the final dose as reported by the pump manager and is used by *Loop* to update the earlier estimates *Loop* assumed for this event

    ![figure showing event details for bolus](../setup/img/insulin-event-detail-bolus.svg){width="700"}
    {align="center"}

    **Automatic Temporary Basal Rate Example**

    The graphic below shows an automatic temporary basal rate (TBR) event. The `automatic: true` indicates this was an automatic event initiated by *Loop*.

    * The left side shows a temporary basal rate (TBR) in progress
        * The variable `isMutable` remains true while the TBR is in progress
        * The `deliveredUnits` value is set to `nil` to indicate the final amount is not yet known
        * The value for `units` is the current temporary basal rate (in U/hr)
        * The end date is based on the planned duration for this TBR
    * The right side shows this same event once it is finalized. In this case, the TBR was superseded by another command
        * The end date was updated to show the actual end time for this TBR
        * The variable `isMutable` is set to false
        * The `deliveredUnits` value is the final dose as reported by the pump manager and is used by *Loop* to update the earlier estimates *Loop* assumed for this event

    ![figure showing event details for a temporary basal rate](../setup/img/insulin-event-detail-tbr.svg){width="700"}
    {align="center"}

=== "Loop 4"

    Tap the Active Insulin chart on the main screen to open the Insulin screen. Tap a dose in the Insulin Delivery Log to see its details. The picture below shows a finished temp basal of 0.25 U/hr that ran for about 5 minutes. That is only about 0.02 U, too small an amount to deliver, so Insulin Delivery is 0 U.

    * **Mutable**: `Yes` means the dose is still in progress and the amount can change; `No` means it is final
    * **Insulin Delivery**: the amount delivered; for a basal, it shows only after the dose is final

    ![Loop 4 Insulin Event screen with the details for one finished temp basal and a Delete Dose button](img/loop4-insulin-dose-detail.png){width="250"}
    {align="center"}

    !!! warning "Delete Dose"
        Do not tap `Delete Dose` unless you are sure the insulin was not given. *Loop* stops counting a deleted dose as active insulin, so it may give you more insulin to make up for it. See [Remove Insulin That Was Not Given](#remove-insulin-that-was-not-given).

    ??? tip "Technical Details for Troubleshooting (Click to open/close)"
        Tap any row in the details to see the full record stored by the app.

        The record is very detailed and meant for a developer to read.

## Remove Insulin That Was Not Given

If a site was not absorbing, or a tubed pump was not attached, you may want to remove insulin that *Loop* thinks was given. This must be done with care: if you remove insulin that was given, *Loop* may give you more than you need.

=== "Loop 3"

    You must delete the dose in both the *Loop* app and *Apple* Health.

    Before you try it, read [How does *Loop* use *Apple* HealthKit](../faqs/apple-health-faqs.md#how-does-loop-use-apple-healthkit){: target="_blank" }, especially [Insulin and *Apple* HealthKit](../faqs/apple-health-faqs.md#insulin-and-apple-healthkit){: target="_blank" }.

=== "Loop 4"

    Delete the dose in the *Loop* app only. *Loop* also removes it from *Apple* Health.

    1. Write down the time and amount of each dose you plan to delete, and your current active insulin.
    1. Tap the Active Insulin chart, then tap the dose in the Insulin Delivery Log.
    1. Check that the time and amount match what you wrote down.
    1. Tap `Delete Dose` and confirm.
    1. Check your active insulin again.

    You cannot delete a dose that is still in progress.

    Deleting a dose in *Apple* Health is not enough. *Loop* keeps counting the doses it recorded, even if you delete them in *Apple* Health.
