## Compatible Pump

!!! info "Before You Start"
    - Omnipod users: Omnipod Pod Types of Omnipod 5, DASH and Eros (Classic) are compatible
    - Medtrum Nano users: both 200 U and 300 U patches are supported
    - Medtronic users: 10 minutes to put a battery in and look at model and firmware
    - Dana users: the Dana-i, Dana-i2 and DanaRS-v3 are supported with v3.14.15 or newer
    - Tandem Mobi users: you must be willing to build a feature branch based on *Loop* 4 development code and follow the open beta on zulipchat

!!! abstract "Summary"
    - If you use [Omnipod](#omnipod-pumps) - your pump is supported
    - If you use [Medtrum Nano](#medtrum-nano) - your pump is supported
    - If you use [Dana](#sooil-dana-pumps) - check which kind
    - If you have a Medtronic pump, check the [Medtronic Pump Version](#check-medtronic-pump-version) list to ensure compatible model/firmware
    - For expert testers only, must build a special branch:
        - [Tandem Mobi](#tandem-mobi) - in open beta

!!! question "FAQs"
    - **"How can I find a compatible Medtronic pump?"** Refer to [Finding a Medtronic Pump](../faqs/loop-faqs.md#finding-a-medtronic-pump).
    - **"What are the differences between Medtronic pump models?"** This question is answered in the [Extra Details](#extra-details-on-medtronic) section.
    - **"But what about the other types of pumps?"** Only the pumps listed in Summary work with the *Loop* app at this time.
        - There are other open-source closed loop options such as [AAPS: Android Artificial Pancreas System](https://androidaps.readthedocs.io/en/latest/index.html) and [OpenAPS](https://openaps.readthedocs.io/en/latest/) that support other pumps
    - **"Can I change the firmware of my Medtronic pump?"** No.

- - -

## Pumps Compatible with the *Loop* app

These types of pumps are compatible with the *Loop* app.

* [Omnipod Classic (or Eros) Pods](pump.md#omnipod-pumps)
* [Omnipod DASH Pods](#omnipod-dash)
    * With the v3.14.11 or newer release of the Loop app, the issues with iPhone 16/17e are improved
    * See caveat about [iPhone 16 and 17e](phone.md#compatible-device){: target="_blank" }
* [Omnipod 5 Pods](#omnipod-5)
* [Medtrum Touchcare Nano](#medtrum-nano) (v3.14.2 or newer)
* [Dana-i / Dana-i2 / DanaRS-v3](#sooil-dana-pumps) (v3.14.15 or newer)
* [Older Medtronic pumps](pump.md#check-medtronic-pump-version)

Some pumps need a special branch. Only test them if you are willing to update often, pay close attention and go back to open loop when needed.

* [Tandem Mobi](#tandem-mobi) (in open beta, work in progress)

- - -

## Omnipod Pumps

!!! warning "Reminder and Disclaimer"

    The use of Omnipod pumps with the *Loop* app is not supported by Insulet, although they are aware it is happening. Do not call Insulet asking for help with your *Loop* app build, setup, or operation. You are fully responsible for your use of the *Loop* app and do so at your own risk. Please read these documents and familiarize yourself with the *Loop* app before using it.

### Omnipod 5

!!! success "Omnipod 5 Pods are supported; v3.14.11 or newer strongly recommended"

### Omnipod DASH

The DASH system has the newer, slimmer locked-android Personal Diabetes Manager (PDM) and built-in BLE communications in the Pod, so there is no requirement for a RileyLink compatible device.

**A RileyLink-compatible device is not required to use DASH with the *Loop* app. The communication with your iPhone uses Bluetooth.**

![img/dash.png](img/dash.png){width="750"}
{align="center"}

### Omnipod Eros

Eros Pods (also known as Gen 3 or Classic) were launched in 2013 and continue to be sold by Insulet in some countries. Insulet stopped providing Eros Pods in the US end of December 2023. As far as we know, there are no timelines announced for the discontinuation of Eros Pods for other countries. Insulet doesn't specifically call these "Eros" anymore, they just use the term "Omnipod system". For clarity, from [Insulet's webpage](https://www.omnipod.com/discontinuation):

!!! info "Alternative Names for Omnipod Eros Pump and Pods"

    **Eros** pump is also known as **Classic**, or **UST400**, or *Omnipod Insulin Management* **System**.  

    Pharmacy sites sometimes may refer to the **Eros Pods** as **Gen 3** but they are the same Pods. 
    
Eros system has a big Personal Diabetes Manager (PDM) that does not look like a phone.

![img/eros.png](img/eros.png){width="750"}
{align="center"}
- - -

## Medtrum Nano

Medtrum support was added to version 3.14.2.

!!! info "All versions are supported!"
    Both 200U (MD0201 & MD8201) and 300U (MD8301) version are supported with v3.14.2 or newer of the *Loop* app.

**Every Medtrum patch pump has built-in BLE communications. Therefore, no RileyLink-compatible device is needed to use Medtrum patch pump with the *Loop* app.**


The Medtrum patch pump is the second tubeless pump option available to the *Loop* app.
The patch pump is 13.8gram, 40.5mm X 31.5mm x 11.5mm, making it the smallest and most discreet patch pump on the market as of now.
It uses a steel cannula, instead of the Teflon cannula of the Omnipods, with a virtually painless insertion.

![Medtrum Nano 200U](img/medtrum.jpeg){width="250"}
{align="center"}

- - -

## Check Medtronic Pump Version

* Medtronic 515 or 715 (any firmware)
* Medtronic 522 or 722 (any firmware)
* Medtronic 523 or 723 (firmware 2.4 or lower)
* Medtronic Worldwide Veo 554 or 754 (firmware 2.6A or lower)
* Medtronic Canadian/Australian Veo 554 or 754 (firmware 2.7A or lower)

If you have one of the pumps listed above, you are good to go on Loop! Congrats!

## Extra Details on Medtronic

![insulin pumps](img/pump.png)

There are a number of Medtronic insulin pumps manufactured between 2006 – 2012 which are compatible with the *Loop* app.  Compatibility has two requirements: (1) pump model and (2) firmware.

### Medtronic Pump Model

To determine your pump model, look at the back of your pump to locate the sticker similar to that shown in the graphic below.  On the right-hand side of the sticker, it says REF MMT-XXXXXX

![Pump](img/pump_model.jpg)

!!! note ""

    - MMT ---> Pump Manufacturer Model (MiniMed Medtronic)
    - 722 ---> Pump Model Number
    - NA ---> Pump Region (NA=North America, CA=Canada/Australia, WW=Worldwide)
    - S ---> Pump Color (S=Smoke, L=Clear/Lucite, B=Blue, P=Pink/Purple)

Some pumps may have an “L” or “S” or "R" before the pump region, e.g. a model number like MMT-722LNAS.  This does not affect compatibility with the *Loop* app.

### Medtronic Pump Firmware

A pump’s firmware is the internal software that runs your pump.  Older Medtronic firmware allows the *Loop* app to act as a “remote control” to set temporary basal rates and report back pump data.  Newer firmware disabled that “remote control” access and therefore cannot be used with open-source automated insulin delivery (OS-AID) systems.  There is currently no ability to downgrade a pump’s firmware or replace it with older firmware.  Before you buy a used pump, make sure the pump firmware is compatible.

!!! note ""

    The firmware on all 515/715 and 522/722 model Medtronic pumps is compatible with Loop. You will only need to check the firmware version for 523/723 and 554/754 model Medtronic pumps.

    + Medtronic 515 or 715 --> any firmware
    + Medtronic 522 or 722  --> any firmware
    + Medtronic 523 or 723 --> firmware 2.4 or lower
    + Medtronic Worldwide Veo 554 or 754 --> firmware 2.6A or lower
    + Medtronic Canadian/Australian Veo 554 or 754 --> firmware 2.7A or lower

To find your pump’s firmware you will need to power it on. If the pump has not been powered on for some time (i.e., has been in storage without a battery for a while), it will run through a start-up count and the firmware version will appear on the bottom right of the pump’s screen.  Don’t turn away, as the version number will only be displayed for a little while before the pump moves to other information displays.  

If the pump has been active recently or has a reservoir installed, follow these steps:

1. Press the ![img/esc.png](img/esc.png){width="40"} button on your pump.  

2. Scroll down with the ![img/light_button.png](img/light_button.png){width="40"} button to the bottom of the status display.  

3. Read the bottom line of the display.

![Firmware](img/pump_firmware.png)

### Medtronic Pump Differences

If you are in the position of being able to choose from different pump models, there are some slight differences between the Loop-compatible Medtronic pumps that may influence your decision.

**500 vs 700**:  The difference between the Medtronic 500 series and the 700 series pumps is the size of the insulin reservoirs.  The 500 series pumps use a 180-unit reservoir, and the 700 series pumps use a 300-unit reservoir (or smaller 180-unit reservoir, if you want).

**x15/x22 vs x23/x54**:  The noteworthy differences between the x15 and x22 pumps versus the x23 and x54 series pumps are:

* The x23/x54 pumps will allow for smaller insulin deliveries in certain situations if the smaller scroll rate is selected in the Bolus>Setup>Scroll Rate menu.

|Pump Model  |Basal increments  |Bolus increments  |Range  |
|---------|---------|---------|---------|
|515/715</br>and</br>522/722     |  0.05</br>0.1       |    0.1</br>0.1     | deliveries of less than 10 units</br>greater than 10 units        |
|523/723</br>and</br>554/754     |  0.025</br>0.05</br>0.1       |   0.025 </br>0.05 </br>0.1      | between 0.025 to 0.975 units</br>between 1 to 9.95 units</br>greater than 10 units        |

* Additionally, because of the way the *Loop* app fetches information from the pump, the x23/x54 series of pumps are slightly better at conserving battery life through the use of the MySentry packets to collect information from the pump.  x22 pumps do not use MySentry.

* The x23/x54 series pumps are also faster at delivering boluses greater than 10 units.  On an x23 pump, a 13-unit bolus takes 5:00 minutes to complete.  On an x22 pump, a 13-unit bolus takes 8:40 minutes to complete.

## Sooil Dana pumps

Dana support was added to version 3.14.15.

!!! info "Supported Dana pumps"
    The Dana-i, Dana-i2 and DanaRS-v3 are supported with v3.14.15 or newer of the *Loop* app, and in the `dev` branch (*Loop* 4). DanaRS pumps need firmware v3 or newer.

    Read these pages in LoopDocs:

    * [Add a Dana Pump](../setup/add-pump.md#dana-setup){: target="_blank" }
    * [Dana Troubleshooting](../troubleshooting/dana-faq.md){: target="_blank" }
    * [Dana Pump](../pumps/dana.md){: target="_blank" }, including what happens if the phone loses contact with the pump during a bolus

    For questions, use the [zulipchat DanaKit topic](https://loop.zulipchat.com/#narrow/channel/144182-development/topic/DanaKit.20Troubleshooting/with/547829260).

**Every Dana pump has built-in BLE communications. Therefore, no RileyLink-compatible device is needed to use Dana-i / Dana-i2 / DanaRS-v3 with the *Loop* app.**

### Dana-i

The Dana-i was released in 2020 by the Korean pump manufacturer Sooil.

![Dana-i](img/dana-i.png){width="250"}
{align="center"}

### Dana-i2

The Dana-i2 is the newest Dana model from Sooil. It is supported with v3.14.15 or newer of the *Loop* app.

![Dana-i2](img/dana-i2.png){width="250"}
{align="center"}

### DanaRS

DanaRS pumps with firmware version v1 are not supported. Only firmware version v3 and newer are supported with the *Loop* app.
[Check here](../setup/add-pump.md#check-dana-pump-version) to see how to check your firmware version.

![DanaRS-v3](img/danars.png){width="250"}
{align="center"}


## Tandem Mobi


!!! warning "You must build a feature branch to use Tandem Mobi"
    Tandem Mobi is in open beta. Use the [`feat/tandem-next-dev` feature branch](../version/development.md#tandem-mobi-open-beta){: target="_blank" }.
    
    * You must follow [zulipchat Tandem Mobi Open Beta topic](https://loop.zulipchat.com/#narrow/channel/144182-development/topic/Tandem.20Mobi.20Open.20Beta/with/640908737)

    Read these pages in LoopDocs:

    * [Add a Tandem Mobi Pump](../setup/add-pump.md#tandem-mobi-setup){: target="_blank" }
    * [Status for `dev` Branch](../version/development.md#status-for-dev-branch){: target="_blank" }: the `feat/tandem-next-dev` branch is *Loop* 4 development code
    * Tandem Mobi support is coming to the `dev` branch soon

!!! warning "Reminder and Disclaimer"
    The use of the Tandem Mobi with the *Loop* app is not supported by Tandem Diabetes Care. Do not call Tandem asking for help with your *Loop* app build, setup, or operation. The Tandem Mobi pump manager, TandemKit, is open-source code that is not affiliated with Tandem.

**The Tandem Mobi has built-in Bluetooth communications. Therefore, no RileyLink-compatible device is needed to use the Tandem Mobi with the *Loop* app.**

![Tandem Mobi pump](img/tandem-mobi.png){width="300"}
{align="center"}

The Tandem Mobi is a small, 200 U tubed pump from Tandem Diabetes Care.

Before you add the Tandem Mobi to the *Loop* app, know that:

* The Tandem Mobi can be controlled by the Tandem Mobi app or by the *Loop* app, but not by both
* When you add the Tandem Mobi to the *Loop* app, Control-IQ on the pump is turned off so the *Loop* app can control insulin delivery
* You need the pump's charging pad and the 6-digit pairing code (PIN) found inside the cartridge area of the pump to pair the pump with the *Loop* app
* The pump beeps or vibrates each time the *Loop* app sends a bolus or temp basal command, whether automatic or manual; the current Mobi firmware has no silent option for commands sent over Bluetooth (see [Mobi Sound Settings](../setup/add-pump.md#mobi-sound-settings){: target="_blank" })

For step-by-step instructions, see [Tandem Mobi Setup](../setup/add-pump.md#tandem-mobi-setup){: target="_blank" }.

- - -

## Next Step: Compatible CGM

Next, check that you have a [Compatible CGM](cgm.md).
