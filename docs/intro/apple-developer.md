## Enroll in Apple Developer Program

!!! info "Time Estimate"
    - 15-20 minutes to complete the enrollment forms
    - up to 2 days to wait for confirmation email that enrollment has been activated

!!! abstract "Summary"
    - Enroll in a paid individual account ($99 per year) at the [Apple Developer website](https://developer.apple.com/programs/enroll/)
    - A free account only works with [Build with *Mac*](../build/overview.md){: target="_blank" } and must be rebuilt every 7 days; see [Free Developer Account](#free-developer-account)

!!! question "FAQs"
    - **"Can I use someone else's Apple Developer account?"** See this [Answer](../faqs/loop-faqs.md#can-i-use-someone-elses-apple-developer-account){: target="_blank" }.
    - **"Do I use my Apple ID or my child's Apple ID to enroll in the Apple Developer program?"** The Apple ID you use to enroll in the developer program must be associated with an adult. It does not need to be the same Apple ID as the Looper uses on their iPhone. For example, a parent installing the *Loop* app on their child's iPhone should configure a separate Apple ID for their child, but should use their own Apple ID to build the Loop app for that child.
    - **"How long does it take to have my Apple Development account active after I enroll?"** After you enroll, make sure you look for a confirmation email. Apple says it can take up to 24-48 hours to confirm and setup a new Apple developer account. However, some people have had the process take minutes. One SURE way to make it take longer is to use a different credit card to pay for the Apple Developer account enrollment than is already associated with that Apple ID. When you do that, finishing the enrollment process may be a hassle.

## Loopers Need Their Own Apple ID

The Apple ID is DIFFERENT than the Apple Developer ID.

!!! warning "Apple ID"
    Parents should set up a **different** Apple ID for each of their looper children and looper children should **not** use the parent Apple ID. Use Apple's Instructions for [Create an Apple ID for your child](https://support.apple.com/en-us/HT201084).

    The Apple Health record is a convenient record of blood glucose, insulin and carbohydrates and should be associated with only one individual.

    Sharing an Apple ID among two or more loopers can cause safety issues. You don't want Sally to be dosed for Joe's lunch in addition to her own and vice versa.

    * The *Loop* app does not read Carbohydrates from Apple Health by default, but if you need that feature, you can [modify your feature flags](../version/build-time-flag.md){: target="_blank" }.

## Developer Account

To build the *Loop* app on a phone, you need an *Apple* Developer account that belongs to an adult (18 or older). It is tied to the email address of that adult's Apple ID. One account can build the *Loop* app for everyone in your family.

## Paid Developer Account

Most people use a paid account:

1. It costs $99 per year and renews automatically each year. You can change that in your developer account settings.
1. One account can build the *Loop* app on many phones, for everyone in your household.
1. With [Build with Browser](../browser/bb-overview.md), a paid account is required, and you [update the app](../browser/bb-update.md) at least every 90 days.
1. With [Build with *Mac*](../build/overview.md), you build at least once a year.

### Enroll

To enroll in a paid individual account, go to the [Apple Developer website](https://developer.apple.com/programs/enroll/).

Use the credit card already linked to the Apple ID you use for the developer account. A different card can cause delays.

### Next Steps

Read the next two pages. You will be reminded again when you set up your app.

* [Test Settings](test-settings.md)
* [Loop Data](loop-data.md)

## Free Developer Account

A free account can make sense if you have a *Mac*, want to build for free, and want to try the *Loop* app with the [Simulator](../version/simulator.md){: target="_blank" } before you pay for an account.

Know the limits before you choose it:

1. It only works with [Build with *Mac*](../build/overview.md).
1. The app expires 7 days after you build it. On day 7, it opens to a white screen and closes, and you must rebuild it from your *Mac*. Rebuilding early does not reset the 7-day clock.
1. Free accounts cannot use Apple Push notifications, so you cannot send [Remote Commands](../nightscout/remote-overview.md){: target="_blank" } through *Nightscout*. The build steps include an extra step to remove Siri and Apple Push.
1. When you switch to a paid account, you must rebuild the app, [enter all your settings again](../build/build-free-loop.md#switching-from-free-to-paid-memberships), and add your pump and CGM again. With Omnipod or Medtrum, that means starting a new Pod or patch pump.

With a free account, you don't enroll on the *Apple* Developer website. You set up the free account when you get to the [Xcode Settings](../build/xcode-settings.md) page.
