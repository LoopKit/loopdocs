---
hide:
    - navigation
---

*LoopDocs* explains how to build, set up and use the *Loop* app.

## What is the *Loop* App?

The *Loop* app is an automated insulin delivery app that you build and run on an iPhone.

![Loop main display on phone](img/phone-loop-3.svg){width="300"}
![Loop watch screen on watch](img/watch-loop-3.svg){width="200"}

* It uses your settings, meal entries and CGM readings to adjust insulin and keep your glucose in the correction range you choose
    * You enter your therapy settings, such as basal rates, carb ratio and insulin sensitivity
    * You choose your CGM and pump
* You choose how the app runs:
    * <code>Closed Loop</code>: the app predicts your glucose and adjusts insulin for you
    * <code>Open Loop</code>: the app makes recommendations that you manually decide whether to accept; use it to learn the app, and test settings.

### What is&nbsp;_<span translate="no">Loop</span>_&nbsp;Video

!!! success "&nbsp;_<span translate="no">Loop</span>_&nbsp;Video"
    * The [What is&nbsp;_<span translate="no">Loop</span>_](https://youtu.be/64qhgnmkyAE) video and its [slides (pdf)](http://www.loopandlearn.org/wp-content/uploads/2021/05/What-is-Loop.pdf) are from the&nbsp;<span translate="no">Loop and Learn</span>&nbsp;team. They show an earlier version of the app, but are still a good introduction.
    * Thanks to Tina and Reese Hammer for the video and Matthew Fouse for the graphics

## Is the *Loop* App Right for Me?

The *Loop* app may suit you if you:

* Use or have access to a [compatible pump](intro/pump.md) and [compatible CGM](intro/cgm.md)
* Are willing to learn the app, test your settings and rebuild the app when needed
* Like to make a note of your meals
    * *Loop* only needs an estimate of meal size
    * It recommends a bolus which you can accept or modify
    * With every glucose reading from your CGM, *Loop* updates that recommendation to increase or decrease the insulin it automatically delivers

The *Loop* app is one of several automated insulin delivery (AID) systems. Compare it with the others before you start:

* **Commercial systems**, such as Omnipod 5 or Tandem Control-IQ, are approved by regulators and supported by the manufacturer. You do not build anything, but you have fewer choices of settings and devices.
* **Trio** is another open-source app that you build for iPhone. It uses a different algorithm, based on OpenAPS, with more settings to adjust. See the [Trio documentation](https://triodocs.org){: target="_blank" }.
* **AAPS** is an open-source system for Android phones. It also uses a different algorithm, based on OpenAPS. See the [AAPS documentation](https://androidaps.readthedocs.io/en/latest/){: target="_blank" }.

## What are my next steps?

This site shows you, step by step, how to [**build**](intro/requirements.md){: target="_blank" }, [**set up**](setup/overview.md){: target="_blank" } and [**operate**](operation/loop/open-loop.md){: target="_blank" } the *Loop* app. You do not need a technical background.

You can build the app two ways:

* With a [browser](browser/bb-overview.md){: target="_blank" } on any computer or tablet; the app installs on your iPhone with *TestFlight*
* With an **up-to-date** [*Mac*](build/overview.md){: target="_blank" }; the app installs directly on your iPhone

Read this site before you start, and come back to it often. Expect to test and adjust your settings. If you get stuck, ask the volunteer community, and tell us which page confused you.

> Building your own app does not mean doing it alone!

Once you use the app, follow at least one support group for important updates.

!!! info "Coming Next: *Loop* 4"
    The next major version of the *Loop* app is being tested in the `dev` branch. Where the steps differ, some pages show *Loop* 3 and *Loop* 4 tabs. Pick a tab here and *LoopDocs* shows that version on every page until you pick the other one.

    === "Loop 3"

        As a new user, you will probably start with *Loop* 3, the released version of the *Loop* app. Keep this tab selected.

    === "Loop 4"

        *Loop* 4 is development code for experienced users who follow zulipchat. Before you build it, read [Status for `dev` Branch](version/development.md#status-for-dev-branch).

## Important Disclaimer

Talk with your health care professional about your diabetes management.

* The *Loop* app is open-source software used by many people. No government agency has approved it for therapy.
* **You take full responsibility for building and running this system and do so at your own risk.**

## Volunteer Community

Volunteers write the code, answer questions and keep this website up to date, in their personal and family time. Please give some of your time too: read this website before you start using the *Loop* app.
