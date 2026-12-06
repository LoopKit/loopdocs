!!! warning "🚧 Documentation Under Construction 🚧"
    
    This page is under development. 

    The addition of the Dana-i, Dana-i2 and DanaRS-v3 pumps to iOS Open-Source Automated Insulin Delivery systems is new.

## Dana with the *Loop* App

* Dana is supported in the released *Loop* app, v3.14.15 or newer
* For questions, use the [zulipchat DanaKit topic](https://loop.zulipchat.com/#narrow/channel/144182-development/topic/DanaKit.20Troubleshooting/with/547829260)

Most of the information needed for the Dana pump can be found here:

* [How to add a Dana Pump](../setup/add-pump.md#dana-setup){: target="_blank" }
* [Dana Troubleshooting](../troubleshooting/dana-faq.md){: target="_blank" }

## Dana Pump Behavior During a Bolus

!!! warning "Bolus Progress Stops if the Phone Loses Contact with the Pump"

    The Dana pump stays in constant Bluetooth contact with your phone. If that contact is broken while a bolus is being delivered, the bolus keeps going on the pump, but the *Loop* app can no longer follow it.

    This happens if:

    * your phone and pump move out of Bluetooth range during a bolus (for example, you walk away from your phone), or
    * the *Loop* app quits for any reason during a bolus: you close it, iOS closes it, the app crashes, or the phone restarts

    What you see:

    * The bolus progress display disappears and does not come back. The pump will not talk to the phone again until it finishes the bolus.
    * You cannot cancel that bolus from the *Loop* app.
    * The *Loop* app counts the full bolus you asked for in your insulin on board (IOB). This is the safer direction: the app assumes you got all of it.

    What to do:

    * **If you need to stop the bolus, cancel it on the pump itself.**
    * If you cancel on the pump, the *Loop* app keeps showing the full bolus amount until it reconciles with the pump, so wait for that to happen. The pump's own history shows how much was actually delivered.

    This is how the Dana pump works, so it cannot be fixed in the *Loop* app. For details, see [DanaKit Issue 34](https://github.com/bastiaanv/DanaKit/issues/34){: target="_blank" }, now closed.
