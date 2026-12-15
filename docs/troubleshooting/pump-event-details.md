# Pump Event Details (*Loop* 3)

In *Loop* 3, tap the Active Insulin or Insulin Delivery chart, then tap an event in the Event History to see its details. This page explains those details with two examples. The details are useful when you want to check whether a dose was delivered.

In *Loop* 4, dose details are shown in plain language, so this page is not needed. See [Event History and Details](../setup/displays.md#event-history-and-details).

## Manual Bolus Example

The graphic below shows pump event details for a manual bolus of 1 U. The `automatic: false` indicates this was a manual event initiated by the user. 

* The left side shows a bolus-in-progress
    * The variable `isMutable` remains true while the bolus is in progress
    * The `deliveredUnits` value is set to `nil` to indicate the final amount is not yet known
    * The value for `units` is the requested bolus amount
* The right side shows the same event once delivery is finalized
    * The variable `isMutable` is set to false
    * The `deliveredUnits` value is the final dose as reported by the pump manager and is used by *Loop* to update the earlier estimates *Loop* assumed for this event

> ![figure showing event details for bolus](../setup/img/insulin-event-detail-bolus.svg){width="700"}
{align="center"}

## Automatic Temporary Basal Rate Example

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

> ![figure showing event details for a temporary basal rate](../setup/img/insulin-event-detail-tbr.svg){width="700"}
{align="center"}
