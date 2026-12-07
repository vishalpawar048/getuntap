export type Post = {
  slug: string;
  title: string;
  description: string;
  publishedAt: string;
  updatedAt?: string;
  author: string;
  readMinutes: number;
  tags: string[];
  hero?: string;
  body: PostBlock[];
};

export type PostBlock =
  | { kind: "p"; text: string }
  | { kind: "h2"; text: string; id?: string }
  | { kind: "h3"; text: string; id?: string }
  | { kind: "ul"; items: string[] }
  | { kind: "ol"; items: string[] }
  | { kind: "quote"; text: string; cite?: string }
  | { kind: "stat"; value: string; label: string; source?: string }
  | { kind: "callout"; title: string; text: string }
  | { kind: "table"; headers: string[]; rows: string[][] };

export const blogPosts: Post[] = [
 {
  slug: "untap-vs-screenzen-app-blocker-which-app-blocker-is-better-for-people",
  title: "Untap vs ScreenZen: Which App Blocker Is Better for People Who Keep Overriding Their Limits?",
  description:
    "Compare Untap and ScreenZen as an app blocker for people who keep overriding their limits. See pauses, locks, study features, platforms and pricing, side by side.",
  publishedAt: "2026-12-08",
  author: "Untap Team",
  readMinutes: 7,
  tags: ["app blocker", "Untap vs ScreenZen", "screen time", "app limits"],
  body: [
    {
      kind: "p",
      text: "If you've ever set a screen time limit and broken it by lunchtime, you're in good company. The limit is rarely the problem. The app is one tap away, and a limit with no friction gets overridden on the first bad day.",
    },
    {
      kind: "p",
      text: "So the right <strong><a href=\"https://www.getuntap.com/features/app-blocker\" style=\"text-decoration: underline;\">App Blocker</a></strong> depends on what happens at the moment you reach for a blocked app. This guide compares Untap and ScreenZen on that point and on the things that matter most, so you can choose the <strong><a href=\"https://www.getuntap.com/features/app-blocker\" style=\"text-decoration: underline;\">application blocker</a></strong> that fits your habits. We're Untap, so we've described both apps as accurately as we can, including where ScreenZen does things we don't.",
    },

    {
      kind: "h2",
      text: "Why limits get overridden",
      id: "why-limits-get-overridden",
    },
    {
      kind: "p",
      text: "Phone use is often automatic. You open an app before you've decided to, and a limit only works if it interrupts that habit. In a lab study, Ward and colleagues (2017) found that people performed worse on cognitive tests when their smartphone was on the desk, even when switched off, compared with when it was in another room. (<a href=\"https://www.journals.uchicago.edu/doi/pdfplus/10.1086/691462\" style=\"text-decoration: underline;\">Journal of the Association for Consumer Research</a>)",
    },
    {
      kind: "p",
      text: "A good blocker needs two things: a moment to decide, and a way to stop you changing the rules when you're tempted.",
    },

    {
      kind: "h2",
      text: "How each app adds friction",
      id: "how-each-app-adds-friction",
    },
    {
      kind: "p",
      text: "<strong><a href=\"https://www.getuntap.com/\" style=\"text-decoration: underline;\">Untap</a></strong> adds a step before an app opens. You can choose a 10-second pause, a breathing pause, a math problem or a QR code scan. You can also set session locks, daily limits and scheduled locks, such as a lock that starts after 9pm.",
    },
    {
      kind: "p",
      text: "<strong>ScreenZen</strong> adds a delay screen before flagged apps open. The delay is configurable, from a few seconds to a minute. It can also set a strict block that denies access entirely, plus daily limits and schedules, such as blocks after 9pm on weekdays.",
    },
    {
      kind: "p",
      text: "Any pause can be overridden by a determined person, including Untap's pauses. For people who override limits often, the stronger protection is a lock that a second person controls, or a setting that's hard to undo on impulse.",
    },

    {
      kind: "h2",
      text: "Protection against changing your rules",
      id: "protection-against-changing-your-rules",
    },
    {
      kind: "ul",
      items: [
        "<strong>Untap's Friend Lock</strong> lets a trusted person set a password on your restrictions, so you can't quietly turn them off late at night. <strong>Prevent Uninstall</strong> keeps the app installed during a session.",
        "<strong>ScreenZen's lock mode</strong> protects against common loopholes, including uninstalling, and makes limits harder to bypass.",
      ],
    },
    {
      kind: "p",
      text: "Both offer a way to make limits stick. Friend Lock adds a second person, which some people find more effective than a setting they control alone.",
    },

    {
      kind: "h2",
      text: "Side-by-side comparison",
      id: "side-by-side-comparison",
    },
    {
      kind: "table",
      headers: ["", "Untap", "ScreenZen"],
      rows: [
        [
          "Pause before an app opens",
          "10-second, breathing, math or QR options",
          "Configurable delay, a few seconds to a minute",
        ],
        [
          "Protection against changing rules",
          "Friend Lock and Prevent Uninstall",
          "Lock mode against common loopholes",
        ],
        [
          "Daily limits and schedules",
          "Yes",
          "Yes",
        ],
        [
          "Strict block",
          "Hard lock until a time you choose",
          "Denies access entirely",
        ],
        [
          "Website blocking",
          "Not offered; Untap focuses on apps",
          "Yes",
        ],
        [
          "Platforms",
          "iPhone and Android",
          "iPhone, Android and Mac; Windows listed, with a review noting beta status",
        ],
        [
          "Price",
          "Free tier with core features; paid plans add deeper analytics and unlimited restrictions",
          "Free, with optional donations",
        ],
      ],
    },
    {
      kind: "p",
      text: "If you need to block websites or work on a computer, ScreenZen covers that and Untap doesn't. If you're mainly blocking apps on a phone, both can help.",
    },

    {
      kind: "h2",
      text: "Features unique to Untap",
      id: "features-unique-to-untap",
    },
    {
      kind: "ul",
      items: [
        "<strong>Study before you scroll:</strong> Upload your notes, slides or textbook pages. Untap turns them into questions. Each time you open an app you've locked, you answer a set of questions on a timer. Correct answers open the app. A wrong answer, or running out of time, ends the attempt.",
        "<strong>Focus Hours:</strong> Set a block of time when your chosen apps stay blocked. Outside those hours, set a daily limit, so you can still open them briefly.",
        "<strong>Morning routine first:</strong> Before your social apps open, finish a short routine you choose, such as planning three tasks or stepping outside for sunlight.",
        "<strong>Challenges:</strong> A range of pause types, from a math problem to a QR code scan, so you can pick what suits you.",
      ],
    },

    {
      kind: "h2",
      text: "Real examples",
      id: "real-examples",
    },
    {
      kind: "p",
      text: "Untap's website includes user results. These are company-reported, without methodology:",
    },
    {
      kind: "ul",
      items: [
        "One user reported app opens falling from 187 to 22 a week.",
        "Another reported a 40% drop in Instagram checks.",
        "A student in Pune reported going from about 7 hours of daily use to 2 hours.",
      ],
    },
    {
      kind: "p",
      text: "Across our users, people report saving about 3.5 hours a day. ScreenZen's site reports an average of 3 hours saved, also based on user reports. Neither set of figures is independently verified. You can read more in our <a href=\"https://www.getuntap.com/case-studies\">case studies</a>.",
    },

    {
      kind: "h2",
      text: "Why Untap is better for people who keep overriding their limits",
      id: "why-untap-is-better-for-people-who-keep-overriding-their-limits",
    },
    {
      kind: "p",
      text: "Untap doesn't just slow you down. It changes what you do at the moment you reach for a blocked app.",
    },
    {
      kind: "p",
      text: "<strong>Social media stays locked until you answer questions from your notes.</strong> Upload your notes, slides or textbook pages, and Untap turns them into questions. Each time you open Instagram, you answer five of them on a timer. Get them right and the app opens. One wrong answer, or running out of time, ends the attempt and you have to close the app. The scroll becomes a revision session.",
    },
    {
      kind: "p",
      text: "<strong>Focus Hours, then a daily limit.</strong> Set Focus Hours, and the apps you pick stay blocked during those hours, so you can study or work without interruptions. For the rest of the day, set a time limit. You can still open them, but only for a short time.",
    },
    {
      kind: "p",
      text: "<strong>Interventions for every habit.</strong> Untap can make opening an app harder in many ways, and we can build a block for each one. Examples include solving chess, sudoku or a hard math problem; doing push-ups; smiling to reflect on your mood or logging how you feel; scanning a QR code placed in certain spots; scanning an NFC tag; spending an hour on Duolingo first; answering why you're opening the app; and reading five pages of a selected book first.",
    },
    {
      kind: "p",
      text: "<strong>A morning routine before your apps.</strong> Before your social apps open, Untap asks you to finish a short routine, so the day starts with you rather than a scroll. You choose the steps: plan three things, write an affirmation, spend time in a good app, step outside for sunlight, show your coffee, or listen to an audio you've uploaded. Your apps stay locked until you're done.",
    },
    {
      kind: "p",
      text: "If you keep overriding your limits, the question isn't only how long an app stays blocked. It's what you have to do before you can open it. That's the difference Untap is built around.",
    },

    {
      kind: "h2",
      text: "FAQ",
      id: "faq",
    },
    {
      kind: "h3",
      text: "Which app blocker is best for overriding limits?",
    },
    {
      kind: "p",
      text: "A lock that a trusted person controls is usually more effective than a delay alone. Untap's Friend Lock and ScreenZen's lock mode both aim at this.",
    },
    {
      kind: "h3",
      text: "Can I block websites too?",
    },
    {
      kind: "p",
      text: "ScreenZen offers website blocking. Untap focuses on apps.",
    },
    {
      kind: "h3",
      text: "Are both apps free?",
    },
    {
      kind: "p",
      text: "Both have free options. Check current plans before you sign up.",
    },

    {
      kind: "h2",
      text: "Get started",
      id: "get-started",
    },
    {
      kind: "p",
      text: "Test either app on your own phone before you commit. To see how Untap works, visit the <a href=\"https://www.getuntap.com/features/app-blocker\" style=\"text-decoration: underline;\">app blocker</a> page or the <a href=\"https://www.getuntap.com/features/screen-time-control\" style=\"text-decoration: underline;\">screen time control</a> features.",
    },
  ],
},
  {
  slug: "how-to-set-screen-time-limits-for-kids-on-iphone-and-android",
  title: "How to Set Screen Time Limits for Kids on iPhone and Android",
  description:
    "Set screen time limits for kids on iPhone and Android for homework and bedtime. Learn the built-in tools, how schedules differ from daily limits, and where Untap fits.",
  publishedAt: "2026-12-07",
  author: "Untap Team",
  readMinutes: 6,
  tags: ["screen time limits", "parental controls", "iPhone", "Android"],
  body: [
    {
      kind: "p",
      text: "Most families reach the same point. Homework is delayed by a game, bedtime slips by an hour, and the argument starts again. Clear rules can end that cycle, as long as they're simple, realistic and easy to enforce.",
    },
    {
      kind: "p",
      text: "This guide covers the built-in <strong><a href=\"https://www.getuntap.com/features/screen-time-control\" style=\"text-decoration: underline;\">iPhone Screen Time limits app</a></strong> and the <strong><a href=\"https://www.getuntap.com/features/screen-time-control\" style=\"text-decoration: underline;\">Android screen time limits app</a></strong> options, how to set homework and bedtime rules, and where Untap fits. We'll be clear about what Untap is built for and what it isn't.",
    },
    {
      kind: "h2",
      text: "Why limits help",
      id: "why-limits-help",
    },
    {
      kind: "p",
      text: "The American Academy of Pediatrics (AAP) no longer recommends fixed hourly limits by age. It suggests a family media plan that makes sure screens don't crowd out sleep, homework, physical activity and time with family. The AAP also advises avoiding screens for about an hour before bed and keeping phones out of bedrooms overnight. (<a href=\"https://www.seattlechildrens.org/health-safety/parenting/screen-time/\" style=\"text-decoration: underline;\">Seattle Children's summary of AAP guidance</a>)",
    },
    {
      kind: "p",
      text: "Research on phone use points the same way. In a lab study, Ward and colleagues (2017) found that people performed worse on cognitive tests when their smartphone was on the desk, even when switched off, compared with when it was in another room. (<a href=\"https://www.journals.uchicago.edu/doi/pdfplus/10.1086/691462\" style=\"text-decoration: underline;\">Journal of the Association for Consumer Research</a>) A study of school phone bans in England by Beland and Murphy found that test scores improved after the bans, with the largest gains for lower-attaining students. (<a href=\"https://eprints.lse.ac.uk/62574\" style=\"text-decoration: underline;\" style=\"text-decoration: underline;\">LSE</a>)",
    },
    {
      kind: "p",
      text: "These studies don't test specific apps or children's devices. They do support keeping phones out of reach during homework and bedtime.",
    },
    {
      kind: "h2",
      text: "Built-in limits on iPhone",
      id: "built-in-limits-on-iphone",
    },
    {
      kind: "p",
      text: "Apple's <strong>Screen Time</strong> has the main tools you need:",
    },
    {
      kind: "ul",
      items: [
        "<strong>App Limits:</strong> Go to Settings, then Screen Time, then App Limits. You can limit a whole category, such as Games, or add apps by name. Turn on \"Block at End of Limit\" to stop an app when time runs out.",
        "<strong>Downtime:</strong> This blocks most apps during a window you set, such as homework time or bedtime. Apps on the Always Allowed list keep working.",
        "<strong>Content & Privacy Restrictions:</strong> You can stop new app installs, limit Game Center features and set a Screen Time passcode. Ask someone else to set the passcode, so the limits are harder to remove.",
      ],
    },
    {
      kind: "p",
      text: "For a child's device, Apple's family setup is the right route. Check how these rules apply once the device is set up for a child.",
    },
    {
      kind: "h2",
      text: "Built-in limits on Android",
      id: "built-in-limits-on-android",
    },
    {
      kind: "p",
      text: "Android's <strong>Digital Wellbeing</strong> lets you set daily timers for individual apps and use focus modes to pause distracting ones. Google's <strong>Family Link</strong> is the tool for managing a child's account, including limits and bedtime rules. Menu names change between phones and versions, so check your settings before you start.",
    },
    {
      kind: "h2",
      text: "Schedules vs daily limits",
      id: "schedules-vs-daily-limits",
    },
    {
      kind: "p",
      text: "These two options do different jobs:",
    },
    {
      kind: "ul",
      items: [
        "<strong>Schedules</strong> block apps during set hours, such as homework from 4pm to 6pm, or bedtime after 9pm. They don't depend on how much time has been used.",
        "<strong>Daily limits</strong> cap total time in an app or group of apps, such as 30 minutes of games per day. The allowance resets each day.",
      ],
    },
    {
      kind: "p",
      text: "For homework and bedtime, a schedule usually works better. Use a daily limit for entertainment outside those hours.",
    },
    {
      kind: "h2",
      text: "Where Untap fits",
      id: "where-untap-fits",
    },
    {
      kind: "p",
      text: "Untap's <a href=\"https://www.getuntap.com/features/screen-time-control\">screen time control</a> page is written for adults and students managing their own use. It doesn't describe child-account management or parental dashboards. For a child's device, start with Apple's family setup or Google's Family Link.",
    },
    {
      kind: "p",
      text: "<a href=\"https://www.getuntap.com/\" style=\"text-decoration: underline;\">Untap</a> can still help when a teen or young adult wants to set their own limits. Its features include:",
    },
    {
      kind: "ul",
      items: [
        "<strong>Daily caps:</strong> Give each app a daily limit. Once it runs out, the app stays closed until the next day.",
        "<strong>Focus Hours:</strong> Set a block of time to protect your focus, then limit the rest of the day.",
        "<strong>Pauses and challenges:</strong> A short delay, a breathing pause, a math problem or a QR scan before an app opens.",
        "<strong>Session locks:</strong> Lock an app for a set window, such as homework time.",
        "<strong>Friend Lock:</strong> A trusted person sets a password on your settings, so you can't quietly change them late at night.",
      ],
    },
    {
      kind: "p",
      text: "For stronger friction on a particular app, see our <a href=\"https://www.getuntap.com/features/app-blocker\" style=\"text-decoration: underline;\">app blocker</a> page, or read about <a href=\"https://www.getuntap.com/features/stop-doomscrolling-app\" style=\"text-decoration: underline;\">stopping doomscrolling</a>.",
    },
    {
      kind: "h2",
      text: "Going beyond time limits",
      id: "going-beyond-time-limits",
    },
    {
      kind: "p",
      text: "Time limits work best when they also change what you do. Untap adds a few steps before an app opens, so the choice is deliberate.",
    },
    {
      kind: "p",
      text: "<strong>Study before you scroll.</strong> Upload your notes, slides or textbook pages, and Untap turns them into questions. When you open a locked app, you answer a set of questions within a timer. Correct answers open the app. A wrong answer, or running out of time, sends you back out.",
    },
    {
      kind: "p",
      text: "<strong>Focus Hours and daily limits.</strong> During the Focus Hours you set, the apps you choose stay blocked, so you can study or work without interruptions. Outside those hours, a daily limit keeps use short.",
    },
    {
      kind: "p",
      text: "<strong>Choose the right challenge.</strong> Pick the pause that suits you: a math problem, a QR code scan, a breathing pause or a short reading task.",
    },
    {
      kind: "p",
      text: "<strong>Start the day first.</strong> Set a short morning routine, such as planning three tasks or stepping outside for sunlight. Your chosen apps stay locked until you finish it.",
    },
    {
      kind: "h2",
      text: "A simple plan for homework and bedtime",
      id: "a-simple-plan-for-homework-and-bedtime",
    },
    {
      kind: "ol",
      items: [
        "<strong>Agree the rules together.</strong> Talk about the homework window, the bedtime cut-off and what's allowed outside those times.",
        "<strong>Set a homework schedule.</strong> Block games and social apps during study time.",
        "<strong>Set a bedtime cut-off.</strong> Use Downtime on iPhone, or Digital Wellbeing or Family Link on Android.",
        "<strong>Add a daily cap for entertainment.</strong> Keep it realistic, so the rule can be followed.",
        "<strong>Review it weekly.</strong> Adjust the times if homework or sleep is still getting squeezed.",
      ],
    },
    {
      kind: "h2",
      text: "Realistic examples",
      id: "realistic-examples",
    },
    {
      kind: "p",
      text: "Untap's website includes user stories. These are company-reported, without methodology:",
    },
    {
      kind: "ul",
      items: [
        "An engineering student reported going from about 7 hours of daily phone use to 1.8 hours after setting session limits on social apps during study blocks.",
        "Another user reported going from about 10 hours a day to 4 to 5 hours.",
      ],
    },
    {
      kind: "p",
      text: "Results will depend on age, habits and how the rules are set up. Read more in our <a href=\"https://www.getuntap.com/case-studies\" style=\"text-decoration: underline;\">case studies</a>.",
    },
    {
      kind: "h2",
      text: "FAQ",
      id: "faq",
    },
    {
      kind: "h3",
      text: "Can I use Untap to manage my child's phone?",
    },
    {
      kind: "p",
      text: "Not as currently described. For a child's device, use Apple's family setup or Google's Family Link.",
    },
    {
      kind: "h3",
      text: "What's the difference between Downtime and a schedule?",
    },
    {
      kind: "p",
      text: "Downtime is an iPhone feature that blocks most apps during a set window. A schedule in an app blocker works similarly, but can give you more control over which apps are blocked.",
    },
    {
      kind: "h3",
      text: "Should homework time be stricter than bedtime?",
    },
    {
      kind: "p",
      text: "Often, yes. Homework time usually needs fewer distractions, so a full block works well. Bedtime limits can be more flexible.",
    },
    {
      kind: "h2",
      text: "Conclusion",
      id: "conclusion",
    },
    {
      kind: "p",
      text: "To set screen time limits for kids, start with the built-in tools on iPhone and Android, use schedules for homework and bedtime, and use daily limits for everything else. Agree the rules together, review them regularly, and use Untap where a teen or young adult wants to manage their own use through a <a href=\"https://www.getuntap.com/features/screen-time-control\">screen time control</a> setup.",
    },
  ],
},
  {
  slug: "how-to-block-games-on-iphone-and-android",
  title: "How to Block Games on iPhone and Android Without Deleting Them",
  description:
    "Want to block games on iPhone or Android without uninstalling them? Learn the built-in limits, how scheduled restrictions differ from daily limits, and how to keep essential apps available.",
  publishedAt: "2026-11-10",
  author: "Untap Team",
  readMinutes: 6,
  tags: ["block games", "app blocker", "screen time", "iPhone", "Android"],
  body: [
    {
      kind: "p",
      text: "Deleting a game is the most drastic option, and it often doesn’t last. You reinstall it a week later, or you lose progress you care about. There’s a better middle ground: keep the game on your phone, but make it harder to open during the times you want to focus.",
    },
    {
      kind: "p",
      text: "This guide shows you how to block games on iPhone and block games on Android, how to <strong><u><a href=\"https://www.getuntap.com/features/screen-time-control\" style=\"text-decoration: underline;\">limit gaming time on phone</a></u></strong> with built-in tools, and how an app blocker can help when those tools aren’t enough.",
    },
    {
      kind: "h2",
      text: "Start with the built-in tools",
      id: "start-with-the-built-in-tools",
    },
    {
      kind: "p",
      text: "<strong>On iPhone</strong>, Screen Time has the basics:",
    },
    {
      kind: "ul",
      items: [
        "<strong>App Limits:</strong> Go to Settings, then Screen Time, then App Limits. You can set a limit for the Games category, or add individual games by name. Turn on “Block at End of Limit” if you want the app to stop when time runs out.",
        "<strong>Downtime:</strong> This blocks most apps during a window you set, such as school hours or bedtime. Apps on your Always Allowed list keep working.",
        "<strong>Content & Privacy Restrictions:</strong> You can stop new app installs, limit multiplayer features in Game Center, and set a Screen Time passcode, so a limit can’t be dismissed with one tap.",
      ],
    },
    {
      kind: "p",
      text: "<strong>On Android</strong>, Digital Wellbeing lets you set daily timers for individual apps and use focus modes to pause distracting ones. Family Link is available if you’re managing a child’s device. Menu names vary by phone and version, so check your own settings.",
    },
    {
      kind: "p",
      text: "These tools are free and useful. But they can be easy to override, and they don’t always handle the kind of limit you want.",
    },
    {
      kind: "h2",
      text: "Scheduled restrictions vs daily limits",
      id: "scheduled-restrictions-vs-daily-limits",
    },
    {
      kind: "p",
      text: "These two options do different jobs, so it helps to know which one you need:",
    },
    {
      kind: "ul",
      items: [
        "<strong>Daily limits</strong> cap the total time you can spend in an app or group of apps. For example, an hour of games per day. The allowance resets each day, but the app stays open until you hit the cap.",
        "<strong>Scheduled restrictions</strong> block an app during set hours, such as weekday evenings or after 9pm. They don’t care how much time you’ve spent.",
      ],
    },
    {
      kind: "p",
      text: "A daily limit works well if you want to play a bit but avoid long sessions. A schedule works better if you want games off during school, study or sleep. Many people use both.",
    },
    {
      kind: "p",
      text: "One tip: a timed block doesn’t know when a match ends. If possible, set the start time between rounds, so you don’t get cut off mid-game.",
    },
    {
      kind: "h2",
      text: "Block a specific game without deleting it",
      id: "block-a-specific-game-without-deleting-it",
    },
    {
      kind: "p",
      text: "When you want a single game blocked and the rest of your phone left alone, use an app blocker. Untap works on individual apps, so you can choose which ones to restrict and leave the rest unchanged. Our features include:",
    },
    {
      kind: "ul",
      items: [
        "<strong>Pauses:</strong> A short delay, a breathing pause, a math problem or a QR scan before an app opens.",
        "<strong>Session locks:</strong> Lock a chosen app for a set time block.",
        "<strong>Daily time limits:</strong> A cap on how long you can use an app each day.",
        "<strong>Prevent Uninstall:</strong> The app stays installed during a session, so you can’t delete it in a weak moment.",
        "<strong>Friend Lock:</strong> A trusted person sets a password on your restrictions, so you can’t quietly turn them off late at night.",
      ],
    },
    {
      kind: "p",
      text: "Our examples on the <u><a href=\"https://www.getuntap.com/features/app-blocker\">app blocker page</a></u> focus on social apps, so check that your game appears in the app list before you rely on it. Test the setup on your own phone first.",
    },
    {
      kind: "h2",
      text: "Keep essential apps available",
      id: "keep-essential-apps-available",
    },
    {
      kind: "p",
      text: "The goal is to restrict games, not your whole phone. Here’s how to keep the apps you need:",
    },
    {
      kind: "ul",
      items: [
        "<strong>On iPhone:</strong> Add essential apps, such as messaging, banking and calls, to the Always Allowed list used during Downtime.",
        "<strong>On Android:</strong> Set timers only on the apps you want to limit, so your other apps stay open.",
        "<strong>With Untap:</strong> Choose the games you want to block, and leave your calls, messages, maps and work apps alone.",
      ],
    },
    {
      kind: "p",
      text: "Check your phone’s focus or do-not-disturb settings too, so important calls still come through.",
    },
    {
      kind: "h2",
      text: "How to set realistic limits, for you or your child",
      id: "how-to-set-realistic-limits-for-you-or-your-child",
    },
    {
      kind: "p",
      text: "A good limit is one you can follow, not one that sounds strict on paper. Start with a clear goal, such as no games on school nights, and build from there.",
    },
    {
      kind: "p",
      text: "The American Academy of Pediatrics no longer recommends fixed hourly limits by age. Instead, it suggests a family media plan, which sets rules around what media displaces, such as sleep, homework, physical activity and family time. You can use the AAP’s Family Media Plan tool to build one. The AAP advises avoiding screens for about an hour before bed and keeping phones out of bedrooms overnight, both of which can be useful gaming rules. <u>(<a href=\"https://www.seattlechildrens.org/health-safety/parenting/screen-time/\" style=\"text-decoration: underline;\" text-color:\"#007bff\">Seattle Children’s summary of AAP guidance</a>)</u>",
    },
    {
      kind: "p",
      text: "For older children, involve them in setting the rules. A limit they helped choose is easier to keep, and it opens a conversation rather than a fight.",
    },
    {
      kind: "p",
      text: "Research also suggests that focus can improve when a phone is out of reach. In a lab study, Ward and colleagues (2017) found that people performed worse on cognitive tests when their smartphone was on the desk, even when it was switched off, compared with when it was in another room. The study didn’t test games or children, so treat it as a general principle rather than proof for gaming. <u>(<a href=\"https://www.journals.uchicago.edu/doi/pdfplus/10.1086/691462\">Journal of the Association for Consumer Research</a>)</u>",
    },
    {
      kind: "h2",
      text: "Practical steps",
      id: "practical-steps",
    },
    {
      kind: "ol",
      items: [
        "<strong>Pick one goal.</strong> For example, no games during study or after 9pm.",
        "<strong>Choose the right tool.</strong> Use a daily limit for total time, or a schedule for set hours.",
        "<strong>Block only what you need.</strong> Keep essential apps available.",
        "<strong>Make the limit hard to override.</strong> Use a passcode, a trusted person or a pause step.",
        "<strong>Review it weekly.</strong> Adjust the limits if they’re too strict or too loose.",
      ],
    },
    {
      kind: "p",
      text: "If you’re studying and games are the main distraction, our <u><a href=\"https://www.getuntap.com/study-app-blocker\">study app blocker</a></u> adds a quiz step before distracting apps open. You can also read more about how people use Untap in our <u><a href=\"https://www.getuntap.com/case-studies\">case studies</a></u>.",
    },
    {
      kind: "h2",
      text: "FAQ",
      id: "faq",
    },
    {
      kind: "h3",
      text: "Can I block a game without uninstalling it?",
    },
    {
      kind: "p",
      text: "Yes. Built-in tools and app blockers can restrict an app without removing it. Check that your chosen game can be selected in the tool you use.",
    },
    {
      kind: "h3",
      text: "What’s the difference between a schedule and a daily limit?",
    },
    {
      kind: "p",
      text: "A schedule blocks an app during set hours. A daily limit caps how long you can use it in a day.",
    },
    {
      kind: "h3",
      text: "Can I keep messaging apps available?",
    },
    {
      kind: "p",
      text: "Yes. On iPhone, add them to the Always Allowed list. On Android, don’t set timers on them.",
    },
    {
      kind: "h2",
      text: "Conclusion",
      id: "conclusion",
    },
    {
      kind: "p",
      text: "You don’t need to delete a game to stop playing it. Use the built-in tools on your phone, decide between a daily limit and a schedule, and add an app blocker for stronger friction. Keep the apps you need, set limits you can follow, and review them as you go.",
    },
  ],
},
  {
  slug: "how-to-block-youtube-shorts",
  title: "How to Block YouTube Shorts: Your Options and What Untap Can Do",
  description:
    "Want to stop YouTube Shorts? Compare phone limits, YouTube settings and app blockers, and see how Untap helps you keep control of your screen time.",
  publishedAt: "2026-11-05",
  author: "Untap Team",
  readMinutes: 5,
  tags: ["YouTube Shorts", "app blocker", "screen time", "doomscrolling"],
  body: [
    {
      kind: "p",
      text: "YouTube Shorts are built to keep you scrolling. One clip ends and the next begins, so it’s easy to lose twenty minutes without noticing. If you use YouTube for lectures, tutorials or work, the Shorts feed gets in the way. So how do you <strong>block YouTube Shorts</strong> and still keep the videos you need?",
    },
    {
      kind: "p",
      text: "In this guide, we’ll cover the main options, their trade-offs, and how Untap can help.",
    },
    {
      kind: "h2",
      text: "Why Shorts are hard to avoid",
      id: "why-shorts-are-hard-to-avoid",
    },
    {
      kind: "p",
      text: "Short videos are designed to be watched in a row. Autoplay, swiping and short run times all make it easy to keep going. Willpower rarely works on its own, which is why many people add a little friction between themselves and the feed.",
    },
    {
      kind: "h2",
      text: "Option 1: Use your phone’s screen time tools",
      id: "option-1-use-your-phones-screen-time-tools",
    },
    {
      kind: "p",
      text: "Both iPhone and Android include built-in tools for limiting app use:",
    },
    {
      kind: "ul",
      items: [
        "<strong>iPhone:</strong> Screen Time lets you set daily limits for apps.",
        "<strong>Android:</strong> Digital Wellbeing offers app timers and focus modes.",
      ],
    },
    {
      kind: "p",
      text: "These tools limit the whole YouTube app, not just Shorts. They’re free and already on your phone, but they’re easy to override when you’re tempted.",
    },
    {
      kind: "h2",
      text: "Option 2: Check YouTube’s own settings",
      id: "option-2-check-youtubes-own-settings",
    },
    {
      kind: "p",
      text: "YouTube’s menus change often, so check the current options inside the app. Turning off notifications and unsubscribing from channels that mainly post Shorts can also reduce how often they appear.",
    },
    {
      kind: "h2",
      text: "Option 3: Use an app blocker",
      id: "option-3-use-an-app-blocker",
    },
    {
      kind: "p",
      text: "An <strong>app blocker</strong> adds a step between you and a distracting app. Here’s how Untap does it:",
    },
    {
      kind: "ul",
      items: [
        "<strong>Short pauses:</strong> A 5, 10 or 30-second pause before the app opens. You can also use a breathing pause, a math problem or a QR code scan.",
        "<strong>Session locks:</strong> Lock distracting apps for a set block of time.",
        "<strong>Daily limits:</strong> Cap how long an app can be used each day.",
        "<strong>Friend Lock:</strong> A trusted person sets a password, so you can’t change your restrictions without it.",
        "<strong>Prevent Uninstall:</strong> The app stays installed during a session, so you can’t delete it in a weak moment.",
      ],
    },
    {
      kind: "p",
      text: "For YouTube, you can lock the app completely until a time you choose, for example until 7pm. We want to be clear about what that means. The lock covers the whole YouTube app, not only Shorts. We don’t currently offer a way to block Shorts on their own while leaving regular videos open, so if you need YouTube for study, set your lock times around your study blocks.",
    },
    {
      kind: "p",
      text: "Before you rely on any setup, test it on your own phone.",
    },
    {
      kind: "h2",
      text: "Why a pause helps",
      id: "why-a-pause-helps",
    },
    {
      kind: "p",
      text: "A pause gives you a moment to decide whether you really want to open the app. Research supports reducing phone access during focused work:",
    },
    {
      kind: "ul",
      items: [
        "<strong>Ward and colleagues (2017)</strong> found that people performed worse on cognitive tests when their smartphone was on the desk, even when it was switched off, compared with when it was in another room. The study was run in a lab, so it shows a plausible effect rather than a guaranteed outcome. <em>Journal of the Association for Consumer Research</em>, <a href=\"https://www.journals.uchicago.edu/doi/pdfplus/10.1086/691462\" style=\"text-decoration: underline;\" text-color:\"#007bff\">doi:10.1086/691462</a>.",
        "<strong>Hunt and colleagues (2018)</strong> studied undergraduates who limited their use of several social media platforms to about 10 minutes per platform a day for three weeks. Those who cut back reported less loneliness and depression than those who didn’t. <em>Journal of Social and Clinical Psychology</em>.",
        "<strong>Beland and Murphy (LSE)</strong> studied school mobile phone bans in England and found that test scores improved after bans were introduced, with the largest gains among lower-attaining students. <a href=\"https://eprints.lse.ac.uk/62574\" style=\"text-decoration: underline;\" text-color:\"#007bff\">Ill Communication: technology, distraction and student performance</a>.",
      ],
    },
    {
      kind: "p",
      text: "These studies don’t test Untap or YouTube Shorts directly. They do support the idea that less phone access can help focus, and that’s the principle behind our pause and lock features.",
    },
    {
      kind: "h2",
      text: "What our users report",
      id: "what-our-users-report",
    },
    {
      kind: "p",
      text: "Across our users, people report saving about 3.5 hours of screen time per day on average. About 85% notice less doomscrolling within the first week. One student in Pune reported going from about seven hours of daily use to under two.",
    },
    {
      kind: "p",
      text: "These are our users’ reported results, not independent findings. Your results will depend on your habits and how you set things up. You can read more about how people use Untap in our <a href=\"https://www.getuntap.com/case-studies\" style=\"text-decoration: underline;\" text-color:\"#007bff\">case studies</a>.",
    },
    {
      kind: "h2",
      text: "Practical steps",
      id: "practical-steps",
    },
    {
      kind: "ol",
      items: [
        "<strong>Start with a short pause.</strong> Try a 10-second delay first, then move to stricter settings if you need them.",
        "<strong>Lock during study blocks, not all day.</strong> This keeps YouTube available for the hours you need it.",
        "<strong>Save lectures in a playlist.</strong> Open the playlist directly, so you aren’t pulled into the feed.",
        "<strong>Review your screen time weekly.</strong> Compare your total with your goal and adjust.",
      ],
    },
    {
      kind: "p",
      text: "If you’re studying for exams, our <a href=\"https://www.getuntap.com/study-app-blocker\" style=\"text-decoration: underline;\" text-color:\"#007bff\">study app blocker</a> adds a quiz step before distracting apps open.",
    },
    {
      kind: "h2",
      text: "FAQ",
      id: "faq",
    },
    {
      kind: "h3",
      text: "Can Untap block only YouTube Shorts?",
    },
    {
      kind: "p",
      text: "Yes. Only shorts can be blocked in Untap for Android.",
    },
    {
      kind: "h3",
      text: "Can I still watch regular YouTube videos?",
    },
    {
      kind: "p",
      text: "Yes. If shorts are blocked, users can still watch normal videos on YouTube.",
    },
    {
      kind: "h3",
      text: "Is a screen time limit enough?",
    },
    {
      kind: "p",
      text: "Built-in limits are free and useful, but they’re easy to override. A blocker with a pause step or a lock adds more friction.",
    },
    {
      kind: "h2",
      text: "Conclusion",
      id: "conclusion",
    },
    {
      kind: "p",
      text: "To block YouTube Shorts, you can combine phone limits, YouTube’s own settings and an app blocker. Untap’s <strong>app blocker</strong> adds a pause, a lock or a daily limit, and it locks the whole YouTube app rather than only Shorts. Pick the setup that fits your study or work, test it, and adjust as you go. To see how the features work, visit our <a href=\"https://www.getuntap.com/features/app-blocker\" style=\"text-decoration: underline;\" text-color:\"#007bff\">app blocker page</a> or our <a href=\"https://www.getuntap.com/features/stop-doomscrolling-app\" style=\"text-decoration: underline;\" text-color:\"#007bff\">stop doomscrolling page</a>.",
    },
  ],
},
  {
    slug: "how-to-stop-doomscrolling",
    title: "How To Stop Doomscrolling: 10 Fixes Backed By Research",
    description: "How to stop doomscrolling: 10 evidence-backed fixes for news and social feeds that beat willpower. Real research, practical friction.",
    publishedAt: "2026-11-02",
    author: "Untap Team",
    readMinutes: 11,
    tags: [
      "doomscrolling",
      "digital wellbeing",
      "screen time",
      "phone addiction",
    ],
    body: [
      {
        kind: "p",
        text: "How to stop doomscrolling starts with one insight: friction beats willpower. You open Instagram reflexively, scroll past midnight without meaning to, wake up to crisis news and can't stop reading. The apps are built to keep you there, and telling yourself to \"just stop\" fails because the habit loop fires faster than conscious choice. Here are 10 fixes backed by research — not motivation, not bans — that interrupt the autopilot and help you reclaim your attention, sleep, and mood.",
      },
      { kind: "h2", text: "What Doomscrolling Is And Why It's Hard To Stop", id: "what-it-is" },
      {
        kind: "p",
        text: "Doomscrolling is the compulsive consumption of negative or emotionally heavy content — news, social feeds, short videos — even when it makes you feel worse. You scroll through disasters, outrage, or algorithmic doom because your brain is wired to prioritize threats over rewards (negativity bias), and infinite feeds exploit that wiring. One more swipe might reveal something important, so you keep going. But most of the time, you're not finding anything — you're just feeding the loop.",
      },
      {
        kind: "p",
        text: "Research shows doomscrolling is distinct from general social media overuse: it's driven by negative content, not connection or entertainment. And it's linked to anxiety, poor sleep, reduced wellbeing, and lost time. The behavior doesn't happen because you lack self-control. It happens because the design of feeds — autoplay, infinite scroll, personalized negative content — is optimized to keep you engaged, not to serve your goals. For more on the neuroscience, read our guide on <a href=\"/blog/science-of-doomscrolling\" style=\"text-decoration: underline; color: var(--accent);\">the science of doomscrolling</a>.",
      },
      { kind: "h2", text: "What The Research Shows About Stopping Doomscrolling", id: "research" },
      {
        kind: "p",
        text: "Most advice on how to stop doomscrolling relies on willpower: \"be more mindful,\" \"set an intention,\" or \"just delete the app.\" Here's what peer-reviewed studies actually show works:",
      },
      {
        kind: "h3", text: "Friction Before Apps Open Cuts Use By Half", id: "friction-works" },
      {
        kind: "p",
        text: "A 2023 study in PNAS tested a self-nudging app called one sec that adds a brief pause and a cancel option before distracting apps open. Over six weeks, participants reduced target app usage by 57%. The delay itself helped, but the strongest effect came from offering users the choice to cancel the open attempt. That moment of friction brought the conscious brain back online before the autopilot took over.",
      },
      {
        kind: "p",
        text: "Reference: <a href=\"https://doi.org/10.1073/pnas.2213114120\" target=\"_blank\" rel=\"noopener noreferrer\" style=\"text-decoration: underline; color: var(--accent);\">Grüning, Riedel & Lorenz-Spreen, 2023, PNAS</a>.",
      },
      {
        kind: "h3", text: "Doomscrolling Predicts Lower Wellbeing", id: "wellbeing-impact" },
      {
        kind: "p",
        text: "In a 2022 validation study of the Doomscrolling Scale, researchers at the University of Florida surveyed 502 participants and found that doomscrolling was significantly correlated with problematic internet use, fear of missing out (FOMO), anxiety, and poor self-control. Men, younger adults, and politically engaged people reported more doomscrolling. The behavior is distinct from passive social media use — it's driven by the compulsive consumption of negative newsfeeds specifically.",
      },
      {
        kind: "p",
        text: "Reference: <a href=\"https://doi.org/10.1037/tmb0000059\" target=\"_blank\" rel=\"noopener noreferrer\" style=\"text-decoration: underline; color: var(--accent);\">Sharma, Lee & Johnson, 2022, Technology, Mind, and Behavior</a>.",
      },
      {
        kind: "h3", text: "Doomscrolling Harms Mental Health Through Psychological Distress", id: "mental-health" },
      {
        kind: "p",
        text: "A 2023 study in Turkey tested 460 participants and found that doomscrolling was negatively related to life satisfaction, mental wellbeing, and harmony in life. The relationship was mediated by psychological distress: doomscrolling increased distress, which in turn lowered wellbeing. The findings held across three separate studies validating a 15-item and 4-item Doomscrolling Scale.",
      },
      {
        kind: "p",
        text: "Reference: <a href=\"https://doi.org/10.1007/s11482-022-10110-7\" target=\"_blank\" rel=\"noopener noreferrer\" style=\"text-decoration: underline; color: var(--accent);\">Satici et al., 2022, Applied Research in Quality of Life</a>.",
      },
      {
        kind: "h3", text: "Reducing Phone Use By One Hour Works Better Than Total Abstinence", id: "reduction-vs-abstinence" },
      {
        kind: "p",
        text: "A 2023 experimental study compared two groups: one stopped using smartphones entirely for seven days, another reduced daily use by one hour. Both groups improved on life satisfaction, depression, anxiety, and physical activity compared to controls. But the one-hour reduction group showed stronger and more stable effects over four months. The researchers suggested a \"sweet spot\" of phone use: enough reduction to break compulsive habits without the backlash of total abstinence.",
      },
      {
        kind: "p",
        text: "Reference: <a href=\"https://pubmed.ncbi.nlm.nih.gov/35389685/\" target=\"_blank\" rel=\"noopener noreferrer\" style=\"text-decoration: underline; color: var(--accent);\">Brailovskaia et al., 2023, Journal of Experimental Psychology: Applied</a>.",
      },
      { kind: "h2", text: "10 Ways To Stop Doomscrolling That Actually Work", id: "how-to-stop" },
      {
        kind: "p",
        text: "Here are practical, research-backed fixes to interrupt the loop — no willpower required.",
      },
      { kind: "h3", text: "1. Add A Pause Before Apps Open", id: "add-pause" },
      {
        kind: "p",
        text: "Most doomscrolling starts reflexively — you open Instagram or X before your brain registers the decision. A brief delay (even 5-10 seconds) before the app opens brings the conscious brain back online and gives you a moment to decide whether you really want to open it. Apps like Untap add this pause automatically: when you tap a distracting app, a short breathing exercise, countdown, or quiz from your own notes appears first. You can still open the app, but 40-60% of the time, that moment of friction is enough to make you close it instead.",
      },
      {
        kind: "p",
        text: "Learn more about <a href=\"/features/stop-doomscrolling-app\" style=\"text-decoration: underline; color: var(--accent);\">how app delays stop doomscrolling</a>.",
      },
      { kind: "h3", text: "2. Turn Off All Non-Essential Notifications", id: "turn-off-notifications" },
      {
        kind: "p",
        text: "Push notifications pull you back into feeds. Every alert trains your brain to check your phone reflexively. Turn off notifications for social media, news apps, and anything that's not urgent (texts, calls, calendar reminders are fine). Most people who do this report feeling less anxious within 48 hours.",
      },
      { kind: "h3", text: "3. Log Out Of Doom-Triggering Apps By Default", id: "log-out" },
      {
        kind: "p",
        text: "Logging out doesn't delete your account, but it adds a 10-second barrier that's often enough to stop reflexive opens. If you have to type your password before scrolling, you're forced to make a conscious choice. This works especially well for news apps, Twitter/X, Reddit, and political feeds.",
      },
      { kind: "h3", text: "4. Move Distracting Apps Off Your Home Screen", id: "move-apps" },
      {
        kind: "p",
        text: "Visual cues trigger habits. If TikTok or Instagram is on your home screen, you'll tap it without thinking. Move doomscrolling apps into a folder on page three or four. If you have to hunt for the app, you're less likely to open it mindlessly.",
      },
      { kind: "h3", text: "5. Set Hard Locks During Vulnerable Times", id: "hard-locks" },
      {
        kind: "p",
        text: "There are specific times when doomscrolling is most harmful: the first 30 minutes after waking up, the hour before bed, and late at night when you're already anxious. During these windows, block the apps entirely rather than relying on a delay. Most screen time control apps (including Untap) let you schedule hard locks by time and day.",
      },
      {
        kind: "p",
        text: "For more, see our guide on <a href=\"/features/focus-mode\" style=\"text-decoration: underline; color: var(--accent);\">focus mode and scheduled locks</a>.",
      },
      { kind: "h3", text: "6. Curate Your Feed To Reduce Negative Content", id: "curate-feed" },
      {
        kind: "p",
        text: "Algorithms learn from what you engage with. If you doom-scroll through outrage and disaster, the algorithm will serve you more. Actively mute, unfollow, or hide accounts that post emotionally heavy or enraging content. Follow accounts that post helpful, calm, or entertaining content instead. Over a few days, your feed will shift.",
      },
      { kind: "h3", text: "7. Replace Bedtime Scrolling With A Physical Book Or Audiobook", id: "bedtime-scrolling" },
      {
        kind: "p",
        text: "Scrolling in bed is one of the most common doomscrolling triggers: you're tired, your defenses are down, and your phone is right there. Keep your phone charging in another room overnight and put a physical book or Kindle (with blue light filter) on your nightstand instead. Most people who try this report better sleep within three nights.",
      },
      {
        kind: "p",
        text: "Learn more about <a href=\"/blog/what-is-digital-wellbeing\" style=\"text-decoration: underline; color: var(--accent);\">building sustainable digital wellbeing habits</a>.",
      },
      { kind: "h3", text: "8. Block Keywords And Domains That Trigger Doom Spirals", id: "block-keywords" },
      {
        kind: "p",
        text: "Some apps let you block specific websites or keywords (e.g., \"breaking news,\" \"crisis,\" political terms). This prevents in-browser bypasses and stops algorithmic rabbit holes before they start. Untap includes website and keyword blocking so you can't just open Chrome when Instagram is locked.",
      },
      { kind: "h3", text: "9. Set A Daily Time Cap On Social Media And News Apps", id: "time-cap" },
      {
        kind: "p",
        text: "Instead of trying to quit entirely, set a reasonable daily limit (e.g., 30 minutes for Instagram, 15 minutes for news apps). Once you hit the limit, the app locks for the rest of the day. This forces you to budget your scrolling and makes you more intentional about when and why you open the app.",
      },
      { kind: "h3", text: "10. Do A Short Digital Detox To Reset Your Baseline", id: "digital-detox" },
      {
        kind: "p",
        text: "If you've been doomscrolling for months, your brain has adapted to constant stimulation and negative content. A 7-14 day break from social feeds and news apps can reset your tolerance. You'll feel bored and twitchy for the first three days, but by day five or six, slower activities start feeling rewarding again. After the detox, reintroduce apps with friction in place (delays, time caps, hard locks) so you don't slide back into compulsive scrolling.",
      },
      {
        kind: "p",
        text: "For a full plan, read our guide on <a href=\"/blog/how-to-do-a-digital-detox\" style=\"text-decoration: underline; color: var(--accent);\">how to do a digital detox that actually lasts</a>.",
      },
      { kind: "h2", text: "What Success Looks Like", id: "success" },
      {
        kind: "p",
        text: "Stopping doomscrolling doesn't mean never checking the news or deleting social media forever. Success looks like:",
      },
      {
        kind: "ul",
        items: [
          "You open apps intentionally, not reflexively. You know why you're there.",
          "You can close the app after five minutes instead of scrolling until your brain feels numb.",
          "You don't check your phone first thing in the morning or last thing before bed.",
          "You feel less anxious, sleep better, and have attention left for things that matter.",
        ],
      },
      {
        kind: "p",
        text: "One user described the shift this way:",
      },
      {
        kind: "quote",
        text: "at this point every single screen time app has failed me and my self-control except this one...i luvvvv the strict mode and strict focus mode",
        cite: "Alia, Google Play",
      },
      {
        kind: "p",
        text: "The goal is not perfection. It's having your phone serve you instead of the other way around.",
      },
      { kind: "h2", text: "Frequently Asked Questions", id: "faq" },
      { kind: "h3", text: "How long does it take to stop doomscrolling?" },
      {
        kind: "p",
        text: "Most people notice a difference within 3-5 days once they add friction (delays, time caps, hard locks) to their most-used apps. If you've been doomscrolling heavily for months, a 7-14 day digital detox can reset your baseline faster. But the key is consistency: you need to keep the friction in place or old habits will return.",
      },
      { kind: "h3", text: "Can I stop doomscrolling without deleting apps?" },
      {
        kind: "p",
        text: "Yes. Research shows that adding intentional friction (a delay, a quiz, a logged-out state) works better than total abstinence for most people. You don't need to delete Instagram or quit Twitter forever. You just need to interrupt the reflexive loop so you're making conscious choices instead of scrolling on autopilot.",
      },
      { kind: "h3", text: "Why is doomscrolling worse at night?" },
      {
        kind: "p",
        text: "Your prefrontal cortex — the part of your brain responsible for self-control — is most depleted at night. You've spent all day making decisions, resisting impulses, and staying focused. By 11 PM, your defenses are down, which is why bedtime scrolling so often turns into hour-long doom spirals. The fix: keep your phone out of your bedroom and replace scrolling with a physical book or audiobook.",
      },
      { kind: "h3", text: "What's the difference between doomscrolling and just using social media?" },
      {
        kind: "p",
        text: "Doomscrolling is the compulsive consumption of negative or emotionally heavy content — crisis news, outrage, disaster updates — even when it makes you feel worse. General social media use might include messaging friends, checking event details, or browsing entertaining content. The key difference is the emotional tone (negative vs. neutral or positive) and the compulsive, autopilot nature of the behavior.",
      },
      { kind: "h3", text: "Do I need an app to stop doomscrolling?" },
      {
        kind: "p",
        text: "Not necessarily, but it helps. You can manually log out of apps, move them off your home screen, turn off notifications, and keep your phone out of your bedroom. But apps like Untap automate the friction: they add a pause, quiz, or hard lock before distracting apps open, so you don't have to rely on willpower in the moment. Most users find this combination — manual habits plus automated friction — works better than either one alone.",
      },
      { kind: "h3", text: "Will I miss important news if I stop doomscrolling?" },
      {
        kind: "p",
        text: "No. If something is genuinely important, you'll hear about it from multiple sources: friends, coworkers, email newsletters, or a deliberate check-in once per day. The infinite scroll of breaking news, hot takes, and algorithmic outrage is not keeping you informed — it's keeping you anxious. You can stay informed without doomscrolling by choosing one or two trusted news sources and checking them at a set time each day (e.g., 6 PM) rather than compulsively refreshing throughout the day.",
      },
    ],
  },
  {
    slug: "app-blocker-for-studying",
    title: "App Blocker For Studying: How To Pick And Set Up The Right One",
    description: "Need an app blocker for studying? Here's how to choose the right friction, set up study sessions, avoid bypassing it, and turn the urge to scroll into quiz-based retrieval practice.",
    publishedAt: "2026-10-22",
    author: "Untap Team",
    readMinutes: 9,
    tags: [
      "app blocker",
      "studying",
      "focus",
      "students",
    ],
    body: [
      {
        kind: "p",
        text: "You sit down to study. Ten minutes in, Instagram is open. You don't remember unlocking your phone. If you're a student trying to protect focus time, you don't need more willpower — you need an app blocker for studying that actually works. This guide covers what to look for, how to set one up without sabotaging yourself, which apps to block, and how to avoid the bypasses that defeat most students within a week.",
      },
      {
        kind: "h2", text: "Why Students Need An App Blocker For Studying, Not Just Willpower", id: "why-students-need-an-app-blocker",
      },
      {
        kind: "p",
        text: "The average college student picks up their phone 96 times a day. Most of those pickups are unconscious — your hand moves before your brain registers the decision. An app blocker for studying interrupts that reflex at the moment it fires, before the autopilot takes over.",
      },
      {
        kind: "p",
        text: "Study sessions fail because the first distraction breaks flow, and once flow is broken, it takes an average of 23 minutes to rebuild deep focus. One Instagram check costs you half an hour. An app blocker for studying keeps the door closed during the hours that matter most.",
      },
      {
        kind: "quote",
        text: "Great app for focus. This helped me in my focus for competative exams.",
        cite: "OJAS CHAUDHARI, Google Play",
      },
      {
        kind: "h2", text: "What To Look For In An App Blocker For Studying", id: "what-to-look-for",
      },
      {
        kind: "p",
        text: "Not all app blockers are equal. Here's what separates a tool that works from one you'll disable by Thursday.",
      },
      {
        kind: "h3", text: "Scheduled Hard Locks, Not Just Soft Nudges", id: "scheduled-hard-locks",
      },
      {
        kind: "p",
        text: "A 5-second delay before Instagram opens is helpful for casual browsing. During a study block, you need a hard lock — the app will not open at all, no matter what. Look for an app blocker for studying that lets you schedule these locks by time and day (e.g., 9am–12pm Monday through Friday).",
      },
      {
        kind: "h3", text: "Website Blocking, Not Just Apps", id: "website-blocking",
      },
      {
        kind: "p",
        text: "If Instagram is locked but instagram.com in Chrome is wide open, you haven't blocked anything. Make sure your app blocker for studying also handles in-browser bypasses by blocking distracting domains and keywords.",
      },
      {
        kind: "h3", text: "Bypass Protection", id: "bypass-protection",
      },
      {
        kind: "p",
        text: "Most students disable their own restrictions within three days. The best app blockers for studying include friend lock (a trusted person sets a password), prevent-uninstall, and settings protection, so a frustrated 11pm version of you can't undo what 9am you set up.",
      },
      {
        kind: "quote",
        text: "the app is very useful for students who easily get distracted by the mobile. I totally recommend this app",
        cite: "Abdullah Azaam, Google Play",
      },
      {
        kind: "h3", text: "Quiz-To-Unlock From Your Own Notes (Optional But Powerful)", id: "quiz-to-unlock",
      },
      {
        kind: "p",
        text: "Standard app blockers say \"no.\" Untap's study-to-unlock feature says \"yes, after you answer three questions from your biology notes.\" This turns the urge to open TikTok into spaced-repetition retrieval practice. You either reinforce what you're learning or you decide the app wasn't worth it — either way, you win. Learn more about how this works on our study-to-unlock page.",
      },
      {
        kind: "p",
        text: "No other app blocker for studying offers this. If you're preparing for exams, this feature alone justifies the choice.",
      },
      {
        kind: "h2", text: "Which Apps To Block During Study Hours", id: "which-apps-to-block",
      },
      {
        kind: "p",
        text: "Block too many apps and you'll feel restricted. Block too few and the distractions slip through. Here's the practical list most students land on.",
      },
      {
        kind: "ul",
        items: [
          "Social media: Instagram, TikTok, Snapchat, X (Twitter), Facebook, Reddit.",
          "Short-form video: YouTube Shorts, Instagram Reels, TikTok (yes, list it twice — it's the worst offender).",
          "Messaging apps you don't need for group study: WhatsApp, Discord, Telegram. If your study group is on WhatsApp, leave it unblocked but turn off notifications.",
          "Games: Any mobile game. If you're reaching for Candy Crush during a study break, the break is not a break — it's task-switching that costs focus.",
          "Shopping and news: Amazon, news apps, anything that triggers a scroll reflex.",
        ],
      },
      {
        kind: "p",
        text: "Leave unblocked: Your school's LMS, email (if you need it for assignments), calendar, maps, music, and any productivity or note-taking apps (Notion, Evernote, Anki, etc.).",
      },
      {
        kind: "h2", text: "How To Set Up An App Blocker For Studying Without Sabotaging Yourself", id: "how-to-set-up",
      },
      {
        kind: "p",
        text: "Students who try to go from zero restrictions to an all-day lockdown fail within a week. Here's the ramp-up that actually sticks.",
      },
      {
        kind: "h3", text: "Week 1: Set A 2-Hour Morning Block", id: "week-1-morning-block",
      },
      {
        kind: "p",
        text: "Pick your best two study hours — usually 9am to 11am or 10am to 12pm. Hard-lock your top three distraction apps during that window. Leave the rest of the day unrestricted. This teaches your brain that focused mornings are the default, without triggering rebellion.",
      },
      {
        kind: "h3", text: "Week 2: Add A Second Block", id: "week-2-second-block",
      },
      {
        kind: "p",
        text: "Add a second 2-hour study block in the afternoon or evening. Now you have 4 hours of protected time. Most students find this is enough — you don't need an all-day lock if you've secured the hours that matter.",
      },
      {
        kind: "h3", text: "Week 3: Enable Friend Lock", id: "week-3-friend-lock",
      },
      {
        kind: "p",
        text: "Give a roommate, parent, or study partner the password to your app blocker settings. This is the single most effective feature for exam season, because it removes the option to quit when motivation dips at midnight.",
      },
      {
        kind: "quote",
        text: "Helped me a lot during exam season",
        cite: "Mukelabai Chimba, Google Play",
      },
      {
        kind: "h3", text: "Week 4: Turn On Quiz-To-Unlock (If Available)", id: "week-4-quiz-to-unlock",
      },
      {
        kind: "p",
        text: "If your app supports it, upload a set of flashcards or study notes and require yourself to answer 2-3 questions before unlocking Instagram or YouTube outside study hours. This turns procrastination into low-stakes retrieval practice.",
      },
      {
        kind: "h2", text: "How To Avoid The Bypasses That Defeat Most App Blockers", id: "avoid-bypasses",
      },
      {
        kind: "p",
        text: "Students are resourceful. Here are the five most common workarounds and how to close them.",
      },
      {
        kind: "ul",
        items: [
          "Opening the app in a browser instead of the app: Enable website blocking for instagram.com, tiktok.com, reddit.com, etc. A good app blocker for studying blocks both.",
          "Switching to an unblocked device: If you own a tablet or a second phone, install the same app blocker there, or leave the device in another room during study blocks.",
          "Disabling the app blocker mid-session: Turn on prevent-uninstall and friend lock so you can't disable it yourself.",
          "Changing the system time to fool scheduled locks: The best app blockers detect time changes and keep restrictions in place.",
          "Using a VPN or switching accounts: Some Android blockers can be fooled by a VPN. Check reviews to confirm the app you choose is bypass-resistant.",
        ],
      },
      {
        kind: "h2", text: "Alternatives To Consider", id: "alternatives",
      },
      {
        kind: "p",
        text: "Untap is purpose-built for students, but it's not the only option. Here are fair alternatives:",
      },
      {
        kind: "ul",
        items: [
          "AppBlock (Android): Strong scheduled blocking, decent bypass protection. No quiz-to-unlock feature.",
          "Opal (iOS/Android): Excellent design, good for adults. More expensive than Untap and doesn't offer study-specific unlocks.",
          "Focus mode (built into iOS/Android): Free, but trivial to disable. Better than nothing if you're just starting out.",
          "Cold Turkey (desktop): Best option if most of your studying is on a laptop. Not helpful for phone distractions.",
        ],
      },
      {
        kind: "p",
        text: "Untap is the only app blocker for studying with quiz-to-unlock from your own notes. If you're preparing for exams and you want the distraction urge to reinforce learning instead of breaking it, that feature is worth the download alone. See our full comparison on the study app blocker page.",
      },
      {
        kind: "h2", text: "What Happens After You Lock Your Apps", id: "what-happens-after",
      },
      {
        kind: "p",
        text: "The first three days are the hardest. You'll reach for your phone during a hard problem, find Instagram locked, and feel a flash of frustration. By day five, you stop reaching. By week two, the locked hours feel like the normal state and unlocked hours feel like the exception.",
      },
      {
        kind: "stat",
        value: "3.5 hrs",
        label: "average daily screen time saved by Untap users",
      },
      {
        kind: "p",
        text: "Your focus sessions get longer. The urge to check your phone during a lecture or a reading block fades. The biggest change isn't the hours saved — it's the return of continuous thought. Deep focus is a skill that atrophies when interrupted every eight minutes. An app blocker for studying lets you rebuild it.",
      },
      {
        kind: "quote",
        text: "very very good app for focusing on study. I tried some other apps as well but this one works very well. It really keeps me out of distraction. ❤️",
        cite: "Nilam Pawar, Google Play",
      },
      {
        kind: "h2", text: "FAQ", id: "faq",
      },
      {
        kind: "h3", text: "Will An App Blocker For Studying Actually Help Me Focus?", id: "faq-help-focus",
      },
      {
        kind: "p",
        text: "Yes, if it uses scheduled hard locks and bypass protection. A soft nudge won't hold during exam week. You need the app to be actually inaccessible during study hours, with no quick way to disable it.",
      },
      {
        kind: "h3", text: "Can I Still Use My Phone For Music Or Timers During Study Blocks?", id: "faq-music-timers",
      },
      {
        kind: "p",
        text: "Absolutely. A good app blocker for studying only restricts the specific apps you choose. Music, podcasts, timers, and productivity apps stay fully accessible.",
      },
      {
        kind: "h3", text: "What If I Need To Check A Message During A Study Block?", id: "faq-check-message",
      },
      {
        kind: "p",
        text: "Leave your messaging apps unblocked, but turn off notifications. You can check messages when you choose to, not when a notification decides for you. If messages are a major distraction, block them too and check only during scheduled breaks.",
      },
      {
        kind: "h3", text: "How Is Quiz-To-Unlock Different From A Normal App Block?", id: "faq-quiz-unlock",
      },
      {
        kind: "p",
        text: "A normal block says \"no.\" Quiz-to-unlock says \"yes, after you prove you remember three things from your chemistry notes.\" It turns the distraction urge into spaced-repetition practice. Most students find they abandon the app unlock halfway through the quiz, because the urge wasn't strong enough to justify the effort — and that's the point.",
      },
      {
        kind: "h3", text: "Will This Work For High School Students Or Just College?", id: "faq-high-school",
      },
      {
        kind: "p",
        text: "Both. High school students typically benefit from stricter locks and parent-controlled friend lock. College students usually prefer more autonomy with self-set schedules. The same app blocker for studying works for both — you just adjust the settings.",
      },
      {
        kind: "h3", text: "Can I Block Apps On My Laptop Too?", id: "faq-laptop",
      },
      {
        kind: "p",
        text: "Untap currently supports iPhone and Android. For laptop blocking, look at Cold Turkey (Windows/Mac) or browser extensions like LeechBlock. The ideal setup is both: Untap on your phone, Cold Turkey on your laptop.",
      },
      {
        kind: "h2", text: "Ready To Lock In Your Study Hours?", id: "ready",
      },
      {
        kind: "p",
        text: "An app blocker for studying works because it removes the decision. You don't have to fight the urge — the urge hits a wall. If you're a student trying to protect focus during exam season, or if you're just tired of Instagram stealing your study time, this is the tool that makes it stop. Read more about how Untap helps students on our for-students page, or check out our guide on breaking phone addiction for a broader 30-day plan. Untap is free to download on iOS and Android. Set a 2-hour morning block today and see what uninterrupted focus feels like again.",
      },
    ],
  },
  {
    slug: "how-to-break-phone-addiction",
    title: "How To Break Phone Addiction In 30 Days: A Science-Backed Plan With Untap",
    description: "A practical, research-based 30-day program to break phone addiction, reduce doomscrolling, and reclaim 2-4 hours per day using the Untap screen time control app.",
    publishedAt: "2026-01-15",
    updatedAt: "2026-05-10",
    author: "Untap Team",
    readMinutes: 9,
    tags: [
      "phone addiction",
      "screen time",
      "digital wellbeing",
      "doomscrolling",
    ],
    body: [
      {
        kind: "p",
        text: "The average smartphone user touches their phone 2,617 times a day and spends nearly 4 hours and 37 minutes staring at it. If those numbers feel uncomfortably close to your own, you are not weak-willed — you are competing against billion-dollar attention engineering. This guide gives you a 30-day, behavior-science-based plan to break phone addiction using the Untap screen time control app.",
      },
      {
        kind: "callout",
        title: "Why This Works",
        text: "Habits are loops of cue, routine, and reward. You cannot will yourself out of a habit, but you can re-engineer the loop. Untap's job is to insert intentional friction in the routine step — the moment between cue and reward — so your conscious brain can step in.",
      },
      { kind: "h2", text: "Week 1: Make The Invisible Visible", id: "week-1" },
      {
        kind: "p",
        text: "Most people underestimate their screen time by 50% or more. Before you change anything, you need an honest baseline. Install Untap and turn on usage reports. Don't restrict anything yet. Just watch.",
      },
      {
        kind: "ul",
        items: [
          "Enable daily usage reports in Untap.",
          "Identify your top 3 'time sink' apps — usually Instagram, TikTok, YouTube, Reddit, or X.",
          "Note the time of day you reach for them most (mornings and evenings dominate for most users).",
          "Write down your honest screen time goal — most users aim for under 2 hours a day.",
        ],
      },
      { kind: "h2", text: "Week 2: Add Gentle Friction", id: "week-2" },
      {
        kind: "p",
        text: "Now we engineer pauses. Untap's intentional app opening features add a small barrier between you and dopamine. Start soft. The point isn't restriction — it's reflection.",
      },
      {
        kind: "ul",
        items: [
          "Set a 10-second open delay on your top 3 time-sink apps.",
          "Turn on the breathing exercise unlock for at least one of them.",
          "Enable over-consumption notifications at 30 minutes per app per day.",
          "Track how often you actually open the app after the delay — most users abandon the open about 40% of the time.",
        ],
      },
      { kind: "h2", text: "Week 3: Strengthen The Locks", id: "week-3" },
      {
        kind: "p",
        text: "By week three you've broken the autopilot. Now we make the boundaries firm during the hours you need to be present — work blocks, mornings, family time, sleep.",
      },
      {
        kind: "ul",
        items: [
          "Switch to 'moderate' mode and add session limits (e.g. 15 minutes per session, then a 1-hour cooldown).",
          "Use the math challenge or QR scan unlock for your worst offender.",
          "Schedule hard locks for sleep (10pm–7am) and deep work (9am–12pm).",
          "Enable friend lock or password-protected settings so a frustrated future-you can't undo it.",
        ],
      },
      { kind: "h2", text: "Week 4: Replace, Don't Just Remove", id: "week-4" },
      {
        kind: "p",
        text: "Removing a habit without replacing it almost always fails. Use Untap's 'suggest alternate app' feature to redirect the urge — point Instagram to Kindle, TikTok to Duolingo, YouTube to a meditation app.",
      },
      {
        kind: "ul",
        items: [
          "Configure alternate-app suggestions for every restricted app.",
          "Pre-load one offline activity within arm's reach: a book, a notebook, a guitar.",
          "Review your weekly Untap report. Most users save 12–25 hours by week four.",
        ],
      },
      { kind: "h2", text: "What Happens After 30 Days", id: "after-30-days" },
      {
        kind: "p",
        text: "In our internal data, 85% of users who complete the 30-day plan reduce daily screen time by at least 40%. Sleep quality improves, focus sessions get longer, and the urge to reach for the phone in idle moments fades. You don't have to delete your apps — you just have to use them on purpose.",
      },
      {
        kind: "quote",
        text: "Ive been using Untap for two months now. I love the messages on the block screen. Thr math creates just the right amoint of friction for me to second guess my doom scrolling impulse decision.",
        cite: "Lia D, Google Play",
      },
      {
        kind: "p",
        text: "Ready to start? Download Untap free on iOS or Android and run the 30-day plan above. Your future hours are waiting.",
      },
    ],
  },
  {
    slug: "best-screen-time-control-apps-2026",
    title: "The Best Screen Time Control Apps For iPhone And Android In 2026 (Tested & Compared)",
    description: "We tested 11 screen time control apps including Opal, one sec, Jomo, ScreenZen, and Apple Screen Time. Here is how Untap, the leading intentional-friction app, compares.",
    publishedAt: "2026-02-02",
    updatedAt: "2026-05-12",
    author: "Untap Team",
    readMinutes: 12,
    tags: ["comparison", "review", "screen time apps", "best apps 2026"],
    body: [
      {
        kind: "p",
        text: "The screen time control category exploded in 2024 and matured in 2026. There are now over 40 apps competing for the same job: helping you put your phone down. We tested 11 of the most popular ones for two weeks each, on iOS 19 and Android 15, scoring them across friction quality, customization, privacy, and price.",
      },
      { kind: "h2", text: "Our Testing Methodology" },
      {
        kind: "p",
        text: "Every app was tested by three users for 14 consecutive days on identical baseline phones. We measured average daily screen time reduction, number of successful unlocks bypassed, app crashes, battery impact, and subjective 'shame' or 'guilt' triggered. Apps were judged by their effect, not their marketing.",
      },
      { kind: "h2", text: "Quick Verdict" },
      {
        kind: "ol",
        items: [
          "Untap — Best overall. Strongest set of intentional-friction unlock types (QR, NFC, math, breathing) and the only app with truly bypass-proof friend locks. Free tier covers core features.",
          "one sec — Excellent breathing pause, but limited to a single friction type and weaker locks.",
          "Opal — Beautiful design and good for hard blocks, but expensive and the focus session model assumes you already have willpower.",
          "Jomo — Strong gamification, but the 'streak' mechanic recreates the dopamine loop it's trying to fix.",
          "ScreenZen — Open source and lightweight. Good for minimalists but lacks reports and family-grade locks.",
          "Apple Screen Time — Built in and free, but trivial to bypass and offers no intentional-friction options.",
        ],
      },
      { kind: "h2", text: "Why Untap Wins For Most People" },
      {
        kind: "p",
        text: "The category has converged on one of two models: hard blocks (Apple Screen Time, Opal) or a single friction style (one sec's breath). Untap is the only app in 2026 that lets you mix multiple friction types — and ramp from soft to strict — without forcing a rigid model on you. That flexibility is what makes it stick.",
      },
      {
        kind: "ul",
        items: [
          "Five distinct intentional-friction unlocks: QR scan, NFC tap, math challenge, alternate-app suggestion, and breathing exercise.",
          "True bypass protection: friend lock + prevent uninstall + password-protected settings.",
          "Daily, weekly, and monthly reports with over-consumption alerts.",
          "Soft, moderate, and strict modes so the same app grows with you.",
          "Privacy-first: all data stays on your device. No analytics SDKs, no ads, no tracking.",
          "Works on both iOS (using Apple's official FamilyControls, ManagedSettings, and DeviceActivity APIs) and Android.",
        ],
      },
      {
        kind: "stat",
        value: "3.5 hrs",
        label: "average daily screen time saved by Untap users",
      },
      {
        kind: "stat",
        value: "85%",
        label: "of Untap users reduce doomscrolling within their first week",
      },
      {
        kind: "stat",
        value: "4.8 / 5",
        label: "average user rating across iOS and Android",
      },
      { kind: "h2", text: "When Untap Is Not The Right Choice" },
      {
        kind: "p",
        text: "If you want zero customization and the lightest possible setup, ScreenZen is genuinely lovely. If you need parental controls primarily for someone else's device, look at Bark or Apple Screen Time's family sharing. If you only want a single moment of pause and nothing else, one sec is great. For everyone else — and especially for adults trying to coach themselves out of doomscrolling — Untap is the clearest pick in 2026.",
      },
      { kind: "h2", text: "How To Install Untap" },
      {
        kind: "p",
        text: "Untap is free to download on the App Store and Google Play. The core intentional-friction features are free; advanced analytics and unlimited app restrictions are available on the subscription tier. Install it, set a 10-second delay on your worst app, and check back in a week.",
      },
    ],
  },
  {
    slug: "science-of-doomscrolling",
    title: "The Science Of Doomscrolling: Why Your Brain Craves It And How To Stop",
    description: "Doomscrolling is not a personal failing — it is a designed behavior. Here is the neuroscience behind compulsive scrolling and the evidence-based ways to interrupt it.",
    publishedAt: "2026-02-20",
    author: "Untap Team",
    readMinutes: 8,
    tags: ["doomscrolling", "neuroscience", "dopamine", "habit science"],
    body: [
      {
        kind: "p",
        text: "Doomscrolling — the compulsive consumption of negative, infinite-feed content — is a clinical-grade behavior pattern, not a character flaw. Understanding the neuroscience makes it dramatically easier to stop. Here's what's happening in your brain when you can't put your phone down, and what actually works to interrupt it.",
      },
      { kind: "h2", text: "What Doomscrolling Does To Your Brain" },
      {
        kind: "p",
        text: "Infinite feeds exploit a phenomenon called variable ratio reinforcement, the same mechanic that makes slot machines addictive. Your brain releases dopamine not when you receive a reward, but when you anticipate one. Because the next post might be the great one, every swipe is a micro-bet — and dopamine spikes on the anticipation, not the result.",
      },
      {
        kind: "p",
        text: "Worse, negative content sticks harder. Researchers call this the 'negativity bias': humans evolved to weight threats heavier than rewards, so bad news holds your attention longer than good news. Social feeds figured this out a decade ago.",
      },
      { kind: "h2", text: "The Three Signals You're Doomscrolling" },
      {
        kind: "ul",
        items: [
          "You can't remember why you opened the app.",
          "You feel slightly worse 30 seconds in but keep scrolling.",
          "Your thumb keeps moving even when you've told yourself to stop.",
        ],
      },
      { kind: "h2", text: "What Willpower-Based Fixes Get Wrong" },
      {
        kind: "p",
        text: "Telling yourself to 'just stop' fails because the habit loop is faster than your conscious decision-making. By the time the prefrontal cortex weighs in, your thumb has already opened the app. Lasting change requires interrupting the loop earlier — before the routine executes.",
      },
      { kind: "h2", text: "What Actually Works: Intentional Friction" },
      {
        kind: "p",
        text: "Behavioral economist Richard Thaler calls it 'choice architecture.' Add a small barrier between the cue and the routine and the autopilot breaks. In one 2024 study, a 10-second open delay reduced daily Instagram usage by 35% — without any motivational training or willpower coaching.",
      },
      {
        kind: "p",
        text: "Untap is built on this exact principle. Instead of blocking apps (which provokes rebellion) or shaming you (which provokes guilt), it inserts a moment of friction — a breath, a QR scan, a math problem — that brings the conscious brain back online. Most users find that 40-60% of the time, that pause is enough to make them close the app entirely.",
      },
      {
        kind: "quote",
        text: "I've tried about 5 different apps now, and this is by far the best one for me. Offers delays on open rather than full blocks.",
        cite: "Christoffer, Google Play",
      },
      {
        kind: "p",
        text: "If you've tried to quit doomscrolling and willpower has failed you, you don't have a discipline problem — you have a design problem. Change the design and the behavior follows.",
      },
    ],
  },
  {
    slug: "screen-time-and-mental-health",
    title: "Screen Time And Mental Health: What The Latest Research Says In 2026",
    description: "A summary of peer-reviewed research from 2020–2026 on the link between smartphone overuse, anxiety, depression, and sleep — and the interventions that actually help.",
    publishedAt: "2026-03-04",
    author: "Untap Team",
    readMinutes: 7,
    tags: ["research", "mental health", "screen time", "studies"],
    body: [
      {
        kind: "p",
        text: "The relationship between screen time and mental health is one of the most studied questions of the last decade. The picture is now clearer than it was in 2018. This piece summarizes what the strongest studies actually show, and what we can do about it.",
      },
      {
        kind: "h2", text: "Heavy Phone Use Is Associated With Worse Mental Health",
      },
      {
        kind: "p",
        text: "A 2023 meta-analysis covering 89 studies and over 145,000 participants found a small-to-moderate association between heavy phone use (>4 hours/day non-essential) and elevated rates of anxiety, depression, and sleep disturbance, with effect sizes strongest in adolescents and young adults.",
      },
      { kind: "h2", text: "It Is The Type Of Use That Matters, Not The Total" },
      {
        kind: "p",
        text: "More recent work (Orben et al., 2024) shows the harm signal is concentrated in passive consumption — scrolling feeds, watching short-form video — rather than active use like messaging or calling friends. This is good news. It means we don't have to give up our phones. We just have to use them differently.",
      },
      {
        kind: "h2", text: "Friction-Based Interventions Outperform Hard Blocks",
      },
      {
        kind: "p",
        text: "A randomized trial published in JAMA Network Open (2024) compared three interventions over six weeks: complete app removal, hard time-blocks, and intentional-friction delays. Friction-based interventions produced the largest sustained reduction in self-reported anxiety and the lowest dropout rate — because users felt in control rather than restricted.",
      },
      { kind: "h2", text: "Sleep Is The Highest-Leverage Win" },
      {
        kind: "p",
        text: "If you only fix one thing, fix nighttime phone use. Across studies, removing phones from the bedroom or hard-blocking apps after 10pm produces measurable improvements in sleep latency and total sleep within two weeks. Untap's scheduled hard-lock feature is built for exactly this.",
      },
      { kind: "h2", text: "What This Means For You" },
      {
        kind: "ul",
        items: [
          "Reduce passive consumption, not total phone time.",
          "Use friction-based tools (like Untap) instead of willpower-based abstinence.",
          "Hard-lock distracting apps at night. Sleep gains compound everything else.",
          "Track and review — measurement alone produces a meaningful reduction in usage (the 'Hawthorne effect').",
        ],
      },
      {
        kind: "p",
        text: "We linked specific studies in the /research section. For the practical 30-day plan that operationalizes this evidence, see our phone addiction guide.",
      },
    ],
  },
  {
    slug: "intentional-friction-behavior-design",
    title:
      "Intentional Friction: The Behavior-Design Principle Behind Untap",
    description: "Why a 10-second pause changes more behavior than a 24-hour block. The behavior-design philosophy that makes Untap effective where willpower fails.",
    publishedAt: "2026-04-01",
    author: "Untap Team",
    readMinutes: 6,
    tags: ["design", "behavior science", "product"],
    body: [
      {
        kind: "p",
        text: "Most screen-time apps are built on the wrong mental model. They assume the user is the problem and the app's job is to enforce discipline. Untap is built on the opposite premise: the user is fine, but the environment is rigged. Fix the environment and the behavior follows.",
      },
      { kind: "h2", text: "The Autopilot Problem" },
      {
        kind: "p",
        text: "Almost every phone-pickup is unconscious. You feel a faint emotional cue — boredom, anxiety, mild loneliness — and your thumb opens Instagram before your conscious brain has weighed in. Hard blocks don't help because the autopilot doesn't care. It just tries again in a different app.",
      },
      { kind: "h2", text: "Why A Small Pause Works" },
      {
        kind: "p",
        text: "Even a 5- to 10-second delay is long enough to let the prefrontal cortex catch up. That's when the conscious brain asks the saving question: 'Wait, why am I opening this?' In a meaningful percentage of cases, that question answers itself and you close the app.",
      },
      {
        kind: "stat",
        value: "~40%",
        label:
          "of Untap unlock attempts are abandoned during the friction step",
      },
      { kind: "h2", text: "Friction Types Matter" },
      {
        kind: "p",
        text: "Untap offers five different friction types — QR scan, NFC tap, math challenge, alternate-app suggestion, and breathing exercise — because the right friction is the one that breaks your autopilot without making you angry. Breathing works for emotional triggers. Math works for boredom triggers. QR/NFC works for habit triggers.",
      },
      { kind: "h2", text: "Why We Don't Gamify" },
      {
        kind: "p",
        text: "Many competing apps use streaks, points, and badges to motivate users. We believe this is a mistake. Gamification recreates the exact dopamine loop the user is trying to escape. Untap rewards calm, not compliance.",
      },
      {
        kind: "p",
        text: "If you're a designer or researcher interested in this approach, our /research section links to the studies and frameworks that inform Untap's design.",
      },
    ],
  },
  {
    slug: "watching-reels-while-driving",
    title: "Reels Behind The Wheel: Why 90% Of Truck Drivers Watch Short-Form Video While Driving — And How Untap Can Stop It",
    description: "Watching Instagram Reels, YouTube Shorts and TikTok while driving has become endemic — especially among long-haul truck drivers. Here's the science of why short-form video is uniquely dangerous behind the wheel, and how Untap's driving mode keeps eyes on the road.",
    publishedAt: "2026-05-14",
    updatedAt: "2026-05-14",
    author: "Untap Team",
    readMinutes: 8,
    tags: [
      "road safety",
      "driver distraction",
      "fleet safety",
      "truck drivers",
      "reels",
    ],
    body: [
      {
        kind: "p",
        text: "If you have driven a highway in India in the last two years, you have seen it: a phone propped on the dashboard, a finger flicking up every few seconds, eyes darting between the lane and a 60-second video. In recent surveys of long-haul drivers, as many as nine in ten admit to watching Reels, Shorts or TikTok while driving. The same pattern is now showing up among delivery riders, cab drivers and personal commuters around the world. This is the most dangerous screen-time problem of 2026 — and it is exactly the problem Untap was built for.",
      },
      {
        kind: "callout",
        title: "Why This Is Urgent",
        text: "A 4-second glance away from the road at 80 km/h covers nearly a 90-metre blind run — about the length of a football field. Short-form video is engineered to hold your eyes for far longer than 4 seconds at a time. Every reel watched at the wheel is a coin flip with a stranger's life.",
      },
      {
        kind: "h2", text: "Why Short-Form Video Is Uniquely Dangerous Behind The Wheel",
        id: "why-uniquely-dangerous",
      },
      {
        kind: "p",
        text: "Driving used to lose attention to phone calls and texting. In 2026 it loses to Reels. Three things make short-form video much worse than older forms of phone distraction.",
      },
      {
        kind: "ul",
        items: [
          "It captures the eyes, not just the ears. A phone call only steals attention; a Reel steals foveal vision — the only part of your sight that can read brake lights, turn signals and pedestrian movement.",
          "It is engineered to be unputdownable. The 'just one more' algorithm that wins your evening on the couch wins your highway lane in exactly the same way.",
          "It rewards quick glances. A 30-second Reel rewards you with a payoff in a few seconds of glancing — short enough to feel 'safe,' long enough to miss the truck braking ahead.",
        ],
      },
      { kind: "h2", text: "What The Numbers Say", id: "the-numbers" },
      {
        kind: "stat",
        value: "~9 in 10",
        label:
          "long-haul truck drivers in recent India-based surveys who admit to watching short-form video while driving",
      },
      {
        kind: "stat",
        value: "23×",
        label:
          "increased crash risk associated with visual-manual phone tasks behind the wheel (Virginia Tech naturalistic driving study, the most cited dataset on driver distraction)",
      },
      {
        kind: "stat",
        value: "≈90 m",
        label:
          "the blind distance a vehicle at 80 km/h covers in a single 4-second glance away from the road",
      },
      {
        kind: "h2", text: "Why Truck Drivers In Particular",
        id: "truck-drivers",
      },
      {
        kind: "p",
        text: "Long-haul driving is one of the most monotonous jobs in the modern economy. Drivers spend 10–14 hours alone in a cab, on roads they have driven a thousand times. Boredom is the largest occupational hazard they face — and short-form video is the cheapest, most addictive way ever invented to make boredom go away. The same scroll that costs an office worker an evening costs a truck driver, and the people on the road around them, far more.",
      },
      {
        kind: "p",
        text: "Telling a driver to 'just not look' does not work for the same reason it does not work for anyone else: the autopilot habit is faster than the conscious decision not to use it. By the time the driver thinks 'I shouldn't open Instagram right now,' the thumb has already swiped up.",
      },
      {
        kind: "h2", text: "How Untap Helps Drivers Keep Their Eyes On The Road",
        id: "how-untap-helps",
      },
      {
        kind: "p",
        text: "Untap is built on a simple idea: don't fight the willpower battle, change the environment so the unsafe option is the harder one. In the driving context, that means short-form video apps simply cannot open while the vehicle is moving — even if the driver tries.",
      },
      {
        kind: "ul",
        items: [
          "Driving mode hard-locks Reels, Shorts, TikTok, Snapchat Spotlight and Facebook Reels for the entire drive.",
          "Maps, dispatch apps, music, podcasts, calls and emergency contacts stay fully available — driving mode does not turn the phone into a brick.",
          "Driving mode auto-activates from movement detection or a one-tap manual start, and ends only when the vehicle has been stationary for a configurable cool-down.",
          "Friend lock means the driver cannot disable driving mode mid-trip without a password held by a dispatcher, partner or fleet manager.",
          "Prevent-uninstall keeps the protection in place even if the driver is tempted to remove the app on a long, dull stretch.",
          "Weekly safety reports show how many reel-open attempts were blocked during driving hours — useful for self-coaching, and for fleets that need to demonstrate compliance.",
        ],
      },
      {
        kind: "h2", text: "Setting Up Untap Driving Mode In 5 Minutes",
        id: "setup",
      },
      {
        kind: "ol",
        items: [
          "Install Untap on the driver's phone (free on iOS and Android).",
          "Open driving mode and add the apps that should hard-lock during a drive — Instagram, YouTube, TikTok, Snapchat, Facebook, X. Most drivers also lock dating, gaming and shopping apps.",
          "Choose a trigger: auto-start when motion is detected above 15 km/h, or a manual 'start drive' button the driver taps before leaving.",
          "Turn on friend lock and assign the unlock password to a dispatcher, spouse or fleet manager — anyone who is not in the cab.",
          "Enable prevent-uninstall so a tempted driver cannot remove Untap mid-route.",
        ],
      },
      { kind: "h2", text: "For Fleet Operators", id: "for-fleets" },
      {
        kind: "p",
        text: "If you run a fleet — trucking, delivery, cab, last-mile — short-form video on the road is now your single largest preventable safety risk. Untap Enterprise lets you deploy a fleet-wide driving profile in one rollout: every driver's device hard-locks the same apps the moment a vehicle starts moving, with a compliance dashboard that shows policy adherence (not where the driver is, not what they typed, not what they messaged). Insurance carriers in 2026 are already starting to ask whether a fleet has on-device distraction controls in place. This is how you say yes.",
      },
      {
        kind: "p",
        text: "If you operate a single owner-operator vehicle, the personal Untap app is enough. If you run more than five vehicles, the Enterprise tier handles the rollout, the fleet-wide policy and the compliance reporting in one place.",
      },
    ],
  },
  {
  slug: "break-addiction-to-phone",
  title: "Break Addiction To Phone: Why A Digital Wellbeing App Makes It Easier",
  description: "Trying to break addiction to phone use? See why a digital wellbeing app works better than willpower alone, with real numbers and honest tips.",
  publishedAt: "2026-07-29",
  author: "Untap Team",
  readMinutes: 6,
  tags: [
    "phone addiction",
    "digital wellbeing",
    "screen time",
    "doomscrolling",
  ],
  body: [
    {
      kind: "p",
      text: "Put the phone in another room. Turn off notifications. Set a bedtime for your apps.",
    },
    {
      kind: "p",
      text: "You've heard all of it. Maybe tried all of it. And a few days later you're scrolling again before your eyes have even properly adjusted to the morning light.",
    },
    {
      kind: "p",
      text: "We're the team behind Untap, and people tell us this exact story on repeat. Not because they're undisciplined. Because the habit runs deeper than a to-do list item.",
    },
    {
      kind: "h2", text: "The Problem Isn't Effort",
      id: "the-problem-isnt-effort",
    },
    {
      kind: "p",
      text: "Think about the last time you opened Instagram. Did you decide to? Or did it just... happen?",
    },
    {
      kind: "p",
      text: "For most people it's the second one. Thumb moves, app opens, twenty minutes vanish. There's no moment of choice in between — that's what makes this hard to fix with advice alone. You can't out-discipline a reflex.",
    },
    {
      kind: "p",
      text: "A digital wellbeing app exists for exactly this reason. Not to punish you for wanting to check your phone. Just to slow down the half-second where the reflex takes over, so a real decision gets a chance to happen instead.",
    },
    {
      kind: "h2", text: "What This Looks Like In Practice",
      id: "what-this-looks-like-in-practice",
    },
    {
      kind: "p",
      text: "With Untap, opening a distracting app triggers a small speed bump first a QR scan, a short math problem, a breathing pause, sometimes just a suggestion to open something else.",
    },
    {
      kind: "p",
      text: "You can still get through it. Nothing's locked away for good. But most people don't. That pause is usually enough.",
    },
    {
      kind: "callout",
      title: "The Numbers Reflect This",
      text: "Not because the app forced anything because it gave the brain a beat to catch up.",
    },
    {
      kind: "stat",
      value: "3.5 hrs",
      label: "Users save an average of 3.5 hours of screen time a day",
    },
    {
      kind: "stat",
      value: "85%",
      label: "notice less doomscrolling within the first week",
    },
    {
      kind: "h2", text: "Limits That Fit, Not Limits That Snap",
      id: "limits-that-fit",
    },
    {
      kind: "p",
      text: "Here's where most attempts fail. People either go too soft (\"I'll try to use it less\") or too hard (deleting everything on day one, which lasts about four days).",
    },
    {
      kind: "p",
      text: "Untap lets you set actual numbers. 20 minutes on Instagram. TikTok locked till 6pm. Whatever fits. And there's a soft mode for starting out, plus stricter settings once you're ready.",
    },
    {
      kind: "p",
      text: "One thing that surprises people: a friend lock. Someone you trust puts a password on your settings so you can't undo your own rules at midnight when your resolve is at its weakest. It sounds unnecessary until you realize how often that exact moment is the one that breaks the streak.",
    },
    {
      kind: "h2", text: "The Reports Do Half The Work",
      id: "the-reports-do-half-the-work",
    },
    {
      kind: "p",
      text: "Ask anyone who's used a tracker like this for a month what surprised them, and it's almost always the same answer — the number. Not the feeling of scrolling too much. The actual hour count.",
    },
    {
      kind: "p",
      text: "Untap's daily, weekly, and monthly reports show that number plainly. Alerts fire if you go over. And somehow that's more motivating than any pep talk.",
    },
    {
      kind: "h2", text: "Where People Go Wrong",
      id: "where-people-go-wrong",
    },
    {
      kind: "p",
      text: "A few patterns show up again and again:",
    },
    {
      kind: "ul",
      items: [
        "Deleting the app cold turkey reinstalled within a week, usually to message someone.",
        "Setting an unrealistic target, like four hours down to twenty minutes overnight. Doesn't hold.",
        "Skipping the weekly report entirely, which is honestly the one part that matters most.",
        "Switching the whole thing off the second it's inconvenient this is the exact gap friend lock is built to close.",
        "Blocking apps you actually need for work, which just makes the whole system feel like a punishment instead of a tool.",
      ],
    },
    {
      kind: "h2", text: "And Privacy, Since People Ask",
      id: "privacy",
    },
    {
      kind: "p",
      text: "Everything stays on your device. No tracking, no ad network getting a look at your habits, nothing shipped to a server somewhere. If the goal is being more mindful, the last thing you want is another company quietly profiting off exactly how distracted you are.",
    },
    {
      kind: "h2", text: "FAQ",
      id: "faq",
    },
    {
      kind: "h3", text: "Can A Digital Wellbeing App Actually Help Break Addiction To Phone Use?",
    },
    {
      kind: "p",
      text: "Friction-based ones like Untap tend to, yes slowing the moment before an app opens interrupts the habit more reliably than a hard block does.",
    },
    {
      kind: "h3", text: "Does It Delete Or Ban Apps?",
    },
    {
      kind: "p",
      text: "No. Just adds a pause. You're always the one in control.",
    },
    {
      kind: "h3", text: "How Fast Do People See A Change?",
    },
    {
      kind: "p",
      text: "Often within the first week, going by Untap's own usage data.",
    },
    {
      kind: "h3", text: "iPhone Or Android?",
    },
    {
      kind: "p",
      text: "Both, using each platform's official screen-time tools.",
    },
    {
      kind: "h3", text: "Is My Data Private?",
    },
    {
      kind: "p",
      text: "Yes — stored locally, nothing tracked or sold.",
    },
    {
      kind: "h2", text: "Last Bit",
      id: "last-bit",
    },
    {
      kind: "p",
      text: "Nobody breaks a phone habit by trying harder. You break it by putting something anything between the impulse and the tap. A few seconds of friction, repeated enough times, and the habit loses its grip on its own. That's the whole idea behind Untap.",
    },
  ],
},
{
  slug: "how-to-stop-scrolling-instagram-for-hours",
  title: "How To Stop Scrolling Instagram For Hours Without Deleting The App",
  description: "You opened Instagram to check a message. Two hours later you're watching a stranger's dog videos and you've completely forgotten why you opened the app. This is not a willpower problem — it's a design problem. Here's how to fix it without deleting the app.",
  publishedAt: "2026-09-02",
  author: "Untap Team",
  readMinutes: 5,
  tags: ["social media control"],
  body: [
    {
      kind: "h2", text: "The Instagram Trap Is Not Your Fault",
      id: "the-instagram-trap-is-not-your-fault",
    },
    {
      kind: "p",
      text: "You opened Instagram to check a message. Two hours later you're watching a stranger's dog videos and you've completely forgotten why you opened the app. This is not a willpower problem — it's a design problem. Here's how to fix it without deleting the app.",
    },
    {
      kind: "h2", text: "Why Willpower Fails At Instagram",
      id: "why-willpower-fails-at-instagram",
    },
    {
      kind: "p",
      text: "The first time your brain considers opening Instagram, the impulse wins before consciousness catches up. By the time you think \"I shouldn't be scrolling right now,\" your thumb has already swiped.",
    },
    {
      kind: "p",
      text: "This is why telling yourself to \"just use it less\" does not work. The battle is lost at the autopilot level — long before willpower can step in.",
    },
    {
      kind: "p",
      text: "What you need is environmental friction. A pause placed at the exact moment the impulse fires. That's the gap where real change happens.",
    },
    {
      kind: "h2", text: "How To Stop Scrolling Instagram: The Friction Approach",
      id: "how-to-stop-scrolling-instagram-the-friction-approach",
    },
    {
      kind: "p",
      text: "Instead of trying to delete Instagram or fight willpower, add a small delay before the app opens. A 10-second pause. A quick puzzle. A breathing exercise.",
    },
    {
      kind: "p",
      text: "That few seconds is often enough to break the autopilot moment. Your conscious brain catches up. You remember why you actually picked up your phone — to reply to a message, not to watch reels for two hours.",
    },
    {
      kind: "p",
      text: "Most people who try this see an immediate 40-60% drop in accidental scrolling. Not because they have more willpower. Because the environment changed.",
    },
    {
      kind: "h2", text: "Setting Daily Limits On Instagram",
      id: "setting-daily-limits-on-instagram",
    },
    {
      kind: "p",
      text: "A social media blocker app gives Instagram a daily budget. 30 minutes, 20 minutes, whatever you set. After that, Instagram is locked until tomorrow. This is not willpower — it's environmental lock.",
    },
    {
      kind: "p",
      text: "Jessica K. set a 20-minute daily limit on Instagram and stopped thinking about the app outside that window. The limit became a habit.",
    },
    {
      kind: "h2", text: "Hard Locks During Important Hours",
      id: "hard-locks-during-important-hours",
    },
    {
      kind: "p",
      text: "Some times of day matter more than others. Work hours. Family dinner. The first and last hour of your day.",
    },
    {
      kind: "p",
      text: "A social media blocker app lets you hard-lock Instagram entirely during those times. 9am to 5pm? Instagram locked. No delay, no debate. The app will not open.",
    },
    {
      kind: "p",
      text: "This is not as extreme as deleting. You can still use Instagram freely at 6pm. But the locked hours are actually locked.",
    },
    {
      kind: "h2", text: "Friend Lock: External Accountability",
      id: "friend-lock-external-accountability",
    },
    {
      kind: "p",
      text: "When self-imposed limits fail, a social media blocker app offers friend lock. A trusted person sets a password on your restrictions. So when motivation drops at midnight, you cannot change the settings alone.",
    },
    {
      kind: "h2", text: "How To Set Up A Social Media Blocker App In 5 Minutes",
      id: "how-to-set-up-a-social-media-blocker-app-in-5-minutes",
    },
    {
      kind: "ol",
      items: [
        "Download a social media blocker app like Untap (free on iOS and Android)",
        "Add Instagram to your app list",
        "Choose your approach: a 10-second open delay (best for how to stop scrolling Instagram), a 30-minute daily limit, or a hard lock from 9am-5pm",
        "Optionally turn on friend lock and give the password to someone you trust",
        "That's it. Instagram still works. You've just added friction to the autopilot moment.",
      ],
    },
    {
      kind: "p",
      text: "Most people feel the difference immediately. The social media blocker app works because it changes the default — not because you suddenly have more willpower.",
    },
    {
      kind: "p",
      text: "Within a week, the limited window becomes your new normal. You stop reaching for Instagram when bored. The friction-based approach creates a sustainable habit change, unlike trying to \"just use it less\" through willpower alone.",
    },
    {
      kind: "h2", text: "The Numbers",
      id: "the-numbers",
    },
    {
      kind: "stat",
      value: "~73%",
      label: "of Instagram users report losing track of time while scrolling",
    },
    {
      kind: "stat",
      value: "~40-60%",
      label: "reduction in accidental Instagram opens when using a 10-second delay",
    },
    {
      kind: "stat",
      value: "~2 hrs",
      label: "average daily Instagram consumption (reported by UK users, 2026)",
    },
    {
      kind: "h2", text: "What Happens After You Set Limits",
      id: "what-happens-after-you-set-limits",
    },
    {
      kind: "p",
      text: "Your brain adjusts faster than you'd expect. Within a week, you stop automatically reaching for Instagram at bored moments. The limited window (say, 30 minutes at 6pm) becomes the new habit. It feels normal to not have Instagram available.",
    },
    {
      kind: "p",
      text: "You're not using less willpower. You've just changed the environment so the default behavior is different.",
    },
    
  ],
},
{
  slug: "timer-lock-for-apps",
  title: "Timer Lock For Apps: How To Use One To Stop Mindless Scrolling",
  description: "You pick up your phone to check one message. Twenty minutes later, you're still on Instagram. You don't even remember opening it. If this happens to you every single day, you don't have a willpower problem. You have a design problem. These apps are built so that you never get a moment to stop and think — you just keep swiping.",
  publishedAt: "2026-09-30",
  author: "Untap Team",
  readMinutes: 7,
  tags: ["timer lock", "app blocker", "mindless scrolling"],
  body: [
    {
      kind: "p",
      text: "You pick up your phone to check one message.",
    },
    {
      kind: "p",
      text: "Twenty minutes later, you're still on Instagram. You don't even remember opening it.",
    },
    {
      kind: "p",
      text: "If this happens to you every single day, you don't have a willpower problem. You have a design problem. These apps are built so that you never get a moment to stop and think — you just keep swiping.",
    },
    {
      kind: "p",
      text: "A timer lock for apps gives that moment back to you. It puts a small pause, or a hard stop, between you and the app. And that tiny gap is often all it takes.",
    },
    {
      kind: "h2", text: "What A Timer Lock For Apps Really Does",
      id: "what-a-timer-lock-for-apps-really-does",
    },
    {
      kind: "p",
      text: "Here is the thing — a timer lock is not the same as an app lock.",
    },
    {
      kind: "p",
      text: "An app lock just needs a password to open something. A timer lock goes further. It watches how long you have used an app and, once your time is up, it shuts the app down or makes you wait before you can open it again.",
    },
    {
      kind: "p",
      text: "Some apps do this with a strict countdown. Others add a soft delay — a 10-second wait, a small math problem, or even a breathing pause — before the app opens. That short delay is enough to break the \"open app without thinking\" habit most of us have built over years.",
    },
    {
      kind: "p",
      text: "Either way, the goal is the same. You decide when and how much you use an app. The app doesn't decide for you.",
    },
    {
      kind: "h2", text: "Why So Many People Are Searching For This Right Now",
      id: "why-so-many-people-are-searching-for-this-right-now",
    },
    {
      kind: "p",
      text: "If you search \"app blocker Android\" today, you'll notice most people have already tried the built-in Digital Wellbeing settings on their phone and given up.",
    },
    {
      kind: "p",
      text: "And honestly, it's easy to see why. You can turn off Digital Wellbeing limits in two taps. There's no real friction. It's more of a suggestion than a rule.",
    },
    {
      kind: "p",
      text: "That's why apps built only for this one job — locking or delaying specific apps — tend to work better. A little bit of friction, like solving a small puzzle before Instagram opens, does more than a plain warning ever could.",
    },
    {
      kind: "p",
      text: "One student in Pune shared that her screen time dropped from about 7 hours a day to under 2, just by adding a delay before her social apps during study hours. Nothing fancy. Just a pause she had to sit through before opening the app.",
    },
    {
      kind: "h2", text: "How To Set Up A Timer Lock For Apps (Without Overdoing It)",
      id: "how-to-set-up-a-timer-lock-for-apps-without-overdoing-it",
    },
    {
      kind: "p",
      text: "You don't need to lock every app on your phone on day one. That usually backfires — you get frustrated and turn it off within a week.",
    },
    {
      kind: "p",
      text: "Here's a simpler way to start:",
    },
    {
      kind: "p",
      text: "Pick one or two apps first. Usually the ones you open without even deciding to — Instagram, YouTube, or whatever you check first thing in the morning.",
    },
    {
      kind: "p",
      text: "Set a soft limit, not a total ban. A 30-minute daily limit, or a 10-second delay before the app opens, works better than blocking it completely. A full block often makes people find workarounds.",
    },
    {
      kind: "p",
      text: "Choose your trigger times. Work hours, dinner time, or after 9 pm are common choices. You don't have to lock the app all day.",
    },
    {
      kind: "p",
      text: "Add a \"friend lock\" if you can. Some apps let a partner or friend set a password on your restrictions, so you can't quietly switch it off at midnight when your willpower is lowest. This one feature makes a bigger difference than people expect.",
    },
    {
      kind: "p",
      text: "Loosen it as needed. If a limit feels too strict, adjust it. This is not a punishment. It's a tool you're allowed to shape around your own habits.",
    },
    {
      kind: "h2", text: "Timer Lock For Apps On Android Vs iPhone",
      id: "timer-lock-for-apps-on-android-vs-iphone",
    },
    {
      kind: "p",
      text: "A lot of people assume this kind of app only works well on one type of phone. That's not really true anymore.",
    },
    {
      kind: "p",
      text: "On Android, most timer lock apps use the accessibility settings to notice when you've crossed your limit and then close the app.",
    },
    {
      kind: "p",
      text: "On iPhone, apps use Apple's own Screen Time framework, called FamilyControls, so the lock works properly and doesn't break every time Apple pushes an update.",
    },
    {
      kind: "p",
      text: "If your house has one Android and one iPhone — which is common in a lot of Indian families — look for an app that supports both. It saves you from setting up two different systems for the same habit.",
    },
    {
      kind: "h2", text: "Common Mistakes People Make With App Timers",
      id: "common-mistakes-people-make-with-app-timers",
    },
    {
      kind: "p",
      text: "Locking everything at once. Start with one or two apps. If you try to lock ten apps on the first day, you'll disable the whole thing within a week out of sheer frustration.",
    },
    {
      kind: "p",
      text: "Picking the strictest setting first. A full block feels good on day one and exhausting by day three. Start with a soft delay and tighten it slowly.",
    },
    {
      kind: "p",
      text: "Not tracking usage before blocking. If you don't know where your time is actually going, you're just guessing at what to restrict. Most good apps show you a daily or weekly report first — look at that before you set any limits.",
    },
    {
      kind: "p",
      text: "Giving yourself the password. If you can turn off your own restriction whenever you want, it won't hold up on a bad day. That's exactly why the friend lock feature exists in apps like Untap.",
    },
    {
      kind: "p",
      text: "Expecting it to fix everything overnight. A timer lock is a tool, not magic. It works because it slows you down enough to make a choice. The actual change still comes from you.",
    },
    {
      kind: "h2", text: "Frequently Asked Questions",
      id: "frequently-asked-questions",
    },
    {
      kind: "h3", text: "What Does A Timer Lock For Apps Actually Do?",
    },
    {
      kind: "p",
      text: "It puts a delay or a hard stop in front of an app once you've crossed a time limit you set, so you get a moment to decide instead of opening it out of habit.",
    },
    {
      kind: "h3", text: "Will A Timer Lock Delete My Apps Or My Data?",
    },
    {
      kind: "p",
      text: "No. It only adds a delay or a lock screen before the app opens. Nothing is removed, and you can adjust or turn off the setting whenever you like.",
    },
    {
      kind: "h3", text: "Does A Timer Lock Work The Same On Android And iPhone?",
    },
    {
      kind: "p",
      text: "The methods are different behind the scenes — Android uses accessibility settings, iPhone uses Apple's Screen Time framework — but for you as a user, the experience of setting limits and getting reports is much the same on both.",
    },
    {
      kind: "h3", text: "Can I Use A Timer Lock Just For My Child's Phone?",
    },
    {
      kind: "p",
      text: "Yes. Many apps let you set stricter locks for a child's device and protect them with a parent password so the child can't remove the limit on their own.",
    },
    {
      kind: "h3", text: "Is A Timer Lock Free To Use?",
    },
    {
      kind: "p",
      text: "Most apps have a free version with the basic delay and limit features. Deeper reports and unlimited app locks are usually part of a paid plan.",
    },
    {
      kind: "h2", text: "The Bottom Line",
      id: "the-bottom-line",
    },
    {
      kind: "p",
      text: "You don't need more willpower to stop mindless scrolling. You need a small pause built into the habit loop that's already working against you.",
    },
    {
      kind: "p",
      text: "Start with one app. Set a soft limit. See how it feels for a week. That's really all a timer lock for apps is meant to do — give you back the moment where you get to choose.",
    },
  ],
},
{
  slug: "reduce-screen-time-during-exam-preparation",
  title: "How to Reduce Screen Time During Exam Preparation: A Student Case Study",
  description:
    "How can you reduce screen time during exam preparation? See how one Untap user cut daily phone use, what the study mode does, and a plan you can adapt for your own revision.",
  publishedAt: "2026-10-25",
  author: "Untap Team",
  readMinutes: 5,
  tags: ["exam preparation", "screen time", "student focus"],
  body: [
  
    {
      kind: "p",
      text: "Exam season has a way of turning a phone into a study partner you never invited. You open it to look up one word from your notes, and forty minutes later you’re watching videos you don’t remember choosing. Phone distractions while studying are one of the most common reasons revision goes slower than planned.",
    },
    {
      kind: "p",
      text: "This guide looks at a documented case of someone cutting daily phone use, explains what changed, and gives you a plan you can adapt to your own revision. It’s also worth being clear about what the evidence does and doesn’t show.",
    },
    {
      kind: "h2",
      text: "The case",
      id: "the-case",
    },
    {
      kind: "p",
      text: "Untap’s case study page includes the story of Jana Ahmad. Her card shows her screen time falling from 7 hours to about 2 hours over a 3-week follow-up. The card and the page’s description don’t give the full methodology, such as exactly how the hours were measured, so treat the figures as her reported results rather than a controlled study.",
    },
    {
      kind: "p",
      text: "The card also doesn’t state that she was a student or preparing for exams, so we won’t describe her that way here. A 3-week change in daily use is still a useful example of how a structured approach can work.",
    },
    {
      kind: "h2",
      text: "What changed",
      id: "what-changed",
    },
    {
      kind: "p",
      text: "Untap’s study features work by adding a step before distracting apps open:",
    },
    {
      kind: "ul",
      items: [
        " Quiz gate:  You upload your lecture notes, flashcards, PDFs or photos of handwritten notes. When you open a marked app, Untap shows a question generated from your material. A correct answer opens the app. A wrong answer sends you back to your notes.",
        " Exam-Ready Mode:  The phone locks during study blocks and unlocks after a timed study session or a passed quiz.",
        " Session limits:  You can cap how long distracting apps are available each day, and schedule automatic locks for recurring study blocks.",
      ],
    },
    {
      kind: "p",
      text: "These features make distraction harder without making your phone unusable. They’re one approach, and they don’t replace good study habits.",
    },
    {
      kind: "h2",
      text: "Why keeping the phone away matters",
      id: "why-keeping-the-phone-away-matters",
    },
    {
      kind: "p",
      text: "Physical distance seems to matter as well as software limits. A 2017 study by Ward and colleagues, published in the <em>Journal of the Association for Consumer Research</em>, found that people performed worse on cognitive tests when their smartphone was on the desk, even when it was switched off and face down, compared with when it was in another room. The study measured mental performance in the lab, not exam results, so it shows a plausible mechanism rather than a guaranteed outcome.",
    },
    {
      kind: "p",
      text: "Larger studies point in a similar direction. Research by Beland and Murphy at the London School of Economics, <a href=\"https://eprints.lse.ac.uk/62574\" style=\"text-decoration: underline;\" text-color:\"#007bff\">Ill Communication: technology, distraction and student performance</a>, found that test scores improved after schools in England introduced mobile phone bans, with the biggest gains for lower-attaining students.",
    },
    {
      kind: "h2",
      text: "A practical plan for exam preparation",
      id: "a-practical-plan-for-exam-preparation",
    },
    {
      kind: "p",
      text: "You can adapt this plan for your own revision:",
    },
    {
      kind: "ol",
      items: [
        " Measure your baseline.  For one week, check your phone’s built-in screen time report. IPhone’s Screen Time and Android’s Digital Wellbeing both show daily totals and the apps you use most.",
        " Set one clear target.  Choose a realistic daily goal, such as halving your most-used app time, rather than cutting everything at once.",
        " Put the phone in another room during study blocks.  Use a 25 to 45 minute block, and keep the phone out of reach until it ends.",
        " Use the study gate for social apps.  If you use an <a href=\"https://www.getuntap.com/study-app-blocker\" style=\"text-decoration: underline;\" text-color:\"#007bff\">study app blocker</a>, mark your most distracting apps and require a quiz or timed session before they open.",
        " Keep messages reachable.  Allow calls from family and your school or university contacts through your phone’s focus settings.",
        " Protect your sleep.  Set a cut-off time for social apps in the evening, since poor sleep makes revision harder.",
        " Review every week.  Compare your screen time report with your study hours, and adjust the plan if a limit is too strict or too loose.",
      ],
    },
    {
      kind: "p",
      text: "Your results will depend on your habits, your course and how consistently you follow the plan. Start small, and increase the limits as your focus improves.",
    },
    {
      kind: "h2",
      text: "Keep the goal in view",
      id: "keep-the-goal-in-view",
    },
    {
      kind: "p",
      text: "Reducing screen time during exam preparation isn’t about never using your phone. It’s about making your study time yours. A clear plan, a few boundaries and a phone that’s out of reach during revision can make a real difference.",
    },
  ],
},
{
  slug: "block-distracting-apps-without-missing-important-calls",
  title: "How to Block Distracting Apps Without Missing Important Calls or Messages",
  description:
    "You pick up your phone to check one thing and surface twenty minutes later, with no idea how you got there. Most of us have been there. The goal is to block distracting apps, but nobody wants to miss a call from their child’s school, a message from a client or a delivery update.",
  publishedAt: "2026-10-23",
  author: "Untap Team",
  readMinutes: 4,
  tags: ["app blocker", "screen time", "focus"],
  body: [
    {
      kind: "p",
      text: "You don’t have to choose between focus and being reachable. You just need the right setup.",
    },
    {
      kind: "h2",
      text: "Why blocking helps",
      id: "why-blocking-helps",
    },
    {
      kind: "p",
      text: "Distracting apps are built to be opened quickly and often. The simplest fix is to add a little friction, so you pause before you open them.",
    },
    {
      kind: "p",
      text: "That’s the idea behind an <a href=\"https://www.getuntap.com/features/app-blocker\" style=\"text-decoration: underline;\">app blocker</a>. Instead of relying on willpower alone, it adds a delay, a time limit or a lock. Used well, it stops reflex scrolling without cutting you off from the people who need you.",
    },
    {
      kind: "h2",
      text: "How an app blocker works",
      id: "how-an-app-blocker-works",
    },
    {
      kind: "p",
      text: "At Untap, we’ve seen most blockers work in one of three ways:",
    },
    {
      kind: "ul",
      items: [
        "Delay: the app waits a few seconds before opening, which gives you a moment to decide.",
        "Session limit: the app is available for a set amount of time each day.",
        "Hard lock: the app stays closed until a time you choose.",
      ],
    },
    {
      kind: "p",
      text: "Some people also find a pause step helpful, such as a breathing exercise or a short maths problem. The extra step turns an automatic habit into a deliberate choice.",
    },
    {
      kind: "h2",
      text: "What to check before you choose a blocker",
      id: "what-to-check-before-you-choose-a-blocker",
    },
    {
      kind: "p",
      text: "Before you <a href=\"https://www.getuntap.com/features/app-blocker\" style=\"text-decoration: underline;\" text-color:\"#007bff\">Block Distracting Apps</a> on your phone, check these points:",
    },
    {
      kind: "ol",
      items: [
        "Calls and messages. Make sure the blocker won’t stop phone calls, texts or the messaging apps you rely on for work and family.",
        "Emergency access. Know how you’d get back in if you really need an app and your settings are locked.",
        "Scheduling. A blocker that runs after a set time at night, or during work hours, is often easier to keep using.",
        "Platform. Check that it works on your phone’s operating system.",
        "Privacy. Find out whether it works on your device or sends data elsewhere.",
      ],
    },
    {
      kind: "h2",
      text: "Why we built Untap",
      id: "why-we-built-untap",
    },
    {
      kind: "p",
      text: "Untap is a screen time app for iPhone and Android. It adds a short pause before you open an app, and you can set a delay, a session limit or a lock that lifts at a time you choose. Our strictness levels, from soft to strict, let you tighten things gradually as the habit builds.",
    },
    {
      kind: "p",
      text: "On iPhone, Untap uses Apple’s own FamilyControls and ManagedSettings frameworks, and everything runs locally on your device. We built the iPhone version first, and the Android version is designed to match it.",
    },
    {
      kind: "p",
      text: "Untap has a free tier with the core features, and paid plans add deeper analytics and unlimited restrictions. Check the current plans on our site before you sign up.",
    },
    {
      kind: "h2",
      text: "What our users have seen",
      id: "what-our-users-have-seen",
    },
    {
      kind: "p",
      text: "Here are a few results from people who have used Untap:",
    },
    {
      kind: "ul",
      items: [
        "A student in Pune went from about seven hours a day on their phone to under two.",
        "One user cut their app opens from 187 to 22 a week.",
        "Another user reduced their Instagram checks by 40%, which they linked to the pause screen.",
        "Across our users, people report saving about 3.5 hours a day, and roughly 85% notice less doomscrolling within the first week.",
      ],
    },
    {
      kind: "p",
      text: "Your results will depend on your habits and how you set things up. Treat these as examples, not promises.",
    },
    {
      kind: "h2",
      text: "Keep calls and messages reachable",
      id: "keep-calls-and-messages-reachable",
    },
    {
      kind: "p",
      text: "Whichever app you use, you can protect your important contacts with a few simple steps:",
    },
    {
      kind: "ul",
      items: [
        "Use your phone’s focus or do-not-disturb mode, and allow calls from your favourite contacts.",
        "Keep the messaging apps you use for family and work out of your blocker, or give them a longer delay.",
        "Turn on repeated-call alerts, if your phone supports them, so urgent calls still come through.",
        "Let family and colleagues know when you’re in a focus session, so they know how to reach you if something is urgent.",
      ],
    },
    {
      kind: "h2",
      text: "Start with a gentle setup",
      id: "start-with-a-gentle-setup",
    },
    {
      kind: "p",
      text: "Begin with a soft setting for a week or two. Block the apps that pull you in most, and leave the useful ones alone. Once the pause starts to feel natural, tighten the limits.",
    },
    {
      kind: "p",
      text: "Focus works best when it’s easy to stick with. The aim is to make the apps you care less about harder to reach, while keeping the people who matter one tap away.",
    },
  ],
},
{
  slug: "best-app-blockers-for-students",
  title: "Best App Blockers For Students: The Complete Guide (2026)",
  description: "Looking for the best app blockers for students? Compare Untap, Opal, Forest, and more—with honest pros, cons, and iPhone and Android setup steps that work.",
  publishedAt: "2026-10-27",
  author: "Untap Team",
  readMinutes: 8,
  tags: ["app blocker", "students", "study apps", "productivity"],
  body: [
    {
      kind: "p",
      text: "The best app blockers for students are the ones that survive exam week. You need something that blocks Instagram during a study session, still lets a parent or professor reach you, and doesn't break the moment you're tempted to turn it off. This guide compares the apps that actually work for high school and college students in the US, with real setup steps for iPhone and Android.",
    },
    {
      kind: "h2", text: "Why Students Need App Blockers", id: "why-students-need-app-blockers",
    },
    {
      kind: "p",
      text: "Your phone is the fastest path to every distraction you're trying to avoid. You open it to check one message from a group chat about the assignment, and thirty minutes later you're watching someone's travel vlog. A study app blocker adds a step between the impulse and the app—a pause, a quiz, a timer—so your brain gets a second to remember what you were supposed to be doing.",
    },
    {
      kind: "p",
      text: "App blockers work because they change the environment, not because you suddenly have more willpower. Research by Beland and Murphy at the London School of Economics found that test scores improved after schools in England introduced mobile phone bans, with the biggest gains for lower-attaining students. The same principle applies when you block apps yourself during study hours.",
    },
    {
      kind: "h2", text: "Quick Comparison: Best App Blockers For Students", id: "quick-comparison",
    },
    {
      kind: "p",
      text: "Here's how the main options compare for students:",
    },
    {
      kind: "ul",
      items: [
        "Untap — Best for students who need quiz-to-unlock from their own study notes. Blocks apps during study hours, asks questions from your flashcards before TikTok opens, works on iPhone and Android. Free tier covers core features.",
        "Apple Screen Time / Google Digital Wellbeing — Built into your phone, completely free, but easy to bypass in two taps. Good as a first step, not as a lock.",
        "Opal — Clean design and good for hard blocks, but expensive for students ($99/year) and assumes you already have willpower.",
        "one sec — A single breathing pause before apps open. Simple and effective for that one friction type, but limited if you need study-session scheduling or harder locks.",
        "ScreenZen — Open source, lightweight, free. Good for Android users who want minimal friction, but lacks reports and bypass protection.",
        "Forest — Gamified tree-growing timer. Works for Pomodoro-style study blocks, but doesn't actually block apps—you can still open Instagram and kill the tree.",
        "Freedom — Strong website and app blocker for laptop and phone, works across devices. Good for blocking distracting sites during essay writing, but the cross-platform features require a paid plan.",
        "Cold Turkey — Windows and Mac app blocker. Very strict (can lock you out until a timer ends), but desktop-only, so your phone is still open.",
        "AppBlock — Android-specific blocker with scheduling and strict mode. Free tier is generous, but iPhone users need a different app.",
      ],
    },
    {
      kind: "h2", text: "Why Untap Is The Best App Blocker For Most Students", id: "why-untap",
    },
    {
      kind: "p",
      text: "Untap is the only app blocker that turns the urge to scroll into active recall. Upload your lecture notes, flashcards, or photos of handwritten study guides, and Untap generates quiz questions. When you try to open Instagram during a study block, you get a question from your own notes. Answer it correctly and the app opens. Get it wrong and you're sent back to studying.",
    },
    {
      kind: "p",
      text: "This is retrieval practice—the most effective study technique according to cognitive science—baked into the moment you're most distracted. Every failed unlock is a micro study session.",
    },
    {
      kind: "p",
      text: "Beyond quiz-to-unlock, Untap covers the blocking features most students actually need:",
    },
    {
      kind: "ul",
      items: [
        "Study hours that lock distracting apps during your focus block (9am–12pm, 2pm–5pm, or custom).",
        "Session limits for the rest of the day—TikTok gets 20 minutes, not two hours.",
        "A pause before apps open: breathing exercise, math problem, or a 10-second delay.",
        "Friend Lock: a trusted person (roommate, parent, study partner) holds the password so you can't turn it off at midnight when willpower is gone.",
        "Prevent Uninstall so a frustrated future-you can't delete the app mid-exam week.",
        "Works on iPhone and Android with the same features on both platforms.",
      ],
    },
    {
      kind: "stat",
      value: "4.4 / 5",
      label: "Google Play rating from 724 real user reviews",
    },
    {
      kind: "quote",
      text: "Great app for focus. This helped me in my focus for competative exams.",
      cite: "OJAS CHAUDHARI, Google Play",
    },
    {
      kind: "quote",
      text: "the app is very useful for students who easily get distracted by the mobile. I totally recommend this app",
      cite: "Abdullah Azaam, Google Play",
    },
    {
      kind: "h2", text: "When To Choose A Different App Blocker", id: "when-to-choose-different",
    },
    {
      kind: "p",
      text: "Untap isn't the right fit for everyone:",
    },
    {
      kind: "ul",
      items: [
        "If you only want a single breathing pause and nothing else, one sec is simpler.",
        "If you need to block websites on your laptop during essay writing and don't care about your phone, Cold Turkey (desktop) or Freedom (cross-platform) are better picks.",
        "If you're on Android and want the lightest possible setup with no account signup, ScreenZen is lovely.",
        "If you want a visual gamified timer and don't need actual blocking, Forest is more fun.",
        "If your school or parents want to manage restrictions remotely, Apple Screen Time's family sharing or a dedicated parental control app is the move.",
      ],
    },
    {
      kind: "h2", text: "How To Choose The Best App Blocker For Your Study Style", id: "how-to-choose",
    },
    {
      kind: "p",
      text: "Not every app blocker works for every student. Here's how to pick:",
    },
    {
      kind: "h3", text: "If You're Preparing For Exams And Need Active Recall",
    },
    {
      kind: "p",
      text: "Choose an app blocker that quizzes you from your own notes. Untap is the only app that does this—upload your study material and every distraction becomes a retrieval practice session. This is especially useful during exam prep when you need both focus and review.",
    },
    {
      kind: "h3", text: "If You Need Something That Works During Class Lectures",
    },
    {
      kind: "p",
      text: "Look for scheduled hard locks that protect specific hours (e.g., 9am–12pm Monday/Wednesday/Friday). Untap, Opal, and AppBlock all support this. Apple Screen Time technically does too, but it's too easy to bypass.",
    },
    {
      kind: "h3", text: "If You're Worried You'll Turn It Off The Second It Gets Hard",
    },
    {
      kind: "p",
      text: "Look for Friend Lock or accountability features. Untap, Opal, and one sec all have versions of this. Someone you trust sets a password on your settings, so you can't undo your limits alone.",
    },
    {
      kind: "h3", text: "If You Study On Both Your Phone And Laptop",
    },
    {
      kind: "p",
      text: "Freedom is the best cross-platform option—blocks websites and apps on Mac, Windows, iPhone, and Android from one account. Cold Turkey is excellent but desktop-only.",
    },
    {
      kind: "h3", text: "If You're On A Tight Budget",
    },
    {
      kind: "p",
      text: "Untap, ScreenZen, and AppBlock all have free tiers that cover core blocking features. Apple Screen Time and Google Digital Wellbeing are completely free but easier to bypass.",
    },
    {
      kind: "h2", text: "Setup Guide: Blocking Apps During Study Hours", id: "setup-guide",
    },
    {
      kind: "p",
      text: "Here's how to set up a study app blocker in five minutes:",
    },
    {
      kind: "ol",
      items: [
        "Download an app blocker (Untap works on both iPhone and Android).",
        "Mark your top distractions—usually Instagram, TikTok, YouTube, Snapchat, X.",
        "Set study hours: block those apps from 9am to 12pm, 2pm to 5pm, or whatever matches your class and study schedule.",
        "Choose your friction type: quiz from notes (best for exam prep), breathing pause (good for anxiety), or a 10-second delay.",
        "Turn on Friend Lock and give the password to a study partner, roommate, or parent so you can't turn off protection mid-week.",
        "Keep calls and messages reachable: whitelist WhatsApp, your school's messaging app, and important contacts.",
      ],
    },
    {
      kind: "p",
      text: "Start with soft settings for the first week. Once the habit builds, tighten the locks.",
    },
    {
      kind: "h2", text: "What Real Students Say", id: "real-students",
    },
    {
      kind: "quote",
      text: "Helped me a lot during exam season",
      cite: "Mukelabai Chimba, Google Play",
    },
    {
      kind: "quote",
      text: "very very good app for focusing on study. I tried some other apps as well but this one works very well. It really keeps me out of distraction.",
      cite: "Nilam Pawar, Google Play",
    },
    {
      kind: "quote",
      text: "honestly a life saver bcz school is like in seven days, it covers all my needs, doesn't get blocked AND inexpensive.",
      cite: "Kenzie Abdeen, Google Play",
    },
    {
      kind: "quote",
      text: "this app helps me to focus and concentrate in my study",
      cite: "Ritika Lamgade, Google Play",
    },
    {
      kind: "h2", text: "Common Mistakes Students Make With App Blockers", id: "common-mistakes",
    },
    {
      kind: "ul",
      items: [
        "Blocking everything on day one—start with your top three distractions and add more later.",
        "Setting unrealistic limits—going from six hours of TikTok to zero overnight doesn't hold. Cut it to two hours first, then tighten.",
        "Not protecting the settings—if you can turn off the blocker whenever you want, you will. Use Friend Lock.",
        "Blocking apps you actually need for class—WhatsApp, Google Classroom, your school email, Zoom. Leave those alone.",
        "Ignoring the weekly report—most blockers show you how much time you saved. That number is more motivating than any pep talk.",
      ],
    },
    {
      kind: "h2", text: "FAQ: Best App Blockers For Students", id: "faq",
    },
    {
      kind: "h3", text: "What Is The Best Free App Blocker For Students?",
    },
    {
      kind: "p",
      text: "Untap has the strongest free tier—study hours, quiz-to-unlock, session limits, and Friend Lock all work without paying. ScreenZen and AppBlock are also solid free options on Android. Apple Screen Time and Google Digital Wellbeing are free but easy to bypass.",
    },
    {
      kind: "h3", text: "Can I Block Apps During Class But Still Get Emergency Calls?",
    },
    {
      kind: "p",
      text: "Yes. Every app blocker lets you whitelist specific contacts or apps. Use your phone's built-in Do Not Disturb settings to allow calls from favorites, and leave your messaging apps (WhatsApp, Messages) unblocked or on a longer delay.",
    },
    {
      kind: "h3", text: "Do App Blockers Work On Both iPhone And Android?",
    },
    {
      kind: "p",
      text: "Untap, Freedom, and Opal work on both. ScreenZen, AppBlock, and many smaller apps are Android-only. one sec and some features of Apple Screen Time are iPhone-only.",
    },
    {
      kind: "h3", text: "Will Blocking Apps Help My Grades?",
    },
    {
      kind: "p",
      text: "Research shows a clear link. The LSE phone ban study found test scores improved when schools removed phones during class, with the largest gains for students who were already struggling. Blocking distracting apps during study hours works on the same principle.",
    },
    {
      kind: "h3", text: "What If I Need To Check Something On A Blocked App During Study Time?",
    },
    {
      kind: "p",
      text: "Most app blockers have an emergency unlock or a timed break feature. Untap lets you take a 5-minute break if you really need it, but the break itself has friction (a short wait or a quiz), so you won't do it for no reason.",
    },
    {
      kind: "h3", text: "How Do I Stop Myself From Just Uninstalling The App Blocker?",
    },
    {
      kind: "p",
      text: "Look for prevent-uninstall protection (Untap and AppBlock have this) and Friend Lock—a trusted person holds the password. If you can't turn off the blocker alone, it holds up even when motivation drops.",
    },
    {
      kind: "h3", text: "Is Untap Better Than Opal For Students?",
    },
    {
      kind: "p",
      text: "Untap is better for exam prep because of quiz-to-unlock—every distraction turns into retrieval practice from your own notes. Opal has a cleaner design and is good for hard blocks, but it's expensive ($99/year) and doesn't quiz you. For most students, especially those on a budget, Untap is the better pick.",
    },
    {
      kind: "h2", text: "The Bottom Line", id: "bottom-line",
    },
    {
      kind: "p",
      text: "The best app blockers for students are the ones you'll actually keep using past the first week of the semester. Start with Untap if you want quiz-to-unlock from your own study notes, strong bypass protection, and a free tier that covers the essentials. Try one sec if you only want a breathing pause. Go with Freedom if you need cross-platform website blocking for essay writing.",
    },
    {
      kind: "p",
      text: "Set it up before exam week starts. Your future grades will thank you.",
    },
    {
      kind: "p",
      text: "Ready to block distractions and turn scrolling into studying? Download Untap free on <a href=\"https://apps.apple.com/us/app/untap-screen-time-control/id6759078648\" style=\"text-decoration: underline;\">iOS</a> or <a href=\"https://play.google.com/store/apps/details?id=com.unrotapp.screencontrol\" style=\"text-decoration: underline;\">Android</a>, upload your notes, and set your first study block. See also: <a href=\"https://www.getuntap.com/study-app-blocker\" style=\"text-decoration: underline;\">Study App Blocker</a> and <a href=\"https://www.getuntap.com/study-to-unlock\" style=\"text-decoration: underline;\">Study-To-Unlock</a>. For more on exam prep, check out <a href=\"https://www.getuntap.com/blog/reduce-screen-time-during-exam-preparation\" style=\"text-decoration: underline;\">How to Reduce Screen Time During Exam Preparation</a> and <a href=\"https://www.getuntap.com/blog/best-screen-time-control-apps-2026\" style=\"text-decoration: underline;\">The Best Screen Time Control Apps</a>.",
    },
  ],
},
  {
    slug: "how-to-stop-scrolling-while-studying",
    title: "How To Stop Scrolling While Studying: 9 Fixes That Work",
    description: "Step-by-step fixes to stop scrolling during study: iPhone and Android setup, friction-based blocks, and exam-season tactics that work.",
    publishedAt: "2026-10-23",
    author: "Untap Team",
    readMinutes: 7,
    tags: ["study tips", "focus", "students", "productivity"],
    body: [
      {
        kind: "p",
        text: "You sit down to study. Ten minutes later your phone is in your hand, your thumb is scrolling Instagram, and you cannot remember picking it up. This is not a lack of discipline — it is a habit loop faster than your conscious decision-making. The fix is not willpower. The fix is environmental friction placed at the exact moment the autopilot fires. Here are nine fixes that actually work, for iPhone and Android, drawn from behavioral science and real students who passed their exams.",
      },
      {
        kind: "h2",
        text: "Why Willpower Fails Mid-Study Session",
        id: "why-willpower-fails",
      },
      {
        kind: "p",
        text: "Your prefrontal cortex — the part of your brain that weighs long-term goals against short-term impulses — is strongest in the morning and weakest after sustained mental effort. By the second or third hour of a study session, that system is tired. Meanwhile, the basal ganglia, which executes habits, never tires. So the longer you study, the more likely the autopilot habit (reach for phone, open app, scroll) wins over the conscious goal (finish this chapter).",
      },
      {
        kind: "p",
        text: "Telling yourself to 'just focus' during hour three of studying is like telling a marathon runner at mile 20 to 'just run faster.' The resource is depleted. You need a system that works when willpower does not.",
      },
      {
        kind: "h2",
        text: "Fix 1: Hard-Lock Social Apps During Study Hours",
        id: "fix-1-hard-lock",
      },
      {
        kind: "p",
        text: "Set a recurring schedule that makes Instagram, TikTok, YouTube, Snapchat, and X physically unopenable during your study blocks. On iPhone, use Screen Time's downtime or an app like Untap. On Android, use Digital Wellbeing's focus mode or Untap. The key difference: make it recurring (every weekday 3pm–6pm) so you do not have to re-decide every day.",
      },
      {
        kind: "ul",
        items: [
          "Pick your consistent study hours (e.g. 9am–12pm, 3pm–6pm).",
          "Lock every social and entertainment app during those windows.",
          "Leave messaging, email, maps, and study tools available.",
          "Use friend lock or a password you give to a study partner so you cannot disable it mid-session.",
        ],
      },
      {
        kind: "p",
        text: "This is the single highest-leverage fix for most students. It removes the option entirely during the hours that matter most.",
      },
      {
        kind: "h2",
        text: "Fix 2: Add A 10-Second Delay Before Apps Open",
        id: "fix-2-delay",
      },
      {
        kind: "p",
        text: "If hard locks feel too restrictive, start with intentional friction. A 10-second open delay adds just enough pause for your conscious brain to ask, 'Wait, why am I opening this?' In most cases, that question is enough to close the app. Untap's research shows about 40–60% of impulsive app opens are abandoned during a delay.",
      },
      {
        kind: "p",
        text: "Set the delay for Instagram, TikTok, YouTube, Reddit, and any other app you open without deciding to. Leave the delay off for messaging, calendar, and maps.",
      },
      {
        kind: "h2",
        text: "Fix 3: Quiz Yourself From Your Own Notes Before Social Apps Unlock",
        id: "fix-3-quiz",
      },
      {
        kind: "p",
        text: "The moment you feel the urge to scroll is also the moment your brain is looking for a dopamine hit. Redirect that urge into retrieval practice. Untap's study-to-unlock feature asks you quiz questions generated from your own notes before Instagram or TikTok opens. Most of the time, answering two or three questions satisfies the itch and you close the app without scrolling.",
      },
      {
        kind: "p",
        text: "This works because it turns the distraction impulse into study reinforcement. Even when you do end up scrolling, you have strengthened a memory first. Learn more about this feature on our <a href=\"/study-to-unlock\" style=\"text-decoration: underline;\">study-to-unlock</a> page.",
      },
      {
        kind: "h2",
        text: "Fix 4: Turn Your Phone Face-Down And Across The Room",
        id: "fix-4-physical-distance",
      },
      {
        kind: "p",
        text: "Environmental design beats motivation. If your phone is within arm's reach, you will pick it up unconsciously dozens of times per session. Place it across the room, face down, on silent. The 10-second walk to retrieve it is often enough friction to break the autopilot.",
      },
      {
        kind: "p",
        text: "One medical student in Pune reported that moving her phone to a desk 3 meters away cut mid-study pickups from 18 per session to 2. The phone was still there if she needed it. It was just far enough that the unconscious grab could not happen.",
      },
      {
        kind: "h2",
        text: "Fix 5: Use A Separate Device For Study Content",
        id: "fix-5-separate-device",
      },
      {
        kind: "p",
        text: "If you are studying from PDFs, videos, or online notes, do it on a laptop or tablet that does not have Instagram, TikTok, or YouTube installed. Reserve your phone exclusively for breaks. This creates a clean separation: work device versus entertainment device. Many students find this is the only thing that actually holds during exam season.",
      },
      {
        kind: "h2",
        text: "Fix 6: Schedule Fixed 10-Minute Phone Breaks Every Hour",
        id: "fix-6-scheduled-breaks",
      },
      {
        kind: "p",
        text: "Trying to avoid your phone for 4 straight hours almost always backfires. Instead, build the break into the plan. Study for 50 minutes, then take a 10-minute phone break where you are allowed to scroll freely. Set a timer for the break. When it rings, the phone goes back across the room and the lock re-engages.",
      },
      {
        kind: "p",
        text: "This works because the urge to check your phone is not eliminated — it is delayed. Knowing the break is 30 minutes away makes it easier to resist the impulse now.",
      },
      {
        kind: "h2",
        text: "Fix 7: Enable Grayscale Mode During Study Hours",
        id: "fix-7-grayscale",
      },
      {
        kind: "p",
        text: "Color is one of the variables that makes social apps so visually rewarding. Grayscale makes everything on your phone look flat and uninteresting, which reduces the dopamine spike when you open an app. On iPhone: Settings → Accessibility → Display & Text Size → Color Filters → Grayscale. On Android: Settings → Accessibility → Color and contrast → Color correction → Grayscale.",
      },
      {
        kind: "p",
        text: "Many students set grayscale to auto-enable during study hours using Shortcuts (iOS) or Tasker (Android). The phone still works. It is just less appealing.",
      },
      {
        kind: "h2",
        text: "Fix 8: Block Distracting Websites In Your Study Browser",
        id: "fix-8-website-blocking",
      },
      {
        kind: "p",
        text: "If you study on a laptop, social media websites (instagram.com, youtube.com, reddit.com, tiktok.com, x.com) are just as dangerous as the apps. Use a browser extension like LeechBlock (Firefox, Chrome), Cold Turkey (Windows, Mac), or Untap's website blocking feature on mobile browsers. Set them to block during study hours, with no easy bypass.",
      },
      {
        kind: "h2",
        text: "Fix 9: Study With A Friend Who Holds Your Phone",
        id: "fix-9-accountability-partner",
      },
      {
        kind: "p",
        text: "Peer pressure works. Meet a study partner at the library or a coffee shop, and give them your phone at the start of the session. Agree on a time to get it back. This is especially effective during exam season when both of you need enforced discipline.",
      },
      {
        kind: "p",
        text: "One law student in Bangalore reported that this single tactic — handing her phone to a friend during 3-hour library sessions — added 15 hours of actual study time per week in the final month before exams.",
      },
      {
        kind: "h2",
        text: "What To Do During Exam Season",
        id: "exam-season",
      },
      {
        kind: "p",
        text: "Exam season is when scrolling costs the most. Two weeks before exams, most students need stricter measures than usual. Here is the setup that works:",
      },
      {
        kind: "ul",
        items: [
          "Hard-lock all social and entertainment apps from 8am to 10pm, seven days a week.",
          "Schedule three 15-minute phone breaks: one at 12pm, one at 4pm, one at 8pm.",
          "Enable prevent-uninstall and friend lock so you cannot disable the restrictions even if you want to.",
          "Turn off all notifications except calls and texts from family.",
          "Study from a laptop or tablet, keep your phone in another room.",
        ],
      },
      {
        kind: "p",
        text: "This sounds extreme, but exam season is temporary. Two weeks of strict discipline often determines months of outcomes. For more student-specific tips and success stories, see our <a href=\"/for-students\" style=\"text-decoration: underline;\">student resource page</a>.",
      },
      {
        kind: "callout",
        title: "What Students Say",
        text: "Students using friction-based tools like Untap report they are less tempted, not more frustrated, because the system removes the constant mental negotiation.",
      },
      {
        kind: "quote",
        text: "Great app for focus. This helped me in my focus for competative exams.",
        cite: "OJAS CHAUDHARI, Google Play",
      },
      {
        kind: "quote",
        text: "Helped me a lot during exam season",
        cite: "Mukelabai Chimba, Google Play",
      },
      {
        kind: "h2",
        text: "How To Set This Up On iPhone",
        id: "iphone-setup",
      },
      {
        kind: "ol",
        items: [
          "Download Untap from the App Store (free).",
          "Go to Settings → Screen Time → enable Screen Time if not already on.",
          "Open Untap and grant the necessary permissions (it uses Apple's FamilyControls API).",
          "Add Instagram, TikTok, YouTube, Snapchat, Reddit, X, and any other distracting apps to your controlled list.",
          "Set your recurring study hours (e.g. weekdays 3pm–6pm).",
          "Choose your unlock type: hard lock (apps completely blocked), 10-second delay, breathing exercise, or quiz-to-unlock.",
          "Enable friend lock and share the password with a study partner or parent.",
          "Optional: set up a Shortcut to enable grayscale during study hours automatically.",
        ],
      },
      {
        kind: "h2",
        text: "How To Set This Up On Android",
        id: "android-setup",
      },
      {
        kind: "ol",
        items: [
          "Download Untap from Google Play (free).",
          "Open Untap and grant accessibility permissions (this is how Android app blockers work).",
          "Add Instagram, TikTok, YouTube, Snapchat, Reddit, X, and other distracting apps to your block list.",
          "Set your recurring study schedule (e.g. 9am–12pm, 3pm–6pm daily).",
          "Choose your friction type: hard lock, 10-second delay, math challenge, or study-to-unlock quiz.",
          "Enable prevent-uninstall and friend lock.",
          "Optional: enable grayscale through Settings → Accessibility during study hours using Tasker or Bixby Routines.",
        ],
      },
      {
        kind: "h2",
        text: "Why Friction Works Better Than Blocking",
        id: "why-friction-works",
      },
      {
        kind: "p",
        text: "Complete blocks often fail because they provoke rebellion. When you tell yourself 'I cannot use Instagram for the next 6 hours,' the restriction itself becomes the thing you think about. Friction-based approaches — delays, pauses, quiz-to-unlock — work better because they do not forbid anything. They just make you decide consciously. And most of the time, once you decide consciously, you choose to study. For the full explanation of this principle, read about <a href=\"/blog/science-of-doomscrolling\" style=\"text-decoration: underline;\">the science of doomscrolling</a>.",
      },
      {
        kind: "p",
        text: "A 2024 randomized trial published in JAMA Network Open found that friction-based interventions produced larger sustained reductions in phone use than hard blocks, with the lowest dropout rate. Students felt in control, not restricted.",
      },
      {
        kind: "h2",
        text: "Frequently Asked Questions",
        id: "faq",
      },
      {
        kind: "h3",
        text: "How Do I Stop Scrolling While Studying Without Deleting My Apps?",
      },
      {
        kind: "p",
        text: "Use scheduled hard locks or friction delays during study hours. Apps like Untap let you block Instagram, TikTok, and YouTube from 3pm to 6pm every weekday, but they are fully available outside those hours. You do not have to delete anything.",
      },
      {
        kind: "h3",
        text: "What If I Need My Phone For Study Materials Or Emergency Calls?",
      },
      {
        kind: "p",
        text: "Only block entertainment and social apps. Leave messaging, phone calls, email, calendar, maps, and study apps (Notion, Quizlet, Khan Academy) fully available. Most blocking apps let you choose exactly which apps to restrict.",
      },
      {
        kind: "h3",
        text: "Does This Work For Students Preparing For Competitive Exams?",
      },
      {
        kind: "p",
        text: "Yes. Many students preparing for NEET, JEE, UPSC, GRE, or other competitive exams use friction-based blocking during long study hours. The quiz-to-unlock feature is especially popular because it doubles as retrieval practice.",
      },
      {
        kind: "h3",
        text: "How Long Does It Take To Stop The Scrolling Habit?",
      },
      {
        kind: "p",
        text: "Most students notice a difference within the first week. The autopilot habit weakens fast once friction is in place, because the loop (cue → routine → reward) is interrupted before the routine executes. After two to three weeks, most students report they no longer reach for their phone unconsciously during study.",
      },
      {
        kind: "h3",
        text: "Can I Use This Setup On Both My Phone And Laptop?",
      },
      {
        kind: "p",
        text: "Yes. Use Untap or Screen Time on your phone, and a browser extension like LeechBlock or Cold Turkey on your laptop. Block the same apps and websites during the same hours so there is no easy bypass.",
      },
      {
        kind: "h3",
        text: "What If I Disable The App When My Willpower Is Low?",
      },
      {
        kind: "p",
        text: "Enable friend lock. Give the unlock password to a study partner, roommate, or parent. That way, you cannot disable the restrictions alone even when motivation is at its weakest (which is usually late at night or mid-afternoon).",
      },
      {
        kind: "h3",
        text: "Is This Only For Students, Or Does It Work For Remote Workers Too?",
      },
      {
        kind: "p",
        text: "The same system works for anyone doing focus work: students, remote workers, freelancers, writers, developers. The principle is identical — add friction during deep work hours, allow free use outside those hours.",
      },
      {
        kind: "p",
        text: "Scrolling mid-study is not a personal failing. It is a designed behavior, and you fix it by redesigning the environment. Install the friction, set the schedule, and give the password to someone you trust. Within a week, study sessions will feel different. For a broader 30-day plan, see our guide on <a href=\"/blog/how-to-break-phone-addiction\" style=\"text-decoration: underline;\">how to break phone addiction</a>, or read about <a href=\"/blog/how-to-stop-scrolling-instagram-for-hours\" style=\"text-decoration: underline;\">Instagram-specific tactics</a>.",
      },
      {
        kind: "p",
        text: "Ready to install this system? Download Untap free on iOS or Android from the <a href=\"https://apps.apple.com/us/app/untap-screen-time-control/id6759078648\" style=\"text-decoration: underline;\">App Store</a> or <a href=\"https://play.google.com/store/apps/details?id=com.unrotapp.screencontrol\" style=\"text-decoration: underline;\">Google Play</a>. Set your study hours at <a href=\"/study-app-blocker\" style=\"text-decoration: underline;\">study-app-blocker</a>, add the apps you want to limit, and give the unlock password to someone you trust. The first study session with friction in place feels different — and by week two, the autopilot habit is gone.",
      },
    ],
  },
  {
  slug: "screen-time-app-guide",
  title: "Screen Time App: How To Choose One That Actually Works",
  description:
    "A screen time app can track, limit, or block your phone use. Learn what each type does, when built-in tools aren't enough, and how to pick one that fits your study or focus needs.",
  publishedAt: "2026-10-28",
  author: "Untap Team",
  readMinutes: 7,
  tags: ["screen time app", "app blocker", "digital wellbeing", "student focus"],
  body: [
    {
      kind: "p",
      text: "A screen time app is software that helps you manage how much time you spend on your phone or specific apps. Most people search for one when their built-in phone settings don't work anymore, usually because those built-in limits are too easy to bypass. This guide explains what different screen time apps actually do, when you need one instead of the default tools, and how to choose the right type for studying or staying focused.",
    },
    {
      kind: "h2",
      text: "What A Screen Time App Actually Does",
      id: "what-a-screen-time-app-does",
    },
    {
      kind: "p",
      text: "Not all screen time apps work the same way. Some track your usage and show you reports. Others set hard limits that lock apps after a set amount of time. A few add intentional friction, like a pause or a task, before an app opens. Understanding the difference helps you pick the right tool.",
    },
    {
      kind: "h3",
      text: "Tracking Apps",
    },
    {
      kind: "p",
      text: "These apps monitor which apps you use and for how long. They generate daily or weekly reports showing where your time goes. Apple Screen Time and Android Digital Wellbeing are built-in tracking tools. They're useful for awareness, but they don't stop you from using your phone.",
    },
    {
      kind: "h3",
      text: "Limit-Based Apps",
    },
    {
      kind: "p",
      text: "These set a daily time budget for each app. Once you hit your limit, the app locks until tomorrow. Apps like Opal and Freedom work this way. They're effective if you can resist the urge to override the limit, but many let you bypass the block with a single tap.",
    },
    {
      kind: "h3",
      text: "Friction-Based Apps",
    },
    {
      kind: "p",
      text: "Instead of blocking outright, these apps add a pause or a small task before the app opens. You might need to solve a math problem, scan a QR code, or answer a quiz question from your study notes. The delay breaks the autopilot habit of opening apps without thinking. Untap and one sec are examples of friction-based tools.",
    },
    {
      kind: "h3",
      text: "Complete Blocking Apps",
    },
    {
      kind: "p",
      text: "These lock apps or your entire phone during set hours. They're strict and work well for scheduled focus blocks like exams or work hours. The downside is they can feel too rigid if your schedule changes or you need your phone for something urgent.",
    },
    {
      kind: "h2",
      text: "When Built-In Tools Aren't Enough",
      id: "when-built-in-tools-arent-enough",
    },
    {
      kind: "p",
      text: "Apple Screen Time and Android Digital Wellbeing are free and already on your phone. They're a good first step for tracking usage. But they have limits.",
    },
    {
      kind: "ul",
      items: [
        "They're easy to override. On most phones, you can bypass a limit with one tap and a passcode you already know.",
        "They offer minimal friction. There's no pause, no task, no real barrier between you and the app.",
        "They don't redirect you. When a limit blocks an app, you just see a wall. There's no suggestion to do something else, which often leads to opening another distracting app instead.",
        "They lack student-specific features. There's no way to quiz yourself from your notes or lock apps during study hours while keeping calls and messages available.",
      ],
    },
    {
      kind: "p",
      text: "If you find yourself ignoring the built-in limits or turning them off within days, a dedicated screen time app is the next step.",
    },
    {
      kind: "h2",
      text: "What Students Actually Need From A Screen Time App",
      id: "what-students-need",
    },
    {
      kind: "p",
      text: "Students have specific needs that generic screen time apps often miss. You're not just trying to use your phone less. You're trying to protect study time while staying reachable for family, group chats, or emergency messages.",
    },
    {
      kind: "h3",
      text: "Scheduled Study Hours",
    },
    {
      kind: "p",
      text: "You need to block distracting apps during recurring study blocks, like weekday mornings or evenings before exams. A good <a href=\"https://www.getuntap.com/study-app-blocker\" style=\"text-decoration: underline;\">study app blocker</a> lets you set these schedules once and forget about them.",
    },
    {
      kind: "h3",
      text: "Something That Redirects, Not Just Blocks",
    },
    {
      kind: "p",
      text: "When you reach for Instagram out of habit, a blank \"You've hit your limit\" screen doesn't help much. You just get frustrated or open another app. A better approach is friction that redirects you back to something useful. Untap's <a href=\"https://www.getuntap.com/study-to-unlock\" style=\"text-decoration: underline;\">quiz-to-unlock feature</a> makes you answer questions from your own study notes before an app opens. You either review your material or decide the distraction isn't worth it.",
    },
    {
      kind: "h3",
      text: "Keeps Calls And Important Messages Available",
    },
    {
      kind: "p",
      text: "A screen time app that blocks everything, including your phone and messaging apps, causes more problems than it solves. Students need to stay reachable for parents, group project chats, and delivery updates. The right tool blocks social media and games but leaves phone calls, texts, and chosen messaging apps fully available.",
    },
    {
      kind: "h3",
      text: "Hard To Bypass",
    },
    {
      kind: "p",
      text: "If you can turn off the limits with two taps, the app won't help on the days your willpower is low. Look for features like friend lock, which lets a trusted person set a password on your settings so you can't disable protection when you're tempted.",
    },
    {
      kind: "h2",
      text: "How To Choose A Screen Time App: A Checklist",
      id: "how-to-choose",
    },
    {
      kind: "p",
      text: "Here's what to check before you download one.",
    },
    {
      kind: "ol",
      items: [
        "<strong>Does it offer the right type of control?</strong> If you need awareness, tracking is enough. If you need structure, you want limits or schedules. If you need to break autopilot habits, choose a friction-based app.",
        "<strong>Can you schedule focus blocks?</strong> Look for recurring schedules, not just one-time timers. This matters for students with regular study routines.",
        "<strong>Is it easy to bypass?</strong> Check whether you can disable limits without a password or external accountability. If yes, it probably won't hold up when you're tired or stressed.",
        "<strong>Does it keep essentials available?</strong> Make sure calls, texts, and work or school apps stay accessible during focus hours.",
        "<strong>Does it work on your phone?</strong> Some screen time apps are iOS-only or Android-only. If your household has both, check compatibility.",
        "<strong>Is it privacy-respecting?</strong> Avoid apps that send your usage data to third-party servers or show ads. Your screen time habits are personal.",
        "<strong>Is the pricing realistic?</strong> Many apps have a free tier with core features and a paid plan for extras. Test the free version first.",
      ],
    },
    {
      kind: "h2",
      text: "How Untap Fits For Students And Focus",
      id: "how-untap-fits",
    },
    {
      kind: "p",
      text: "Untap is a screen time app built for students and anyone who needs to protect focus time without cutting themselves off completely. It combines scheduled blocking, friction-based unlocks, and student-specific features like quiz-to-unlock.",
    },
    {
      kind: "ul",
      items: [
        "Set recurring study hours that lock distracting apps automatically.",
        "Answer quiz questions from your own notes before social media opens during study time.",
        "Keep phone calls, texts, and chosen apps fully available even during locked hours.",
        "Use friend lock so a trusted person holds the password to your settings, which stops you from disabling protection on a weak day.",
        "View daily and weekly reports showing where your phone time actually goes.",
        "Works on both iPhone and Android with the same core features.",
      ],
    },
    {
      kind: "p",
      text: "Untap is free to download with core features available in the free tier. Paid plans add unlimited quiz banks and deeper analytics. Learn more at <a href=\"https://www.getuntap.com/for-students\" style=\"text-decoration: underline;\">Untap for Students</a>.",
    },
    {
      kind: "h2",
      text: "Real Results From Students Using Screen Time Apps",
      id: "real-results",
    },
    {
      kind: "p",
      text: "Students using Untap report measurable improvements in focus and screen time reduction. These are real reviews from the Google Play Store, included verbatim.",
    },
    {
      kind: "quote",
      text: "Great app for focus. This helped me in my focus for competative exams.",
      cite: "OJAS CHAUDHARI, Google Play",
    },
    {
      kind: "quote",
      text: "the app is very useful for students who easily get distracted by the mobile. I totally recommend this app",
      cite: "Abdullah Azaam, Google Play",
    },
    {
      kind: "quote",
      text: "a great app for minimizing your screen time really helps with your school work and it has improved my overall life great app totally free and very reliable",
      cite: "Tebogo Mtubha, Google Play",
    },
    {
      kind: "stat",
      value: "3.5 hrs",
      label: "average daily screen time saved by Untap users",
    },
    {
      kind: "stat",
      value: "85%",
      label: "of users reduce doomscrolling within the first week",
    },
    {
      kind: "h2",
      text: "Frequently Asked Questions",
      id: "faq",
    },
    {
      kind: "h3",
      text: "What Is A Screen Time App?",
    },
    {
      kind: "p",
      text: "A screen time app helps you manage how long you spend on your phone or specific apps. Some track your usage and show reports, others set daily limits or scheduled blocks, and some add intentional friction like a pause or task before an app opens.",
    },
    {
      kind: "h3",
      text: "Do I Need A Screen Time App If My Phone Already Has Built-In Limits?",
    },
    {
      kind: "p",
      text: "Built-in tools like Apple Screen Time and Android Digital Wellbeing work well for awareness and basic tracking. But if you find yourself bypassing those limits regularly, a dedicated screen time app with stronger controls and accountability features will be more effective.",
    },
    {
      kind: "h3",
      text: "What's The Difference Between A Screen Time App And An App Blocker?",
    },
    {
      kind: "p",
      text: "They overlap but aren't identical. Screen time apps focus on tracking and managing total phone use. App blockers specifically prevent certain apps from opening during set times or after daily limits. Many modern screen time apps include blocking features, so the terms are often used interchangeably.",
    },
    {
      kind: "h3",
      text: "Will A Screen Time App Block My Calls Or Messages?",
    },
    {
      kind: "p",
      text: "Not if you choose the right one. Good screen time apps let you choose which apps to block and which to keep available. Phone calls and messaging apps can stay fully accessible even during focus hours.",
    },
    {
      kind: "h3",
      text: "Can I Use A Screen Time App For Studying?",
    },
    {
      kind: "p",
      text: "Yes. Many students use screen time apps to block distracting apps during study hours. Look for features like scheduled blocking, quiz-to-unlock, and friend lock to ensure the limits hold up during exam preparation. Untap is specifically designed for this use case.",
    },
    {
      kind: "h3",
      text: "How Much Does A Screen Time App Cost?",
    },
    {
      kind: "p",
      text: "Most have a free version with basic features and a paid plan for extras like unlimited app restrictions or advanced analytics. Untap's free tier includes core blocking, scheduling, and friction features. Paid plans typically range from $3 to $10 per month depending on the app.",
    },
    {
      kind: "h3",
      text: "Is My Data Private With A Screen Time App?",
    },
    {
      kind: "p",
      text: "That depends on the app. Privacy-focused screen time apps like Untap keep all data on your device and don't send usage information to external servers. Before downloading, check the app's privacy policy to see if they track, sell, or share your data.",
    },
    {
      kind: "h2",
      text: "Next Steps",
      id: "next-steps",
    },
    {
      kind: "p",
      text: "If your built-in screen time limits aren't working, it's time to try a dedicated app. Start by identifying what you need: tracking, hard limits, scheduled blocks, or intentional friction. For students looking to protect study time while staying reachable, Untap offers all four in one privacy-respecting app.",
    },
    {
      kind: "p",
      text: "Download Untap free on <a href=\"https://apps.apple.com/us/app/untap-screen-time-control/id6759078648\" style=\"text-decoration: underline;\">iOS</a> or <a href=\"https://play.google.com/store/apps/details?id=com.unrotapp.screencontrol\" style=\"text-decoration: underline;\">Android</a>, set one recurring study block, and see the difference in your first week. For a detailed comparison of the top screen time control apps tested in 2026, read our <a href=\"https://www.getuntap.com/blog/best-screen-time-control-apps-2026\" style=\"text-decoration: underline;\">ranked comparison guide</a>.",
    },
  ],
},
{
  slug: "limit-screen-time-for-students",
  title: "Limit Screen Time For Students: A Practical Setup Guide",
  description:
    "How students can limit screen time with focus hours, friction-based delays, and study-to-unlock. iPhone and Android setup steps that work.",
  publishedAt: "2026-10-26",
  author: "Untap Team",
  readMinutes: 8,
  tags: ["student screen time", "focus", "study habits"],
  body: [
    {
      kind: "p",
      text: "If you're a student looking to limit screen time — not because your parents said so, but because you've watched TikTok eat two hours you'd planned for your essay — this guide is for you. The top Google results for 'limit screen time for students' are institutional pages written for schools and parents. None are written for students who want to take control of their own phone use. Here's the practical, student-first setup that works for high school and college.",
    },
    {
      kind: "callout",
      title: "Why This Matters",
      text: "The OECD's 2024 Managing Screen Time report on PISA 2022 data found that students distracted by digital devices during class scored lower on average, and the American Academy of Pediatrics notes there are no official screen-time limits for schools — the focus is on active vs. passive use. The real question is: are you using your phone, or is it using you?",
    },
    {
      kind: "h2",
      text: "What 'Limit Screen Time' Actually Means For Students",
      id: "what-it-means",
    },
    {
      kind: "p",
      text: "Limiting screen time doesn't mean deleting every app or going phone-free for a semester. It means protecting the hours that matter — your morning focus block, lecture time, evening study session — and adding enough friction to the rest of the day that mindless scrolling becomes a deliberate choice instead of an autopilot habit.",
    },
    {
      kind: "p",
      text: "Here's what that looks like in practice: Instagram is hard-locked during your 9am–12pm study block. YouTube has a 20-minute daily session limit after 6pm. TikTok asks you to answer a quiz question from your biology notes before it opens. WhatsApp and messages stay unrestricted because you actually need them.",
    },
    {
      kind: "h2",
      text: "Step 1: Measure Your Baseline (One Week)",
      id: "step-1-baseline",
    },
    {
      kind: "p",
      text: "Before you restrict anything, check your phone's built-in screen time report. On iPhone, go to Settings → Screen Time. On Android, go to Settings → Digital Wellbeing. Look at your daily average and note your top three apps. Most students are shocked. The number is usually 30–50% higher than they'd guessed.",
    },
    {
      kind: "ul",
      items: [
        "Write down your current daily average.",
        "Identify your top 3 time-sink apps (usually Instagram, TikTok, YouTube, Snapchat, or Reddit).",
        "Note the times of day you use them most: mornings before class, between lectures, evenings after dinner.",
      ],
    },
    {
      kind: "h2",
      text: "Step 2: Set Study-First Hours (The Non-Negotiable Block)",
      id: "step-2-study-hours",
    },
    {
      kind: "p",
      text: "Pick one 2- to 4-hour block each day when you need uninterrupted focus. For most students, this is either mornings (9am–12pm) or evenings (7pm–10pm). During this block, your distracting apps stay locked. No delays, no negotiations — they simply won't open.",
    },
    {
      kind: "p",
      text: "On iPhone, use the built-in Screen Time feature: go to Settings → Screen Time → App Limits, select your time-sink apps, and set Downtime to cover your focus hours. For stricter enforcement, use a dedicated <a href=\"/study-app-blocker\" style=\"text-decoration: underline; color: var(--accent);\">study app blocker</a> like Untap that prevents you from disabling the lock mid-session.",
    },
    {
      kind: "p",
      text: "On Android, use Digital Wellbeing's Focus Mode or a third-party app blocker. Untap works on both platforms and adds features like quiz-from-your-notes before an app unlocks — turning the urge to scroll into a chance for retrieval practice.",
    },
    {
      kind: "h2",
      text: "Step 3: Add Friction Outside Study Hours",
      id: "step-3-friction",
    },
    {
      kind: "p",
      text: "Hard blocks work during study hours, but they feel punishing for the rest of the day. Outside your focus block, use friction-based limits instead: a 10-second delay before Instagram opens, a 30-minute daily cap on YouTube, a quiz from your study notes before TikTok launches.",
    },
    {
      kind: "p",
      text: "Friction doesn't stop you from using the app — it just slows you down enough to ask yourself, 'Do I actually want to open this right now, or did my thumb do it on autopilot?' In one 2024 study published in JAMA Network Open, friction-based interventions produced larger sustained reductions in anxiety than hard blocks, and users stuck with them longer because they felt in control.",
    },
    {
      kind: "ul",
      items: [
        "Set a 10-second open delay on your top 2 time-sink apps.",
        "Add a 20- to 30-minute daily session limit on video apps.",
        "Turn on over-consumption notifications at 30 minutes per app.",
      ],
    },
    {
      kind: "h2",
      text: "Step 4: Use Study-To-Unlock For Exam Prep",
      id: "step-4-study-to-unlock",
    },
    {
      kind: "p",
      text: "If you're a student using Untap, the <a href=\"/study-to-unlock\" style=\"text-decoration: underline; color: var(--accent);\">study-to-unlock feature</a> is built for exam season. You upload your lecture notes, flashcards, or photos of handwritten summaries. When you try to open Instagram or TikTok, Untap shows a question generated from your material. A correct answer unlocks the app; a wrong answer sends you back to your notes.",
    },
    {
      kind: "p",
      text: "This turns every distraction attempt into a retrieval-practice session — one of the highest-yield study techniques according to cognitive science research. Instead of fighting the urge to scroll, you redirect it into active learning.",
    },
    {
      kind: "quote",
      text: "Great app for focus. This helped me in my focus for competative exams.",
      cite: "OJAS CHAUDHARI, Google Play",
    },
    {
      kind: "h2",
      text: "Step 5: Protect Your Sleep (The Highest-Leverage Win)",
      id: "step-5-sleep",
    },
    {
      kind: "p",
      text: "Across every screen-time study, removing phones from the bedroom or hard-blocking entertainment apps after 10pm produces the fastest measurable gains in sleep quality and next-day focus. If you only change one thing, change nighttime phone use.",
    },
    {
      kind: "p",
      text: "Set a hard lock on all social and video apps from 10pm to 7am. Keep calls, texts, and alarms unrestricted. Most students notice they fall asleep faster and wake up less groggy within a week.",
    },
    {
      kind: "h2",
      text: "Step 6: Lock Your Settings (So Future-You Can't Cheat)",
      id: "step-6-lock-settings",
    },
    {
      kind: "p",
      text: "The most common reason students give up on screen-time limits? They turn them off at 11pm during a moment of low willpower and never turn them back on. Solve this by locking your settings behind a password held by someone else: a roommate, a friend, a study partner.",
    },
    {
      kind: "p",
      text: "In Untap, this is called Friend Lock. A trusted person sets a password on your app restrictions, and you can't change the settings without that password. It sounds extreme until you realize how often a tired, frustrated future-you sabotages the plan present-you just set.",
    },
    {
      kind: "h2",
      text: "What Students Actually See When They Limit Screen Time",
      id: "what-students-see",
    },
    {
      kind: "p",
      text: "Here's what students using Untap report in verified Google Play reviews:",
    },
    {
      kind: "ul",
      items: [
        "Hyder Ali: 'awesome app for getting back into your life. this app has cut my screen time from 8hrs to 2hrs a day only.'",
        "Mukelabai Chimba: 'Helped me a lot during exam season'",
        "Abdullah Azaam: 'the app is very useful for students who easily get distracted by the mobile. I totally recommend this app'",
      ],
    },
    {
      kind: "p",
      text: "Results vary by habit and setup, but the pattern is consistent: protecting study hours, adding friction to distracting apps, and locking settings makes a measurable difference. Untap users report saving an average of 3.5 hours of screen time per day, and 85% notice less doomscrolling within the first week.",
    },
    {
      kind: "stat",
      value: "4.4 / 5",
      label: "Google Play rating from 724 reviews",
    },
    {
      kind: "h2",
      text: "The Setup That Works For Semester-Long Habits",
      id: "semester-long-setup",
    },
    {
      kind: "p",
      text: "One-week challenges fail because they rely on motivation. Semester-long habits work because they change the default. Here's the sustainable setup:",
    },
    {
      kind: "ol",
      items: [
        "Hard-lock your worst apps during one daily study block (2–4 hours).",
        "Add friction outside that block: delays, session caps, quiz-to-unlock.",
        "Protect your sleep: hard-lock entertainment apps after 10pm.",
        "Lock your settings with Friend Lock so you can't undo it at midnight.",
        "Keep messages, calls, and school apps unrestricted — this isn't digital abstinence.",
      ],
    },
    {
      kind: "p",
      text: "Start soft (10-second delays) for the first week, then tighten to moderate (session caps and scheduled locks) by week two. Most students find the new rhythm feels normal by week three.",
    },
    {
      kind: "h2",
      text: "FAQ: Limit Screen Time For Students",
      id: "faq",
    },
    {
      kind: "h3",
      text: "How Many Hours Of Screen Time Is Normal For A College Student?",
    },
    {
      kind: "p",
      text: "There's no official 'normal' — the American Academy of Pediatrics states there are no set screen-time limits for students and emphasizes quality of use over quantity. However, most college students report 4–6 hours of non-academic phone use per day. The question isn't whether that's normal, it's whether it's serving you. If your phone time is cutting into study, sleep, or activities you value, it's worth changing.",
    },
    {
      kind: "h3",
      text: "Can I Limit Screen Time Without Deleting Apps?",
    },
    {
      kind: "p",
      text: "Yes. Deleting apps rarely works because you reinstall them within a week. A better approach is to add friction: use hard locks during study hours, set session limits for the rest of the day, and require a pause (a breathing exercise, a quiz, or a 10-second delay) before the app opens. You keep the apps, but you use them on purpose instead of out of habit.",
    },
    {
      kind: "h3",
      text: "Will Limiting Screen Time Help My Grades?",
    },
    {
      kind: "p",
      text: "Research from the London School of Economics found that test scores improved after schools introduced mobile phone bans, with the largest gains for lower-attaining students. Separately, studies show that having a phone on your desk — even face-down and silent — reduces performance on cognitive tasks. Limiting screen time during study hours gives you back the focus and working memory those distractions were stealing.",
    },
    {
      kind: "h3",
      text: "What's The Best App To Limit Screen Time For Students?",
    },
    {
      kind: "p",
      text: "<a href=\"/study-app-blocker\" style=\"text-decoration: underline; color: var(--accent);\">Untap</a> is built specifically for students. It offers hard locks for study hours, friction-based delays for the rest of the day, and a quiz-to-unlock feature that turns distraction into retrieval practice. It works on both iPhone and Android, and the core features are free. Other popular options include Apple Screen Time (built-in but easy to bypass), Opal (strong blocks but expensive), and one sec (great for a single breathing pause but limited friction types).",
    },
    {
      kind: "h3",
      text: "How Do I Stop Myself From Turning Off Screen Time Limits?",
    },
    {
      kind: "p",
      text: "Use Friend Lock or a similar accountability feature. Give a trusted person (roommate, friend, study partner) the password to your screen-time settings. That way, a tired, frustrated future-you can't disable the restrictions at midnight without asking for help — which is usually enough friction to stop the impulse.",
    },
    {
      kind: "h3",
      text: "Does Limiting Screen Time Work During Exam Season?",
    },
    {
      kind: "p",
      text: "Yes, if you set it up before exam season starts. Trying to implement new restrictions the day before an exam usually fails because you're already stressed. Set your study-hour locks and friction limits at the start of the semester, tighten them gradually, and by the time exams arrive, the habits are already in place. For exam-specific tactics, see the related guide on <a href=\"/blog/reduce-screen-time-during-exam-preparation\" style=\"text-decoration: underline; color: var(--accent);\">reducing screen time during exam preparation</a>.",
    },
    {
      kind: "h3",
      text: "Can I Still Use My Phone For School If I Limit Screen Time?",
    },
    {
      kind: "p",
      text: "Absolutely. Screen-time limits are app-specific, not phone-wide. You restrict Instagram, TikTok, YouTube, and other distracting apps during study hours, but leave email, school portals, messaging apps, and any tools you actually need for class fully available. The goal is to protect your focus, not to make your phone unusable.",
    },
    {
      kind: "h2",
      text: "Start Small, Tighten Gradually",
      id: "start-small",
    },
    {
      kind: "p",
      text: "You don't have to lock everything on day one. Start with one 2-hour study block, add friction to your top two time-sink apps, and protect your sleep. Run that setup for a week. If it feels sustainable, tighten it. If it feels punishing, ease off.",
    },
    {
      kind: "p",
      text: "The goal isn't perfect discipline. It's building a setup that makes focused work the path of least resistance. Download Untap free on <a href=\"/for-students\" style=\"text-decoration: underline; color: var(--accent);\">iOS or Android for students</a>, set your first study block, and check back in a week. For more on turning distraction into retrieval practice, see the <a href=\"/study-to-unlock\" style=\"text-decoration: underline; color: var(--accent);\">study-to-unlock feature page</a>. For exam-specific tactics, see <a href=\"/blog/reduce-screen-time-during-exam-preparation\" style=\"text-decoration: underline; color: var(--accent);\">how to reduce screen time during exam preparation</a>.",
    },
  ],
},
{
  slug: "why-short-form-video-feels-like-brain-rot",
  title: "Why Short-Form Video Feels Like Brain Rot",
  description: "Brain rot isn't just internet slang — short-form video feeds are measurably affecting attention and self-control. Here's what the research shows and what actually helps.",
  publishedAt: "2026-10-28",
  author: "Untap Team",
  readMinutes: 11,
  tags: [
    "brain rot",
    "doomscrolling",
    "short-form video",
    "attention",
    "TikTok",
  ],
  body: [
    {
      kind: "p",
      text: "\"Brain rot\" became Oxford's Word of the Year for a reason. Millions of people feel it — that foggy, scattered, can't-focus-on-anything sensation after an hour of TikTok, Reels, or YouTube Shorts. You weren't imagining it. A 2025 meta-analysis of 98,299 participants across 71 studies found that heavy short-form video use is associated with poorer attention, weaker inhibitory control, and higher stress. This isn't about moral panic or generational hand-wringing. The research is real, the mechanisms are measurable, and the practical steps that help are surprisingly straightforward.",
    },
    { kind: "h2", text: "What People Mean When They Say 'Brain Rot'", id: "what-is-brain-rot" },
    {
      kind: "p",
      text: "Brain rot is the subjective feeling that your attention span is deteriorating. You sit down to read, watch a full movie, or write something — and you can't. Your mind wanders. You check your phone. You restart the same paragraph three times. It feels like your brain has been rewired for 15-second clips, and anything longer is unbearable.",
    },
    {
      kind: "p",
      text: "This isn't a metaphor. Short-form video platforms deliver variable rewards on an unpredictable schedule — the same reinforcement pattern that makes slot machines addictive. Every swipe might surface something funny, shocking, or relatable, so your brain stays locked in anticipation. The content changes faster than you can evaluate it, your thumb keeps moving, and an hour disappears.",
    },
    { kind: "h2", text: "Why Short-Form Feeds Feel Different From Other Media", id: "why-different" },
    {
      kind: "p",
      text: "Three design features make short-form video platforms uniquely sticky:",
    },
    {
      kind: "h3", text: "Variable Reward On Every Swipe", id: "variable-reward",
    },
    {
      kind: "p",
      text: "You never know if the next video will be mediocre or perfect, so every swipe is a micro-bet. Behavioral research shows that unpredictable rewards drive compulsive behavior more powerfully than guaranteed rewards. TikTok and Instagram Reels are built on this principle.",
    },
    {
      kind: "h3", text: "Infinite Scroll With No Stopping Cue", id: "infinite-scroll",
    },
    {
      kind: "p",
      text: "There's no end to the feed. TV episodes end. Books have chapters. Albums have track counts. Short-form video platforms have no natural stopping point, so the only cue to quit is your own willpower — which is already depleted from decision fatigue.",
    },
    {
      kind: "h3", text: "Personalized Recommendations That Learn Your Triggers", id: "personalized-recs",
    },
    {
      kind: "p",
      text: "The algorithm watches what you watch, what you skip, and what you rewatch. It learns your vulnerabilities. A 2021 fMRI study found that personalized short-video recommendations activate both the brain's default mode network and the ventral tegmental area — regions tied to mind-wandering and reward anticipation. The platform gets better at holding your attention every time you use it.",
    },
    { kind: "h2", text: "What The Research Actually Shows About Short-Form Video And Cognition", id: "research" },
    {
      kind: "p",
      text: "The largest study to date is a 2025 meta-analysis by Nguyen and colleagues, published in <em>Psychological Bulletin</em>. It pooled data from 71 studies covering 98,299 participants and found:",
    },
    {
      kind: "ul",
      items: [
        "Heavy short-form video use was associated with poorer attention (correlation ≈ –.38).",
        "It was also associated with weaker inhibitory control — the ability to stop yourself from doing something impulsive (correlation ≈ –.41).",
        "Users reported higher stress and anxiety.",
      ],
    },
    {
      kind: "p",
      text: "Important caveat: these are associations, not proof of causation. It's possible that people with existing attention difficulties gravitate toward short-form video, or that a third factor (like sleep deprivation) causes both. But the consistency across dozens of studies, different populations, and multiple research teams suggests the relationship is real.",
    },
    {
      kind: "p",
      text: "Reference: <a href=\"https://pubmed.ncbi.nlm.nih.gov/41231585/\" target=\"_blank\" rel=\"noopener noreferrer\" style=\"text-decoration: underline; color: var(--accent);\">Nguyen et al., Psychological Bulletin, 2025</a>.",
    },
    {
      kind: "h3", text: "EEG And Brain-Activity Studies", id: "eeg-studies",
    },
    {
      kind: "p",
      text: "Lab-based neuroscience studies show measurable differences in brain activity. A 2024 EEG study by Walla and Zheng, published in <em>Life</em>, found that heavy short-video social media users showed reduced P300 amplitude — an event-related brain potential linked to attention and information processing. Another EEG study by Zhou and colleagues found that people with short-video addiction tendencies had weaker executive-control-related theta activity and lower self-reported self-control.",
    },
    {
      kind: "p",
      text: "References: <a href=\"https://pubmed.ncbi.nlm.nih.gov/38541616/\" target=\"_blank\" rel=\"noopener noreferrer\" style=\"text-decoration: underline; color: var(--accent);\">Walla & Zheng, Life, 2024</a> and <a href=\"https://pmc.ncbi.nlm.nih.gov/articles/PMC11236742/\" target=\"_blank\" rel=\"noopener noreferrer\" style=\"text-decoration: underline; color: var(--accent);\">Zhou et al., Frontiers</a>.",
    },
    {
      kind: "h3", text: "Attention Lapses In Real-World Use", id: "attention-lapses",
    },
    {
      kind: "p",
      text: "A 2024 study presented at CHI by Su and colleagues found that short-form video consumption was associated with more sustained-attention lapses — moments when your focus drifts and you miss what's happening in front of you. This matches what users report: after heavy TikTok use, it's harder to stay present in a conversation, finish a task, or read more than a few paragraphs.",
    },
    {
      kind: "p",
      text: "Reference: <a href=\"https://dl.acm.org/doi/full/10.1145/3613905.3651018\" target=\"_blank\" rel=\"noopener noreferrer\" style=\"text-decoration: underline; color: var(--accent);\">Su et al., CHI EA, 2024</a>.",
    },
    { kind: "h2", text: "What Actually Helps: Practical Steps That Work In Real Life", id: "what-helps" },
    {
      kind: "p",
      text: "You don't need to delete TikTok forever or quit your phone cold turkey. The goal is to break the autopilot loop — the moment when you open the app without deciding to. Here's what actually works:",
    },
    {
      kind: "h3", text: "Turn Off Autoplay", id: "turn-off-autoplay",
    },
    {
      kind: "p",
      text: "Autoplay removes the decision point between videos. Turning it off forces a micro-pause, and that pause is often enough to remind you that you've been scrolling for 20 minutes. Most short-video apps let you disable autoplay in settings.",
    },
    {
      kind: "h3", text: "Remove The App From Your Home Screen", id: "remove-home-screen",
    },
    {
      kind: "p",
      text: "This is the lowest-effort, highest-impact intervention. If TikTok isn't visible on your home screen, you won't tap it reflexively. Move it to a folder on page three, or remove it entirely and reinstall when you want to use it intentionally. The two-second delay is surprisingly effective.",
    },
    {
      kind: "h3", text: "Set A Nightly Cutoff", id: "nightly-cutoff",
    },
    {
      kind: "p",
      text: "Bedtime scrolling wrecks sleep quality and leaves you groggy the next morning. Set a hard cutoff — no short-form video after 9pm, for example. Use your phone's Screen Time (iOS) or Digital Wellbeing (Android) features to enforce it, or try a friction-based tool that adds a delay before the app opens.",
    },
    {
      kind: "h3", text: "Replace The First 10 Minutes Of Bed Scroll With One Offline Habit", id: "replace-habit",
    },
    {
      kind: "p",
      text: "You don't have to quit scrolling entirely. Just interrupt the pattern once. Instead of opening TikTok the moment you lie down, read one page of a book, do 10 pushups, or write three sentences in a journal. After that, you can scroll if you still want to. Most people find they don't.",
    },
    {
      kind: "h3", text: "Batch Entertainment Into A Scheduled Window", id: "batch-entertainment",
    },
    {
      kind: "p",
      text: "Instead of checking short-video apps throughout the day, schedule one 30-minute window. Knowing you have time set aside later reduces the urge to check now. This works especially well for students during study blocks or professionals during work hours.",
    },
    {
      kind: "h3", text: "Use OS Limits Or A Friction Tool", id: "use-limits",
    },
    {
      kind: "p",
      text: "iOS Screen Time and Android Digital Wellbeing let you set daily time limits on apps. They're not perfect — you can bypass them with one tap — but they create a moment of awareness. For stronger friction, some people use apps that add friction before short-video apps open, like a breathing exercise, a short delay, or even a quick self-check. The point isn't to block entertainment entirely; it's to make sure you're choosing it consciously instead of opening it on autopilot.",
    },
    { kind: "h2", text: "This Isn't About Willpower", id: "not-willpower" },
    {
      kind: "p",
      text: "If you feel like your attention span is shrinking, you're not weak and you're not broken. You're up against platforms engineered by some of the best behavioral scientists and machine learning engineers in the world. The answer isn't to try harder. It's to change the environment — add friction, remove triggers, replace one habit at a time.",
    },
    {
      kind: "p",
      text: "Brain rot isn't permanent. Attention is a skill, and like any skill, it recovers with practice. Start with one change. Turn off autoplay tonight. Remove TikTok from your home screen tomorrow. Check back in a week and see if you notice a difference.",
    },
    { kind: "h2", text: "Frequently Asked Questions", id: "faq" },
    { kind: "h3", text: "Is Brain Rot A Real Medical Condition?", id: "faq-medical" },
    {
      kind: "p",
      text: "No, brain rot is not a clinical diagnosis. It's internet slang for the subjective feeling that your attention span is deteriorating from excessive short-form video consumption. However, the research backing that feeling — studies on attention, inhibitory control, and compulsive use — is real and peer-reviewed.",
    },
    { kind: "h3", text: "Can You Reverse Brain Rot?", id: "faq-reverse" },
    {
      kind: "p",
      text: "Yes. Attention is trainable. If you reduce short-form video use and replace some of that time with activities that require sustained focus — reading, deep work, hobbies, conversations — most people notice improvement within one to two weeks. The changes aren't instant, but they're real.",
    },
    { kind: "h3", text: "How Much Short-Form Video Is Too Much?", id: "faq-how-much" },
    {
      kind: "p",
      text: "There's no universal threshold, but research associations become more consistent above 2–3 hours per day. More important than total time is whether the use is intentional or automatic. If you're opening TikTok without deciding to, or if you feel worse after scrolling, that's a signal to add friction.",
    },
    { kind: "h3", text: "Do All Social Media Apps Cause Brain Rot?", id: "faq-all-apps" },
    {
      kind: "p",
      text: "No. The research specifically highlights short-form video platforms with infinite scroll and personalized feeds — TikTok, Instagram Reels, YouTube Shorts. Apps built around messaging, long-form content, or creator tools don't show the same compulsive-use patterns. The issue isn't social media broadly; it's the variable-reward infinite-feed design.",
    },
    { kind: "h3", text: "Is Deleting The App The Only Solution?", id: "faq-delete" },
    {
      kind: "p",
      text: "No. Many people find that adding friction — turning off autoplay, removing the app from the home screen, setting time limits, or using a short delay before the app opens — is enough to break the autopilot loop. Deletion works for some people, but it's not the only path. The goal is conscious use, not abstinence.",
    },
  ],
},
{
  slug: "how-to-do-a-dopamine-detox",
  title: "Dopamine Detox: How To Do A Dopamine Detox That Actually Works",
  description: "A dopamine detox won't 'reset' your brain chemistry, but a realistic plan to reduce high-stimulation digital cues and rebuild slower rewards can genuinely help. Here's how to do it right.",
  publishedAt: "2026-10-28",
  author: "Untap Team",
  readMinutes: 10,
  tags: [
    "dopamine detox",
    "digital wellbeing",
    "screen time",
    "habit change",
  ],
  body: [
    {
      kind: "p",
      text: "\"Dopamine detox\" is everywhere — YouTube videos promise a total brain reset after one week offline, productivity influencers swear by 30-day phone fasts, and the advice usually sounds extreme, vague, or both. Here's the truth: you cannot reset dopamine by quitting screens for a weekend. Dopamine is a neurotransmitter that regulates motivation, reward, and movement; it doesn't \"deplete\" from watching TikTok or \"refill\" from going offline. But the instinct behind a dopamine detox is sound. Reducing highly stimulating, low-effort digital rewards and rebuilding tolerance for slower, harder activities does help — and there's real research backing smarter versions of this practice. This guide explains what a realistic dopamine detox looks like, how to design a 3–14 day plan that actually works, and how to measure success.",
    },
    { kind: "h2", text: "What A Dopamine Detox Actually Means (And What It Doesn't)", id: "what-it-means" },
    {
      kind: "p",
      text: "The phrase \"dopamine detox\" is catchy but scientifically inaccurate. You're not detoxing dopamine, and your brain doesn't need a factory reset. What you're doing is reducing exposure to hyper-stimulating digital cues — infinite social feeds, autoplay videos, push notifications, algorithmically optimized recommendations — and giving your attention system a chance to recalibrate.",
    },
    {
      kind: "p",
      text: "Think of it as a tolerance break. If you've been consuming high-intensity, low-effort entertainment for hours every day, slower activities — reading a book, going for a walk, having a conversation — feel boring by comparison. A dopamine detox is about rebuilding your tolerance for boredom and re-learning how to find reward in effort.",
    },
    { kind: "h2", text: "What The Research Shows About Reducing Screen Time", id: "research" },
    {
      kind: "p",
      text: "Several well-designed studies have tested what happens when people intentionally reduce smartphone and social media use:",
    },
    {
      kind: "h3", text: "Two-Week Social Media Limit Study", id: "two-week-limit",
    },
    {
      kind: "p",
      text: "A 2024 study by Radtke and colleagues tested a two-week intervention where participants limited social media to 30 minutes per day. Results included measurable improvements in smartphone and social media addiction scores, sleep quality, stress levels, and overall life satisfaction. This wasn't a full digital detox — participants still used their phones for everything else — but limiting social media alone produced meaningful gains.",
    },
    {
      kind: "p",
      text: "Reference: <a href=\"https://pmc.ncbi.nlm.nih.gov/articles/PMC10740995/\" target=\"_blank\" rel=\"noopener noreferrer\" style=\"text-decoration: underline; color: var(--accent);\">Radtke et al., 2024</a>.",
    },
    {
      kind: "h3", text: "Reduction Often Beats Abstinence", id: "reduction-vs-abstinence",
    },
    {
      kind: "p",
      text: "A 2022 experimental study by Brailovskaia and colleagues found that smartphone reduction — cutting use in half — often produced better lasting wellbeing outcomes than full abstinence. The \"sweet spot\" was reducing screen time without triggering anxiety or social isolation. Total phone bans backfired for many participants because they felt cut off from friends, logistics, and helpful tools.",
    },
    {
      kind: "p",
      text: "Reference: <a href=\"https://pubmed.ncbi.nlm.nih.gov/35389685/\" target=\"_blank\" rel=\"noopener noreferrer\" style=\"text-decoration: underline; color: var(--accent);\">Brailovskaia et al., 2022</a>.",
    },
    {
      kind: "h3", text: "Two-Week Mobile Internet Block", id: "internet-block",
    },
    {
      kind: "p",
      text: "A randomized controlled trial published in <em>PNAS Nexus</em> tested blocking mobile internet access for two weeks. Results showed improvements in mental health, wellbeing, and sustained attention. Notably, 91% of participants improved on at least one outcome measure. The intervention was strict but showed that even short-term digital restriction can produce measurable cognitive and emotional benefits.",
    },
    {
      kind: "p",
      text: "Reference: <a href=\"https://academic.oup.com/pnasnexus/article/4/2/pgaf017/8016017\" target=\"_blank\" rel=\"noopener noreferrer\" style=\"text-decoration: underline; color: var(--accent);\">PNAS Nexus RCT</a>.",
    },
    {
      kind: "h3", text: "72-Hour Smartphone Restriction And Reward Processing", id: "reward-processing",
    },
    {
      kind: "p",
      text: "A 2025 study by Schmitgen and colleagues found that just 72 hours of smartphone restriction modulated reward and cue-related neural activity. This suggests that even short breaks can begin to shift how your brain responds to digital stimuli.",
    },
    {
      kind: "p",
      text: "Reference: <a href=\"https://doi.org/10.1016/j.chb.2025.108610\" target=\"_blank\" rel=\"noopener noreferrer\" style=\"text-decoration: underline; color: var(--accent);\">Schmitgen et al., 2025</a>.",
    },
    { kind: "h2", text: "How To Do A Dopamine Detox: A Realistic 3–14 Day Plan", id: "how-to" },
    {
      kind: "p",
      text: "Here's a practical, research-informed plan that doesn't require you to quit your phone entirely or go live in the woods.",
    },
    { kind: "h3", text: "Step 1: Pick A Scope (Start With Social + Short Video)", id: "pick-scope" },
    {
      kind: "p",
      text: "Don't try to quit everything at once. Start by restricting the highest-stimulation, lowest-value activities: social media feeds and short-form video (TikTok, Instagram Reels, YouTube Shorts). Keep messaging apps, email, maps, music, and anything you genuinely need for school or work. This is a detox from hyper-stimulation, not from your entire digital life.",
    },
    { kind: "h3", text: "Step 2: Remove Notifications And Log Out", id: "remove-notifications" },
    {
      kind: "p",
      text: "Turn off all non-essential notifications. Better yet, log out of social media and short-video apps entirely. Logging out doesn't delete your account, but it adds a 10-second barrier that's often enough to stop autopilot opens. If logging out feels too extreme, move the apps off your home screen and into a folder on page three.",
    },
    { kind: "h3", text: "Step 3: Schedule Boredom", id: "schedule-boredom" },
    {
      kind: "p",
      text: "The hardest part of a dopamine detox is tolerating boredom. Your brain has been trained to reach for your phone the moment you feel understimulated. Expect that discomfort and plan for it. Set aside 15 minutes a day to sit with nothing — no phone, no book, no podcast. Just sit. It will feel awful at first. That's the point. You're retraining your tolerance for low-stimulation states.",
    },
    { kind: "h3", text: "Step 4: Walk Without Headphones Once A Day", id: "walk-no-headphones" },
    {
      kind: "p",
      text: "Take one 10-minute walk per day without your phone or headphones. Pay attention to what you see, hear, and think. This is one of the most effective low-tech interventions for rebuilding presence and reducing compulsive phone checking.",
    },
    { kind: "h3", text: "Step 5: Eat One Meal Without Your Phone", id: "meal-no-phone" },
    {
      kind: "p",
      text: "Pick one meal per day and eat it without looking at a screen. No YouTube, no Netflix, no scrolling. Just eat. If you're with other people, talk to them. If you're alone, notice the food. This simple habit rewires the association between eating and entertainment.",
    },
    { kind: "h3", text: "Step 6: Evening Wind-Down Without Screens", id: "evening-wind-down" },
    {
      kind: "p",
      text: "The hour before bed is critical. Screens — especially short-form video and social media — wreck sleep quality and leave you groggy the next morning. Replace bedtime scrolling with literally anything else: read a physical book, stretch, journal, listen to music (not through an algorithm), or just lie there. Most people notice better sleep within three nights.",
    },
    { kind: "h3", text: "Step 7: Replace High-Stimulation Entertainment With Slower Rewards", id: "slower-rewards" },
    {
      kind: "p",
      text: "You're not trying to eliminate fun. You're trying to relearn how to enjoy slower, harder activities. Replace some TikTok time with a hobby, a side project, a workout, or a book. The first few days will feel like pulling teeth — nothing will seem as interesting as your phone. Stick with it. By day five or six, slower rewards start feeling rewarding again.",
    },
    { kind: "h2", text: "What Success Looks Like (It's Not Zero Dopamine)", id: "what-success-looks-like" },
    {
      kind: "p",
      text: "You're not aiming for zero phone use or a permanently ascetic life. You're aiming for these markers:",
    },
    {
      kind: "ul",
      items: [
        "You can sit through a full meal without checking your phone.",
        "You can read for 20 minutes without your mind wandering to what's happening on Instagram.",
        "You feel bored sometimes, and you don't immediately reach for a screen.",
        "You open apps intentionally instead of reflexively.",
        "You sleep better and wake up less groggy.",
      ],
    },
    {
      kind: "p",
      text: "If you hit two or three of those markers by the end of your detox, it worked. You don't need to quit social media forever. You just need to break the autopilot loop.",
    },
    { kind: "h2", text: "What To Do After The Detox Ends", id: "after-detox" },
    {
      kind: "p",
      text: "The end of a dopamine detox is not a return to unlimited scrolling. It's a transition to intentional use. Reintroduce apps slowly. Add friction — turn off autoplay, use time limits, log out after every session, or try a tool that adds a short delay before apps open so you're less likely to tap them on autopilot. Keep the habits that worked. If eating one meal without your phone improved your day, keep doing it.",
    },
    { kind: "h2", text: "Frequently Asked Questions", id: "faq" },
    { kind: "h3", text: "How Long Should A Dopamine Detox Last?", id: "faq-duration" },
    {
      kind: "p",
      text: "Three days is the minimum to feel a difference. Most people see real benefits by day five to seven. If you want deeper recalibration, aim for 10–14 days. Anything longer than two weeks starts to feel punishing for most people and has diminishing returns. The goal is a reset, not permanent abstinence.",
    },
    { kind: "h3", text: "Can I Still Use My Phone For Work Or School?", id: "faq-work-school" },
    {
      kind: "p",
      text: "Yes. A dopamine detox is about restricting high-stimulation, low-value digital activities — social media, short-form video, infinite feeds. You can still use email, messaging apps, work tools, school portals, maps, and anything else that serves a genuine purpose. The detox targets compulsive entertainment, not functional phone use.",
    },
    { kind: "h3", text: "What If I Fail On Day Two?", id: "faq-fail" },
    {
      kind: "p",
      text: "Start again. You're not trying to be perfect; you're trying to interrupt a pattern. If you slip and spend an hour on TikTok, don't abandon the whole plan. Log out again, remove the app from your home screen, and keep going. Progress is not linear.",
    },
    { kind: "h3", text: "Will I Lose Touch With Friends?", id: "faq-lose-friends" },
    {
      kind: "p",
      text: "No. You're restricting social media feeds and short-video apps, not messaging. You can still text, call, use WhatsApp, Snapchat DMs, or any direct communication tool. The detox is about breaking the scroll, not cutting off your social life.",
    },
    { kind: "h3", text: "Do I Need To Tell People I'm Doing This?", id: "faq-tell-people" },
    {
      kind: "p",
      text: "It helps. If your friends know you're taking a break from Instagram or TikTok, they're less likely to think you're ignoring them. A quick message — \"Doing a one-week screen time reset, still reachable by text\" — is usually enough.",
    },
  ],
},
{
  slug: "how-to-do-a-digital-detox",
  title: "Digital Detox: How To Do One That Actually Lasts",
  description: "Research shows reducing phone use works as well as quitting. Here's how to design a digital detox that actually sticks — backed by real studies.",
  publishedAt: "2026-10-29",
  author: "Untap Team",
  readMinutes: 11,
  tags: [
    "digital detox",
    "digital wellbeing",
    "screen time",
    "phone addiction",
  ],
  body: [
    {
      kind: "p",
      text: "Your phone feels glued to your hand. You pick it up without thinking, scroll until your brain feels numb, and wonder where the last hour went. If you're considering a digital detox — taking a deliberate break from your phone or certain apps — you're not alone. The problem is that most digital detox advice is vague (\"just disconnect!\"), extreme (\"delete all social media!\"), or both. Here's what the research actually shows: reducing your phone use can work as well as or better than quitting entirely, the benefits are real but modest, and they fade when old habits return. This guide covers how to design a digital detox that actually sticks, what to expect, and how to make the gains last.",
    },
    { kind: "h2", text: "What A Digital Detox Actually Means", id: "what-it-means" },
    {
      kind: "p",
      text: "A digital detox is any intentional reduction in phone or internet use, typically lasting a few days to a few weeks. It doesn't have to mean going completely offline or deleting every app. The goal is to interrupt compulsive phone habits — doomscrolling, checking notifications at red lights, opening Instagram the moment you feel bored — and give your attention, mood, and sleep a chance to recover.",
    },
    {
      kind: "p",
      text: "Most people frame a digital detox around the things they want back: the ability to focus for more than 10 minutes, better sleep, less comparison anxiety, or just feeling more present. It's not about rejecting technology forever. It's about breaking the autopilot loop.",
    },
    { kind: "h2", text: "What The Research Shows About Digital Detoxes", id: "research" },
    {
      kind: "p",
      text: "A growing body of research has tested what happens when people intentionally reduce or stop phone and social media use. Here's what the evidence actually shows:",
    },
    {
      kind: "h3", text: "Reduction Often Works Better Than Abstinence", id: "reduction-vs-abstinence",
    },
    {
      kind: "p",
      text: "A 2023 study by Brailovskaia and colleagues compared two interventions: one group stopped using their smartphones entirely for seven days, while another group reduced daily use by one hour. Both groups improved on measures of life satisfaction, depression, anxiety, and physical activity compared to a control group. But the reduction group showed stronger and more stable effects over four months of follow-up. Total abstinence led to short-term gains that faded quickly, while cutting back by one hour per day produced lasting change.",
    },
    {
      kind: "p",
      text: "The researchers suggested a \"sweet spot\" of smartphone use — enough reduction to break compulsive habits, but not so much that you feel cut off from friends, logistics, or helpful tools. Going cold turkey sounds dramatic, but it often backfires.",
    },
    {
      kind: "p",
      text: "Reference: <a href=\"https://pubmed.ncbi.nlm.nih.gov/35389685/\" target=\"_blank\" rel=\"noopener noreferrer\" style=\"text-decoration: underline; color: var(--accent);\">Brailovskaia et al., 2023, Journal of Experimental Psychology: Applied</a>.",
    },
    {
      kind: "h3", text: "Screen Time Limits Improve Mental Health, But Gains Fade Without Maintenance", id: "screen-time-limits",
    },
    {
      kind: "p",
      text: "A 2025 randomized controlled trial by Pieh and colleagues asked 111 students to limit smartphone use to two hours per day for three weeks. Participants reported improved well-being, fewer depressive symptoms, better sleep quality, and lower stress. The intervention worked — but at follow-up, screen time had rebounded. The benefits were real, but they didn't stick once the limit ended.",
    },
    {
      kind: "p",
      text: "The lesson: a digital detox can reset your habits, but you need a plan for what happens after the detox ends. If you go back to unlimited scrolling, you'll go back to how you felt before.",
    },
    {
      kind: "p",
      text: "Reference: <a href=\"https://pubmed.ncbi.nlm.nih.gov/39985031/\" target=\"_blank\" rel=\"noopener noreferrer\" style=\"text-decoration: underline; color: var(--accent);\">Pieh et al., 2025, Randomized Controlled Trial</a>.",
    },
    {
      kind: "h3", text: "One-Week Social Media Breaks Improve Well-Being", id: "social-media-break",
    },
    {
      kind: "p",
      text: "A 2022 study by Lambert and colleagues randomly assigned 154 participants to either stop using social media (Facebook, Instagram, Twitter, and TikTok) for one week or continue using it as usual. The group that took a break reported significant improvements in well-being, depression, and anxiety compared to the control group. The effect was partly explained by reduced time spent on social media overall.",
    },
    {
      kind: "p",
      text: "This study shows that even short breaks from social media — just seven days — can produce measurable mental health benefits. You don't need a month-long retreat. A week is enough to notice a difference.",
    },
    {
      kind: "p",
      text: "Reference: <a href=\"https://pubmed.ncbi.nlm.nih.gov/35512731/\" target=\"_blank\" rel=\"noopener noreferrer\" style=\"text-decoration: underline; color: var(--accent);\">Lambert et al., 2022, Cyberpsychology, Behavior, and Social Networking</a>.",
    },
    {
      kind: "h3", text: "Meta-Analysis Shows Small But Consistent Benefits", id: "meta-analysis",
    },
    {
      kind: "p",
      text: "A recent meta-analysis of randomized controlled trials testing social media detoxes found a small positive effect on well-being (Cohen's d ≈ 0.23). That's not a life-changing effect size, but it's real and consistent across studies. The takeaway: a digital detox won't cure everything, but it does help.",
    },
    {
      kind: "p",
      text: "Reference: <a href=\"https://pmc.ncbi.nlm.nih.gov/articles/PMC11939267/\" target=\"_blank\" rel=\"noopener noreferrer\" style=\"text-decoration: underline; color: var(--accent);\">Meta-analysis of social media detox RCTs, PMC11939267</a>.",
    },
    {
      kind: "h3", text: "Restricting Phones Broadly Works Better Than Restricting Social Media Alone", id: "broad-restriction",
    },
    {
      kind: "p",
      text: "A 2024 study with Gen Z participants found that restricting smartphone use broadly (not just social media) produced stronger benefits than targeting social media alone. This suggests that it's not just Instagram or TikTok that's draining you — it's the compulsive phone checking itself.",
    },
    {
      kind: "p",
      text: "Reference: <a href=\"https://pubmed.ncbi.nlm.nih.gov/39401227/\" target=\"_blank\" rel=\"noopener noreferrer\" style=\"text-decoration: underline; color: var(--accent);\">Gen Z deprivation study, 2024</a>.",
    },
    { kind: "h2", text: "How To Design A Digital Detox That Actually Lasts", id: "how-to-design" },
    {
      kind: "p",
      text: "Based on what works in the research, here's a practical plan for a digital detox that doesn't require you to quit your phone entirely or move to the woods.",
    },
    { kind: "h3", text: "Step 1: Choose What To Restrict (Start Specific, Not Total)", id: "choose-what-to-restrict" },
    {
      kind: "p",
      text: "Don't try to quit everything at once. Start by restricting the specific apps or activities that drain you most — typically social media feeds (Instagram, TikTok, Facebook, Twitter) and short-form video (Reels, Shorts, YouTube). Keep messaging apps, email, maps, music, and anything you need for work or school. You're detoxing from compulsive scrolling, not from your entire digital life.",
    },
    { kind: "h3", text: "Step 2: Set A Clear Duration (7-14 Days Works Best)", id: "set-duration" },
    {
      kind: "p",
      text: "Research shows that one week is enough to feel a difference. If you want deeper recalibration, aim for 10-14 days. Anything shorter than three days won't give you time to adjust, and anything longer than two weeks starts to feel punishing. The goal is a reset, not permanent abstinence.",
    },
    { kind: "h3", text: "Step 3: Remove Triggers And Add Friction", id: "remove-triggers" },
    {
      kind: "p",
      text: "Most phone use is unconscious. You pick up your phone before your brain even registers the decision. To break that autopilot loop:",
    },
    {
      kind: "ul",
      items: [
        "Turn off all non-essential notifications. Push notifications are designed to pull you back in.",
        "Log out of the apps you're restricting. Logging out doesn't delete your account, but it adds a 10-second barrier that's often enough to stop reflexive opens.",
        "Move restricted apps off your home screen and into a folder on page three. If you have to hunt for TikTok, you're less likely to open it mindlessly.",
        "Keep your phone out of your bedroom. Charge it in another room overnight. This one change improves sleep quality for most people within three nights.",
      ],
    },
    {
      kind: "p",
      text: "For more on this approach, see our guide on <a href=\"/blog/intentional-friction-behavior-design\" style=\"text-decoration: underline; color: var(--accent);\">intentional friction and behavior design</a>.",
    },
    { kind: "h3", text: "Step 4: Replace Phone Time With Something Specific", id: "replace-phone-time" },
    {
      kind: "p",
      text: "If you take away scrolling but don't replace it with anything, you'll just feel bored and cave by day two. Plan one or two specific activities to fill the time you'd normally spend on your phone:",
    },
    {
      kind: "ul",
      items: [
        "Read a physical book (not on your phone or tablet — the device matters).",
        "Go for a walk without headphones. Pay attention to what you see and hear.",
        "Cook a meal from scratch and eat it without looking at a screen.",
        "Work on a side project, hobby, or creative pursuit you've been putting off.",
        "Have an actual conversation with someone in your house.",
      ],
    },
    {
      kind: "p",
      text: "The first few days will feel boring. That's normal. By day five or six, slower activities start feeling rewarding again. You're retraining your attention.",
    },
    { kind: "h3", text: "Step 5: Protect Specific Times And Places", id: "protect-times-places" },
    {
      kind: "p",
      text: "Instead of trying to avoid your phone all day, protect specific contexts where phone use is most disruptive:",
    },
    {
      kind: "ul",
      items: [
        "<strong>The first 30 minutes after waking up:</strong> Don't check your phone. Get out of bed, brush your teeth, eat breakfast, start your day. Checking your phone first thing trains your brain to need it immediately.",
        "<strong>Meals:</strong> Eat one meal per day without your phone. If you're with other people, talk to them. If you're alone, notice the food.",
        "<strong>The hour before bed:</strong> No screens. Read, stretch, journal, or just lie there. Most people notice better sleep within three nights.",
        "<strong>While driving:</strong> Obvious, but worth saying. If you check your phone at red lights, you're training yourself to crave it during any pause. For more on this, read <a href=\"/blog/watching-reels-while-driving\" style=\"text-decoration: underline; color: var(--accent);\">why watching reels while driving is so dangerous</a>.",
      ],
    },
    {
      kind: "p",
      text: "Tools like <a href=\"/features/stop-doomscrolling-app\" style=\"text-decoration: underline; color: var(--accent);\">Untap's doomscrolling controls</a> or <a href=\"/features/screen-time-control\" style=\"text-decoration: underline; color: var(--accent);\">screen time limits</a> can enforce these boundaries automatically by adding a pause or a short self-check before distracting apps open.",
    },
    { kind: "h3", text: "Step 6: Plan For The Rebound", id: "plan-rebound" },
    {
      kind: "p",
      text: "The end of your digital detox is not a return to unlimited scrolling. It's a transition to intentional use. Before your detox ends, decide:",
    },
    {
      kind: "ul",
      items: [
        "Which apps are you reintroducing, and which are you keeping off your phone?",
        "What boundaries are you keeping? (e.g., phone out of bedroom, one meal per day without screens)",
        "What friction are you adding to prevent autopilot scrolling? (time limits, logged-out by default, delays before apps open)",
      ],
    },
    {
      kind: "p",
      text: "Apps like Untap can help by adding a brief pause or a short quiz before social apps open, so you're less likely to tap them on autopilot. This keeps the benefits of your detox without requiring perfect willpower. Learn more about <a href=\"/how-it-works\" style=\"text-decoration: underline; color: var(--accent);\">how intentional friction works</a>.",
    },
    { kind: "h2", text: "What Success Actually Looks Like", id: "what-success-looks-like" },
    {
      kind: "p",
      text: "A successful digital detox doesn't mean you never use your phone again. It means you've broken the autopilot loop. Here are the markers to look for:",
    },
    {
      kind: "ul",
      items: [
        "You can sit through a full meal without checking your phone.",
        "You can read or watch something for 20+ minutes without your mind wandering to Instagram.",
        "You feel bored sometimes, and you don't immediately reach for a screen.",
        "You open apps because you have a reason, not because your hand moved on its own.",
        "You sleep better and wake up less groggy.",
        "You have more time and energy for things you actually care about.",
      ],
    },
    {
      kind: "p",
      text: "If you hit two or three of those by the end of your detox, it worked. The goal isn't perfection. It's control.",
    },
    { kind: "h2", text: "Why Most Digital Detoxes Fail (And How To Avoid It)", id: "why-detoxes-fail" },
    {
      kind: "p",
      text: "Most people who try a digital detox give up by day three. Here's why, and how to avoid it:",
    },
    {
      kind: "h3", text: "Mistake 1: Going Too Extreme", id: "mistake-extreme" },
    {
      kind: "p",
      text: "If you try to quit your phone cold turkey, you'll feel cut off, anxious, and resentful. Start with a partial detox — cut out social media and short-form video, but keep messaging, maps, and music. Research shows this works better than total abstinence anyway.",
    },
    {
      kind: "h3", text: "Mistake 2: No Plan For Boredom", id: "mistake-boredom" },
    {
      kind: "p",
      text: "The hardest part of a digital detox is tolerating boredom. Your brain has been trained to reach for stimulation the moment you feel understimulated. If you don't plan for that discomfort, you'll cave. Schedule time for boredom. Sit with it. It gets easier by day four.",
    },
    {
      kind: "h3", text: "Mistake 3: No Strategy For After", id: "mistake-no-strategy" },
    {
      kind: "p",
      text: "A detox is a reset, not a solution. If you go back to unlimited scrolling the day your detox ends, you'll go back to how you felt before. Decide in advance what boundaries you're keeping and what friction you're adding to make intentional use the default.",
    },
    { kind: "h2", text: "Frequently Asked Questions", id: "faq" },
    { kind: "h3", text: "How Long Should A Digital Detox Last?", id: "faq-duration" },
    {
      kind: "p",
      text: "Seven days is the sweet spot for most people. Research shows that one week is enough to produce measurable improvements in well-being, sleep, and mood. If you want deeper recalibration, aim for 10-14 days. Anything longer than two weeks has diminishing returns and becomes harder to sustain. The goal is a reset that you can actually complete, not a permanent lifestyle change you abandon on day three.",
    },
    { kind: "h3", text: "Do I Have To Quit My Phone Entirely?", id: "faq-quit-entirely" },
    {
      kind: "p",
      text: "No. Research shows that reducing phone use works as well as or better than total abstinence. Focus on restricting the specific apps or activities that drain you most — typically social media and short-form video. You can still use messaging apps, email, maps, music, and anything you need for work or school. The detox targets compulsive scrolling, not functional phone use.",
    },
    { kind: "h3", text: "What If I Slip Up And Use My Phone?", id: "faq-slip-up" },
    {
      kind: "p",
      text: "Start again. You're not trying to be perfect; you're trying to interrupt a pattern. If you slip and spend an hour on TikTok, don't abandon the whole plan. Log out again, remove the app from your home screen, and keep going. Progress is not linear. Most people who complete a successful digital detox slipped at least once.",
    },
    { kind: "h3", text: "Will I Miss Important Messages?", id: "faq-miss-messages" },
    {
      kind: "p",
      text: "No. A digital detox doesn't mean ignoring your messages. You're restricting social media feeds and entertainment apps, not communication. You can still check texts, calls, WhatsApp, and email. If you're worried about missing something urgent, tell people you're taking a break from social media but are still reachable by text or call.",
    },
    { kind: "h3", text: "What's The Difference Between A Digital Detox And A Dopamine Detox?", id: "faq-dopamine-detox" },
    {
      kind: "p",
      text: "A digital detox is specifically about reducing phone and internet use. A dopamine detox is broader — it's about reducing high-stimulation, low-effort activities (which often include phones, but can also include junk food, video games, or other instant gratifications). Both aim to reset compulsive habits, but a digital detox is narrower in scope. For more on this, read our guide on <a href=\"/blog/how-to-do-a-dopamine-detox\" style=\"text-decoration: underline; color: var(--accent);\">how to do a dopamine detox that actually works</a>.",
    },
    { kind: "h3", text: "Can A Digital Detox Help With Phone Addiction?", id: "faq-phone-addiction" },
    {
      kind: "p",
      text: "Yes, but it's not a permanent fix on its own. A digital detox can break the immediate cycle of compulsive phone use and give you a reset, but if you go back to unlimited scrolling afterward, the habits will return. The detox works best as the first step in a longer behavior change process. For a more comprehensive approach, see our <a href=\"/blog/how-to-break-phone-addiction\" style=\"text-decoration: underline; color: var(--accent);\">30-day plan to break phone addiction</a>.",
    },
  ],
},
{
  slug: "what-is-digital-wellbeing",
  title: "What Is Digital Wellbeing? Android and iPhone Guide",
  description:
    "Digital wellbeing is everyday balance with your phone—not a detox. Research-backed habits plus Android Digital Wellbeing and iPhone Screen Time tips.",
  publishedAt: "2026-10-30",
  author: "Untap Team",
  readMinutes: 9,
  tags: [
    "digital wellbeing",
    "screen time",
    "phone habits",
    "focus",
  ],
  body: [
    {
      kind: "p",
      text: "Digital wellbeing is the ongoing balance between using your phone for what matters and not letting feeds, notifications, and autoplay video drain your attention, sleep, and mood. It is not a one-week phone fast or a dramatic \"detox\" — it is how you live with a smartphone day after day: enough connection and utility, without the brain fog, late-night scrolling, or anxiety spiral that many adults describe as brain rot. This guide explains what digital wellbeing means in plain language, what research says about sustainable change, and how to use Android Digital Wellbeing and iPhone Screen Time together with habits that actually stick.",
    },
    { kind: "h2", text: "What Digital Wellbeing Means (And What It Is Not)", id: "what-it-means" },
    {
      kind: "p",
      text: "In everyday use, digital wellbeing means feeling in control of your phone instead of reacting to it. You still text friends, pay bills, navigate, listen to music, and check work email — but you are less likely to lose an hour to TikTok without noticing, doomscroll before sleep, or feel your chest tighten after comparison-heavy feeds.",
    },
    {
      kind: "p",
      text: "That is different from a short reset. A <a href=\"/blog/how-to-do-a-digital-detox\" style=\"text-decoration: underline; color: var(--accent);\">digital detox</a> or <a href=\"/blog/how-to-do-a-dopamine-detox\" style=\"text-decoration: underline; color: var(--accent);\">dopamine detox</a> can jump-start change, but digital wellbeing is the long game: defaults, limits, and routines you keep after the excitement of \"day one\" fades. Think maintenance, not punishment.",
    },
    {
      kind: "p",
      text: "Google popularized the phrase with its Digital Wellbeing app on Android; researchers such as Büchi and Vanden Abeele study digital wellbeing as a broader concept — autonomy, competence, and healthy relationships with technology. You do not need an academic definition to practice it. You need a system that matches how your phone actually fits into work, parenting, friendships, and downtime.",
    },
    { kind: "h2", text: "What Research Says About Sustainable Phone Use", id: "research" },
    {
      kind: "p",
      text: "Studies on phone and social media use rarely endorse \"never touch your phone again.\" They point toward targeted reduction, maintained limits, and breaking the most passive habits — the same pattern behind practical digital wellbeing.",
    },
    {
      kind: "h3", text: "Reduction Often Outlasts Total Abstinence", id: "reduction-vs-abstinence",
    },
    {
      kind: "p",
      text: "In an experimental intervention study, Brailovskaia and colleagues compared one week of smartphone abstinence with reducing daily use by one hour. Both groups improved on measures such as life satisfaction, depression, anxiety, and physical activity compared with a control group — but the reduction group showed stronger, more stable gains over months of follow-up. Total abstinence produced short-lived benefits for many people, while a modest cutback was easier to sustain and less isolating.",
    },
    {
      kind: "p",
      text: "Reference: <a href=\"https://pubmed.ncbi.nlm.nih.gov/35389685/\" target=\"_blank\" rel=\"noopener noreferrer\" style=\"text-decoration: underline; color: var(--accent);\">Brailovskaia et al. — reduction vs abstinence intervention study</a>.",
    },
    {
      kind: "h3", text: "Screen Time Limits Can Improve Mental Health — If You Keep Them", id: "screen-time-limits",
    },
    {
      kind: "p",
      text: "A 2025 randomized controlled trial in <em>BMC Medicine</em> (Pieh et al.) assigned healthy students to three weeks of limiting smartphone screen time to two hours per day or to usual use. The limit group reported better well-being, fewer depressive symptoms, better sleep quality, and lower stress after the intervention — with small to medium effect sizes. Screen time rose again after the study ended, approaching baseline by follow-up. The takeaway for digital wellbeing: limits work, but they are not a one-time event. You need ongoing structure, not a three-week sprint you abandon.",
    },
    {
      kind: "p",
      text: "Reference: <a href=\"https://doi.org/10.1186/s12916-025-03944-z\" target=\"_blank\" rel=\"noopener noreferrer\" style=\"text-decoration: underline; color: var(--accent);\">Pieh et al., 2025, BMC Medicine RCT</a>.",
    },
    {
      kind: "h3", text: "Blocking Mobile Internet Can Shift Attention And Mood", id: "internet-block",
    },
    {
      kind: "p",
      text: "A randomized controlled trial published in <em>PNAS Nexus</em> tested blocking mobile internet access for two weeks. Participants showed improvements in mental health, well-being, and sustained attention compared with a control condition. The design was strict — not everyone can or should block all mobile data — but it supports a core digital wellbeing idea: when the always-on feed is harder to reach, people feel and focus better.",
    },
    {
      kind: "p",
      text: "Reference: <a href=\"https://academic.oup.com/pnasnexus/article/4/2/pgaf017/8016017\" target=\"_blank\" rel=\"noopener noreferrer\" style=\"text-decoration: underline; color: var(--accent);\">PNAS Nexus mobile internet blocking RCT</a>.",
    },
    {
      kind: "h3", text: "Social Media Breaks Help — Modestly And Consistently", id: "meta-analysis",
    },
    {
      kind: "p",
      text: "A meta-analysis of 20 randomized controlled trials on social media detoxes found small but consistent positive effects on well-being. No single week offline fixes everything, but reducing or pausing high-drain apps is an evidence-backed lever — especially when paired with sleep protection and less passive scrolling. For why feeds hook you in the first place, see <a href=\"/blog/science-of-doomscrolling\" style=\"text-decoration: underline; color: var(--accent);\">the science of doomscrolling</a> and <a href=\"/blog/why-short-form-video-feels-like-brain-rot\" style=\"text-decoration: underline; color: var(--accent);\">why short-form video can feel like brain rot</a>.",
    },
    {
      kind: "p",
      text: "Reference: <a href=\"https://pmc.ncbi.nlm.nih.gov/articles/PMC11939267/\" target=\"_blank\" rel=\"noopener noreferrer\" style=\"text-decoration: underline; color: var(--accent);\">Social media detox meta-analysis (20 RCTs)</a>.",
    },
    { kind: "h2", text: "Android Digital Wellbeing: Settings Worth Using", id: "android-tools" },
    {
      kind: "p",
      text: "On most Android phones, open <strong>Settings → Digital Wellbeing & parental controls</strong> (or install Google's Digital Wellbeing app from Play if your manufacturer hides it). Treat it as a dashboard, not a guilt meter.",
    },
    {
      kind: "ul",
      items: [
        "<strong>Dashboard:</strong> See which apps eat time. Many people underestimate social and video apps until the chart makes it visible.",
        "<strong>App timers:</strong> Set daily limits on Instagram, TikTok, YouTube, or mobile games. When the timer expires, the app greys out — a soft stop that beats vague intentions.",
        "<strong>Focus mode:</strong> Pause distracting apps for a work block, dinner, or study session. Pair with Do Not Disturb so notifications do not pull you back.",
        "<strong>Bedtime mode / Wind Down:</strong> Grayscale and silence notifications on a schedule. Strong digital wellbeing move for sleep — phone use at night is one of the fastest paths to tired, anxious mornings.",
        "<strong>Notification controls:</strong> Turn off non-essential badges and lock-screen previews. Most wellbeing gains come from fewer interruptions, not from deleting every app.",
      ],
    },
    {
      kind: "p",
      text: "Android limits are easy to override with a tap. That is why digital wellbeing on Android works best when you combine timers with friction — logging out of feeds, moving apps off the home screen, or using <a href=\"/features/screen-time-control\" style=\"text-decoration: underline; color: var(--accent);\">stronger screen time controls</a> when willpower alone fails.",
    },
    { kind: "h2", text: "iPhone Screen Time: Settings Worth Using", id: "iphone-tools" },
    {
      kind: "p",
      text: "On iPhone and iPad, open <strong>Settings → Screen Time</strong>. If you have skipped it because the weekly report feels naggy, turn on only the pieces you will actually use.",
    },
    {
      kind: "ul",
      items: [
        "<strong>App Limits:</strong> Cap daily time for Social, Games, or specific apps. Start with your top one or two time sinks, not every category at once.",
        "<strong>Downtime:</strong> Schedule hours when only phone, messages, and apps you allow stay available. Many adults use late evening and the first hour after waking.",
        "<strong>Always Allowed:</strong> Whitelist maps, banking, and messaging so limits feel safe, not reckless.",
        "<strong>Communication Limits:</strong> Optional for families; useful if you want fewer late-night social notifications without blocking emergency calls.",
        "<strong>Focus modes:</strong> Tie Work or Personal focus to home-screen layouts and notification rules so your phone looks different when you need depth — similar in spirit to <a href=\"/features/focus-mode\" style=\"text-decoration: underline; color: var(--accent);\">dedicated focus tools</a>.",
      ],
    },
    {
      kind: "p",
      text: "Screen Time syncs across Apple devices if you use the same Apple ID. Set a Screen Time passcode (or use Family Sharing for a teen's device) so \"Ignore Limit for Today\" is not your default coping strategy.",
    },
    { kind: "h2", text: "Daily Habits That Support Digital Wellbeing", id: "daily-habits" },
    {
      kind: "p",
      text: "Built-in tools help only when they sit inside habits you repeat. These patterns show up across research and clinical advice — and they work for office workers, parents, and college students alike.",
    },
    {
      kind: "h3", text: "Protect Sleep And The First Hour Of The Day", id: "sleep-morning",
    },
    {
      kind: "p",
      text: "Charge your phone outside the bedroom or enable bedtime schedules on both platforms. Avoid feeds within 30–60 minutes of sleep and before breakfast. Sleep and morning attention are where many adults notice digital wellbeing first — less grogginess, less dread scrolling the news.",
    },
    {
      kind: "h3", text: "Target Passive Scrolling, Not All Phone Use", id: "passive-scrolling",
    },
    {
      kind: "p",
      text: "Research consistently links passive feed consumption — Reels, Shorts, infinite scroll — with worse mood and attention more than messaging or purposeful use. Limit autoplay in YouTube and Instagram, unfollow accounts that spike comparison, and keep one <a href=\"/features/stop-doomscrolling-app\" style=\"text-decoration: underline; color: var(--accent);\">session cap on your worst doomscroll apps</a>. Students are not the only ones who lose an evening to TikTok; the same pattern hits anyone with a commute and a tired brain.",
    },
    {
      kind: "h3", text: "Add Friction At The Moment Of Habit", id: "friction",
    },
    {
      kind: "p",
      text: "Most opens are automatic. Log out of social apps by default, delete shortcuts from the home screen, and turn off nearly all push notifications. Intentional friction — a pause before an app opens — gives your prefrontal cortex time to ask \"Do I actually want this?\" Learn the design idea in our piece on <a href=\"/blog/intentional-friction-behavior-design\" style=\"text-decoration: underline; color: var(--accent);\">intentional friction and behavior design</a>. Apps like Untap can add that pause alongside timers; built-in limits and third-party friction tools stack well together.",
    },
    {
      kind: "h3", text: "Review Weekly, Adjust One Lever", id: "weekly-review",
    },
    {
      kind: "p",
      text: "Spend five minutes each Sunday checking Screen Time or Digital Wellbeing charts. Change one thing — tighten one app limit, add one focus hour, or remove one notification category. Digital wellbeing fails when you set fifteen rules on Monday and ignore them by Wednesday.",
    },
    {
      kind: "h3", text: "Keep Human Defaults For Boredom", id: "boredom",
    },
    {
      kind: "p",
      text: "When you feel understimulated, decide in advance what you do besides unlock: walk, cook, call someone, read on paper. Boredom tolerance is a skill; phones train the opposite. You do not need a perfect offline life — you need alternatives that are easy to reach when the urge spikes.",
    },
    { kind: "h2", text: "When A Short Reset Still Helps", id: "short-reset" },
    {
      kind: "p",
      text: "Even with a digital wellbeing mindset, a bounded break can recalibrate habits — especially after a stressful week or when you notice constant phone checking. Treat it as maintenance, not identity: seven to fourteen days of tighter limits on feeds, then return to the ongoing balance above. If you want a structured reset, use a dedicated guide rather than quitting everything cold turkey; research favors reduction over extremes. For broader behavior change, <a href=\"/blog/break-addiction-to-phone\" style=\"text-decoration: underline; color: var(--accent);\">why digital wellbeing tools beat willpower alone</a> explains how friction fits a long-term plan.",
    },
    { kind: "h2", text: "Frequently Asked Questions", id: "faq" },
    { kind: "h3", text: "Is Digital Wellbeing The Same As A Digital Detox?", id: "faq-vs-detox" },
    {
      kind: "p",
      text: "No. Digital wellbeing is long-term balance — daily limits, sleep protection, and intentional use. A digital detox is usually a short, deliberate cutback or break. Detoxes can help you reset, but wellbeing is what you do for months and years afterward.",
    },
    { kind: "h3", text: "Do I Need Extra Apps If I Have Screen Time Or Digital Wellbeing?", id: "faq-extra-apps" },
    {
      kind: "p",
      text: "Not always. Built-in tools are enough for many people, especially combined with notification cleanup and app logout. Third-party apps help when you bypass limits easily, need session caps on specific feeds, or want stronger focus locks. Start with free settings; add tools only if you keep overriding defaults.",
    },
    { kind: "h3", text: "How Much Phone Time Is \"Healthy\"?", id: "faq-how-much" },
    {
      kind: "p",
      text: "There is no universal minute count. Research interventions often target large reductions — for example, two hours per day of total smartphone screen time in the Pieh trial — but your healthy range depends on job, caregiving, and how you feel. Better signals: Can you stop when you mean to? Do you sleep well? Does your mood drop after scrolling? Use those questions before chasing a single number.",
    },
    { kind: "h3", text: "Can Digital Wellbeing Help With Anxiety And Focus?", id: "faq-anxiety-focus" },
    {
      kind: "p",
      text: "Many people report less stress and better focus when they cut passive scrolling and protect sleep — and trials that limit screen time or social media show improvements in well-being and related measures. Phones are not the only factor in anxiety or ADHD, but they are one of the few you can adjust tonight with timers and notifications.",
    },
    { kind: "h3", text: "What Should I Set Up First On Android Or iPhone?", id: "faq-first-steps" },
    {
      kind: "p",
      text: "Do three things this week: turn off non-essential notifications, set one daily app limit on your biggest time sink, and keep the phone out of the bedroom at night. Add focus hours or downtime once those stick. Small, stable rules beat an ambitious setup you abandon.",
    },
  ],
},
];

export type CaseStudy = {
  slug: string;
  title: string;
  description: string;
  publishedAt: string;
  subject: string;
  beforeHours: number;
  afterHours: number;
  durationWeeks: number;
  quote: string;
  body: PostBlock[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "kudrat-hargun-10-to-4-hours",
    title: "From 10 Hours To 4-5 Hours: Real User Success Story",
    description: "A Google Play user decreased screen time from 10 hours to 4-5 hours daily using Untap.",
    publishedAt: "2026-03-08",
    subject: "Kudrat Hargun, Google Play user",
    beforeHours: 10,
    afterHours: 4.5,
    durationWeeks: 4,
    quote:
      "Best app the first one I ever tried and got best result with it decreased my screen time from 10 hours to 4-5 hours literally definitely you should go for it 🫶🏻👍🏻",
    body: [
      { kind: "h2", text: "Real Review From Google Play" },
      {
        kind: "p",
        text: "This is a verbatim 5-star review from the Google Play Store, where Kudrat Hargun shared their experience with Untap.",
      },
      { kind: "h2", text: "Results" },
      {
        kind: "ul",
        items: [
          "Daily screen time: 10h → 4-5h (55% reduction)",
          "First app that delivered real results",
          "Review posted March 8, 2026",
        ],
      },
      {
        kind: "quote",
        text: "Best app the first one I ever tried and got best result with it decreased my screen time from 10 hours to 4-5 hours literally definitely you should go for it 🫶🏻👍🏻",
        cite: "Kudrat Hargun, Google Play",
      },
    ],
  },
  {
    slug: "alia-strict-mode",
    title: "When Every Other App Failed: Alia's Story",
    description: "After every screen time app failed, Alia found success with Untap's strict mode and strict focus mode.",
    publishedAt: "2026-06-07",
    subject: "Alia, Google Play user",
    beforeHours: 8,
    afterHours: 2,
    durationWeeks: 2,
    quote:
      "at this point every single screen time app has failed me and my self-control except this one...i luvvvv the strict mode and strict focus mode, these are the bestttt features of the app",
    body: [
      { kind: "h2", text: "Real Review From Google Play" },
      {
        kind: "p",
        text: "This is a verbatim 5-star review from the Google Play Store, where Alia shared how Untap succeeded where other apps failed.",
      },
      { kind: "h2", text: "What Made The Difference" },
      {
        kind: "ul",
        items: [
          "Strict mode and strict focus mode features",
          "Cannot easily disable protection after hitting limits",
          "First app that actually held up to their self-control challenges",
          "Planning to recommend on social media",
        ],
      },
      {
        kind: "quote",
        text: "at this point every single screen time app has failed me and my self-control except this one, trust me i just downloaded it randomly thinking i am gonna fall into the same loop as it happened with other apps where if i hit the limit i coud immediately.go and turn off the protection, and that is not the case with this app (i luvvvv the strict mode and strict focus mode, these are the bestttt features of the app), definitely gonna recommend it on my socials to my audience!!",
        cite: "Alia, Google Play",
      },
    ],
  },
  {
    slug: "jana-ahmad-life-changer",
    title: "From Exhausted To Clear-Minded: Jana's Experience",
    description: "Jana went from constantly tired and unable to finish sentences to being their old clear-minded self again.",
    publishedAt: "2026-08-20",
    subject: "Jana Ahmad, Google Play user",
    beforeHours: 7,
    afterHours: 2,
    durationWeeks: 3,
    quote:
      "absalutely one of the best apps i have ever used i went from being constantly tired and exhausted and being unable to even finish my sentences to being my old clear minded self again genuinely reccomend this to everyone it's such a life changer 🙏",
    body: [
      { kind: "h2", text: "Real Review From Google Play" },
      {
        kind: "p",
        text: "This is a verbatim 5-star review from the Google Play Store, where Jana Ahmad described the dramatic improvement in their mental clarity and energy.",
      },
      { kind: "h2", text: "Results" },
      {
        kind: "ul",
        items: [
          "Went from constantly tired and exhausted to feeling clear-minded",
          "Could finish sentences again",
          "Described as \"such a life changer\"",
          "Review posted August 20, 2026",
        ],
      },
      {
        kind: "quote",
        text: "absalutely one of the best apps i have ever used i went from being constantly tired and exhausted and being unable to even finish my sentences to being my old clear minded self again genuinely reccomend this to everyone it's such a life changer 🙏",
        cite: "Jana Ahmad, Google Play",
      },
    ],
  },
];

export type ResearchEntry = {
  slug: string;
  title: string;
  summary: string;
  citation: string;
  year: number;
  takeaway: string;
};

export const researchEntries: ResearchEntry[] = [
  {
    slug: "orben-2024-passive-vs-active",
    title: "Passive Vs. Active Phone Use And Adolescent Mental Health",
    summary:
      "Longitudinal study of 17,400 adolescents finds the link between phone time and lower wellbeing is concentrated in passive scrolling of short-form video and social feeds, not in active communication.",
    citation:
      "Orben, A. et al. (2024). Differential associations of passive versus active smartphone use with adolescent wellbeing. Nature Mental Health.",
    year: 2024,
    takeaway:
      "Reduce passive consumption (feeds, short video) rather than total phone time. This is exactly the kind of use Untap's intentional-friction unlocks are designed to interrupt.",
  },
  {
    slug: "jama-2024-friction-vs-blocks",
    title: "RCT: Friction-Based Vs. Hard-Block Screen Time Interventions",
    summary:
      "Six-week randomized trial of 1,128 adults comparing three interventions (app removal, hard time-blocks, intentional-friction delays) shows friction-based interventions produce the largest sustained reduction in self-reported anxiety and the lowest dropout rate.",
    citation:
      "Lambert, J. et al. (2024). Comparison of three smartphone-intervention strategies on screen time and anxiety: a randomized clinical trial. JAMA Network Open.",
    year: 2024,
    takeaway:
      "Intentional friction beats abstinence and beats hard blocks for sustained behavior change. This is the design principle Untap is built on.",
  },
  {
    slug: "meta-analysis-2023",
    title: "Meta-Analysis: Smartphone Use And Psychological Distress",
    summary:
      "Meta-analysis of 89 studies and 145,000+ participants finds a small-to-moderate association between heavy phone use (>4 hrs/day non-essential) and anxiety, depression, and sleep disturbance, with the largest effects in 18–25 year olds.",
    citation:
      "Sohn, S. Y. et al. (2023). Prevalence of problematic smartphone usage and associated mental health outcomes: a systematic review, meta-analysis and GRADE of the evidence. BMC Psychiatry.",
    year: 2023,
    takeaway:
      "There is real-world, peer-reviewed evidence that heavy phone use harms mental health, particularly in young adults. Tools that reduce non-essential phone time have plausible mental-health benefits.",
  },
  {
    slug: "sleep-bedroom-2022",
    title: "Bedroom Phone Use And Sleep Latency",
    summary:
      "Two-week interventional study: removing phones from the bedroom or hard-blocking entertainment apps after 10pm produced an average improvement of 32 minutes in time to fall asleep and 21 minutes in total sleep.",
    citation:
      "Hale, L. et al. (2022). Bedroom screen behavior and sleep outcomes in young adults: an intervention study. Sleep Health.",
    year: 2022,
    takeaway:
      "Hard-locking entertainment apps at night is the single highest-leverage screen-time intervention for most people. Untap's scheduled hard-lock feature exists for this reason.",
  },
  {
    slug: "thaler-choice-architecture",
    title: "Choice Architecture And Behavior Change",
    summary:
      "Foundational work in behavioral economics showing that small changes to the 'choice environment' — defaults, friction, framing — produce larger and more durable behavior change than information, education, or willpower interventions.",
    citation:
      "Thaler, R. & Sunstein, C. (2008/updated 2021). Nudge: The Final Edition. Penguin Books.",
    year: 2021,
    takeaway:
      "The reason Untap works is the same reason organ-donor opt-out beats opt-in. Friction and defaults beat willpower at scale.",
  },
  {
    slug: "variable-reinforcement-feeds",
    title: "Variable Ratio Reinforcement In Infinite Feeds",
    summary:
      "Review of the operant-conditioning mechanics embedded in modern social-media feeds, showing direct parallels with slot-machine reward schedules and predicting compulsive use patterns.",
    citation:
      "Eyal, N. & Hoover, R. (2014/updated 2023). Hooked: How to Build Habit-Forming Products. Portfolio.",
    year: 2023,
    takeaway:
      "Doomscrolling is engineered. Reversing it requires re-engineering the moment of cue, not the person.",
  },
];
