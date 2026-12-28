## Browser Builds Are Failing Right Now {#github-mac-shortage}

**New to *Loop*? Do not start with this method right now.** Use [Build with *Xcode* Cloud](../build/xcode-cloud.md){: target="_blank" } instead. It is new, but it is much easier to set up, and it does not use *GitHub*'s Macs.

!!! warning "Temporary Notice, December 27, 2026"
    **If you already use the *Loop* app**

    Most builds have failed since about December 21, at all hours and on weekends.

    **What you see**

    The action waits about 15 minutes, then fails with this message: "The job was not acquired by Runner of type hosted even after multiple attempts".

    **What it means**

    *GitHub* had no Mac free for you. This message does not mean there is a problem with your secrets, certificates or fork.

    **What to do**

    * Keep the *Loop* app that is on your phone. Do not delete it.
    * Do not change or delete your secrets or certificates because of this message.
    * Check when your app expires. In the *Loop* app, tap Settings and scroll to the bottom.
    * **Best choice: change to [Build with *Xcode* Cloud](../build/xcode-cloud.md){: target="_blank" }.** *Apple* builds the app, so it does not use *GitHub*'s Macs. Read the whole page before you start.
    * If you want to keep trying with a browser, [update your fork](bb-update.md#up-to-date-or-behind){: target="_blank" } before you build. With v3.14.16, a normal build needs one Mac instead of three. This gives you a better chance, but builds can still fail.
    * Start trying to build well before that date. Try again each time it fails. It may take many tries.
    * If you can use a Mac, you can [Build with *Mac*](../build/overview.md){: target="_blank" } instead. This does not use *GitHub*'s Macs. Use the same *Apple Developer* account to keep your settings.

    **When to ask for help**

    Mentors can help only a few people at a time. For now, please ask for build help only if:

    * your app expires within one week, or
    * your CGM or pump needs a critical update to the *Loop* app

    Ask in one place only: the [LoopandLearn Facebook Group](https://www.facebook.com/groups/LOOPandLEARN){: target="_blank" } or [Zulipchat](https://loop.zulipchat.com/#narrow/channel/148543-Loop/topic/Browser.20Build){: target="_blank" }. Say when your app expires, or which update you need.

??? info "Want more details? (Click to open/close)"
    A [reply in *GitHub*'s community forum](https://github.com/community/community/discussions/211885#discussioncomment-20363545){: target="_blank" } says more Macs are planned for January. Builds may be mostly back to normal during January and February. This is a plan, not a promise.
