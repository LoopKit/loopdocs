## Compatible Pump

!!! abstract "Summary"
    - These pumps talk to the iPhone directly with Bluetooth:
        * [Omnipod 5 and Omnipod DASH](#omnipod-pumps) Pods
        * [Medtrum Nano](#medtrum-nano)
        * [Dana-i, Dana-i2 and DanaRS-v3](#dana-pumps)
        * [Tandem Mobi](#tandem-mobi): open beta; requires the `dev` branch (*Loop* 4 development code)
    - These pumps also need a [RileyLink compatible device](rileylink.md):
        * [Omnipod Eros](#omnipod-eros) (Classic) Pods
        * [Older *Medtronic MiniMed* pumps](#check-medtronic-pump-version); check the model and firmware

!!! question "FAQs"
    - **"What about other pumps?"** Only the pumps on this page work with the *Loop* app. [Trio](https://triodocs.org){: target="_blank" } and [AndroidAPS](https://androidaps.readthedocs.io/en/latest/index.html){: target="_blank" } support some other pumps.
    - **"How can I find a compatible Medtronic pump?"** See [Finding a Medtronic Pump](../faqs/loop-faqs.md#finding-a-medtronic-pump).
    - **"What are the differences between Medtronic pump models?"** See [Medtronic Pump Differences](../faqs/loop-faqs.md#medtronic-pump-differences).

!!! warning "Not Supported by the Pump Makers"
    No pump maker supports using its pump with the *Loop* app. Do not call the pump company for help with building, setting up or operating the *Loop* app. Ask the [volunteer community](loopdocs-how-to.md) instead.

    You are fully responsible for your use of the *Loop* app and do so at your own risk. Read *LoopDocs* and learn the *Loop* app before you use it.

## Pumps Compatible with the *Loop* App

* [Omnipod 5 Pods](#omnipod-5)
* [Omnipod DASH Pods](#omnipod-dash)
* [Omnipod Eros (Classic) Pods](#omnipod-eros)
* [Medtrum Nano](#medtrum-nano)
* [Dana-i, Dana-i2 and DanaRS-v3](#dana-pumps)
* [Older *Medtronic MiniMed* pumps](#check-medtronic-pump-version)

Some pumps need the `dev` branch (*Loop* 4 development code). Only test them if you are willing to update often, pay close attention and go back to open loop when needed.

* [Tandem Mobi](#tandem-mobi) (open beta)

- - -

## Omnipod Pumps

You do not need the Omnipod Personal Diabetes Manager (PDM), just the Pod supplies. See [Which Pods work with the *Loop* app?](../faqs/omnipod-faqs.md#which-pods-work-with-the-loop-app){: target="_blank" } to tell the Pod types apart.

### Omnipod 5

Omnipod 5 Pods talk to the iPhone with Bluetooth. The first time you use an Omnipod 5 Pod, the *Loop* app needs internet access for a one-time step. See [Omnipod 5 Support](../pumps/omnipod.md#omnipod-5-support){: target="_blank" }.

### Omnipod DASH

DASH Pods talk to the iPhone with Bluetooth. The DASH PDM looks like a small locked Android phone.

![img/dash.png](img/dash.png){width="750"}
{align="center"}

### Omnipod Eros

Eros Pods are also called Classic, Gen 3 or UST400. Insulet stopped selling them in the US at the end of 2023; they are still sold in some other countries. The Eros PDM is large and does not look like a phone.

**Eros Pods need a [RileyLink compatible device](rileylink.md).**

![img/eros.png](img/eros.png){width="750"}
{align="center"}

- - -

## Medtrum Nano

Both the 200 U (MD0201 and MD8201) and 300 U (MD8301) Medtrum Nano patch pumps are supported. They talk to the iPhone with Bluetooth.

The Medtrum Nano is a small tubeless patch pump with a steel cannula.

![Medtrum Nano 200U](img/medtrum.jpeg){width="250"}
{align="center"}

- - -

## Dana Pumps

The Dana-i, Dana-i2 and DanaRS-v3 pumps from Sooil are supported. They talk to the iPhone with Bluetooth. DanaRS pumps need firmware v3 or newer; see [Check Dana Pump Version](../setup/add-pump.md#check-dana-pump-version).

Read these pages in *LoopDocs*:

* [Add a Dana Pump](../setup/add-pump.md#dana-setup){: target="_blank" }
* [Dana Troubleshooting](../troubleshooting/dana-faq.md){: target="_blank" }
* [Dana Pump](../pumps/dana.md){: target="_blank" }, including what happens if the phone loses contact with the pump during a bolus

For questions, use the [zulipchat DanaKit topic](https://loop.zulipchat.com/#narrow/channel/144182-development/topic/DanaKit.20Troubleshooting/with/547829260).

### Dana-i

![Dana-i](img/dana-i.png){width="250"}
{align="center"}

### Dana-i2

![Dana-i2](img/dana-i2.png){width="250"}
{align="center"}

### DanaRS

![DanaRS-v3](img/danars.png){width="250"}
{align="center"}

- - -

## Tandem Mobi

!!! warning "You must build the `dev` branch to use Tandem Mobi"
    Tandem Mobi is in open beta. Use the [`dev` branch](../version/development.md#status-for-tandem-mobi-support){: target="_blank" }.
    
    * You must follow [zulipchat Tandem Mobi Open Beta topic](https://loop.zulipchat.com/#narrow/channel/144182-development/topic/Tandem.20Mobi.20Open.20Beta/with/640908737)

    Read these pages in *LoopDocs*:

    * [Add a Tandem Mobi Pump](../setup/add-pump.md#tandem-mobi-setup){: target="_blank" }
    * [Status for `dev` Branch](../version/development.md#status-for-dev-branch){: target="_blank" }: the `dev` branch is *Loop* 4 development code

The Tandem Mobi pump manager, TandemKit, is open-source code that is not affiliated with Tandem Diabetes Care.

![Tandem Mobi pump](img/tandem-mobi.png){width="300"}
{align="center"}

The Tandem Mobi is a small, 200 U tubed pump from Tandem Diabetes Care. It talks to the iPhone with Bluetooth.

Before you add the Tandem Mobi to the *Loop* app, know that:

* The Tandem Mobi can be controlled by the Tandem Mobi app or by the *Loop* app, but not by both
* When you add the Tandem Mobi to the *Loop* app, Control-IQ on the pump is turned off so the *Loop* app can control insulin delivery
* You need the pump's charging pad and the 6-digit pairing code (PIN) found inside the cartridge area of the pump to pair the pump with the *Loop* app
* The pump beeps or vibrates each time the *Loop* app sends a bolus or temp basal command, whether automatic or manual; the current Mobi firmware has no silent option for commands sent over Bluetooth (see [Mobi Sound Settings](../setup/add-pump.md#mobi-sound-settings){: target="_blank" })

For step-by-step instructions, see [Tandem Mobi Setup](../setup/add-pump.md#tandem-mobi-setup){: target="_blank" }.

- - -

## Check Medtronic Pump Version

Only some older *Medtronic MiniMed* pumps work with the *Loop* app, and only with older firmware. These pumps were made from about 2006 to 2012. They also need a [RileyLink compatible device](rileylink.md).

| Pump Model | Firmware |
|---|---|
| 515 or 715 | Any |
| 522 or 722 | Any |
| 523 or 723 | 2.4 or lower |
| Worldwide Veo 554 or 754 | 2.6A or lower |
| Canadian/Australian Veo 554 or 754 | 2.7A or lower |

!!! warning "Newer MiniMed Pumps Are Not Compatible"
    MiniMed is now a separate company from Medtronic. Its newer pumps, such as the 770G and 780G, reuse 7xx numbers but cannot be used with the *Loop* app.

Newer firmware blocks the remote control the *Loop* app needs, and firmware cannot be downgraded. Check the firmware before you buy a used pump.

![insulin pumps](img/pump.png)

### Medtronic Pump Model

Compatible pumps say *Medtronic MiniMed* on the back. To find the model, look for the sticker on the back of the pump. On the right side, it says REF MMT-XXXXXX.

![Pump](img/pump_model.jpg)

!!! note ""

    - MMT ---> Pump Manufacturer Model (MiniMed Medtronic)
    - 722 ---> Pump Model Number
    - NA ---> Pump Region (NA=North America, CA=Canada/Australia, WW=Worldwide)
    - S ---> Pump Color (S=Smoke, L=Clear/Lucite, B=Blue, P=Pink/Purple)

Some pumps have an “L”, “S” or “R” before the pump region, for example MMT-722LNAS. This does not affect compatibility.

### Medtronic Pump Firmware

You only need to check the firmware on 523/723 and 554/754 pumps.

If the pump has been stored without a battery, put a battery in. As it starts up, the firmware version shows briefly on the bottom right of the screen, so watch for it.

If the pump has been running, follow these steps:

1. Press the ![img/esc.png](img/esc.png){width="40"} button on your pump
1. Scroll down with the ![img/light_button.png](img/light_button.png){width="40"} button to the bottom of the status display
1. Read the bottom line of the display

![Firmware](img/pump_firmware.png)

- - -

## Next Step: Compatible CGM

Next, check that you have a [Compatible CGM](cgm.md).
