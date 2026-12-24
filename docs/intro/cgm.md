## Compatible CGM

!!! abstract "Summary"

    The *Loop* app reads these CGMs directly, on the same phone:

    - *Dexcom* G6 and ONE, including *Anubis* transmitters (and G5, where it is still sold)
    - *Dexcom* G7 (10-day and 15-day) and ONE+
        * *Dexcom Stelo*: `dev` branch (*Loop* 4) only
    - *Libre* sensors:
        * *Libre* 2 and 2 Plus sold in Europe
        * *Libre* 1, with a *miaomiao* or *Bubble* transmitter
        * *Libre* 3 and 3 Plus: `dev` branch (*Loop* 4) only
        * *Libre* 2 sold in the Americas: `dev` branch (*Loop* 4) only
    - *Eversense* E3 and 365

!!! question "FAQs"

    - **"What about other *Libre* sensors?"** Only some *Libre* sensors can be read directly on an iPhone. See [CGM Customization](../faqs/cgm-faqs.md#cgm-customization){: target="_blank" }.
    - **"Can I use the *Loop* app offline, with *Dexcom Share* or with *Nightscout* as a CGM?"** See [CGM FAQs](../faqs/cgm-faqs.md#can-i-use-the-loop-app-offline){: target="_blank" }.

## Continuous Glucose Monitor (CGM)

The *Loop* app uses your CGM readings, meal entries and therapy settings to predict your glucose and adjust insulin. You need a compatible CGM to use the *Loop* app.

## *Dexcom* G6 and ONE CGM ![img/g5.jpg](img/g5.jpg){width="150"}

The *Dexcom* G6 and ONE send readings to the *Dexcom* app on your iPhone with Bluetooth. With the *Dexcom* app on the same phone as the *Loop* app, the *Loop* app works without an internet connection.

The *Dexcom* ONE, sold in some countries, works like the G6 in the *Loop* app. Select *Dexcom* G6 when you add it. The *Dexcom* ONE app leaves out some features, such as *Dexcom Share*.

*Anubis* transmitters are rebuilt G6 transmitters with a different warmup time and sensor life. The *Loop* app lets you enter the expected sensor life and shows the transmitter battery level.

The *Dexcom* G5 is no longer sold in the US and some other countries, but the *Loop* app still supports it where it is available.

## *Dexcom* G7 and ONE+ CGM

The *Dexcom* G7 (10-day and 15-day) and ONE+ send readings to the *Dexcom* app on your iPhone with Bluetooth. The ONE+, sold in some countries, works like the G7 in the *Loop* app.

## *Libre* CGM

* *Libre* 2 and 2 Plus sensors sold in Europe can be read directly, or with an optional transmitter
* *Libre* 1 sensors need a *miaomiao* or *Bubble* transmitter
* *Libre* 3 and 3 Plus work only in the [`dev` branch](../version/development.md#status-for-dev-branch){: target="_blank"} (*Loop* 4), for experienced users
* *Libre* 2 sold in the Americas (Canada, US and South America) works only in the [`dev` branch](../version/development.md#status-for-dev-branch){: target="_blank"} (*Loop* 4), for experienced users
* For other options, see [CGM Customization](../faqs/cgm-faqs.md#cgm-customization){: target="_blank" }

## *Eversense* E3 and 365 CGM
![img/eversense.png](img/eversense.png){width="150"}

The *Eversense* E3 (90-day and 180-day) and *Eversense* 365 (one year) are supported.

The *Eversense* sensor is implanted under the skin. A removable transmitter worn on the skin above it sends readings to the *Loop* app. You change sensors less often than with other CGMs, but *Eversense* needs weekly fingerstick calibrations.

## CGMs Not Supported in the *Loop* App

The *Loop* app cannot read *Guardian* CGMs directly. Some [Uploaders](https://nightscout.github.io/uploader/uploaders/) can send *Guardian* readings to *Nightscout* from an Android phone, and the *Loop* app can use *Nightscout* as a CGM.

## Next Step

* Omnipod Eros or older *Medtronic MiniMed* pump: [Order a RileyLink Compatible Device](rileylink.md)
* Any other compatible pump: go to the [Apple Developer Program](apple-developer.md)
