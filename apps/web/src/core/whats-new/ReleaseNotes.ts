import { defineMessages, type MessageDescriptor } from "react-intl";

export interface ReleaseNoteItem {
  emoji: string;
  title: MessageDescriptor;
  description: MessageDescriptor;
}

export interface ReleaseNote {
  /** Matches `version` in `apps/web/package.json`. */
  version: string;
  /** A few highlights; keep it short and fun. */
  highlights: ReleaseNoteItem[];
  /** Only fixes people would actually notice. */
  fixes: ReleaseNoteItem[];
}

const v0210 = defineMessages({
  carryOverTitle: {
    description: "ReleaseNotes 0.21.0 - highlight title: pass My Day tasks on to tomorrow",
    defaultMessage: "Save it for tomorrow",
    id: "m79U90",
  },
  carryOverDescription: {
    description: "ReleaseNotes 0.21.0 - highlight text: pass My Day tasks on to tomorrow",
    defaultMessage:
      "Press the calendar on a task in My Day and, if it's still open when the day ends, it's waiting in tomorrow's My Day. Press it again to change your mind.",
    id: "Dwqn7N",
  },
});

const v0200 = defineMessages({
  completeTitle: {
    description: "ReleaseNotes 0.20.0 - highlight title: complete tasks straight from Suggestions",
    defaultMessage: "Done without the detour",
    id: "PHf5LD",
  },
  completeDescription: {
    description: "ReleaseNotes 0.20.0 - highlight text: complete tasks straight from Suggestions",
    defaultMessage:
      "Already did it? Tick the circle on a suggestion and it's done, no need to pull it into My Day first.",
    id: "Vj4T/r",
  },
  sortTitle: {
    description: "ReleaseNotes 0.20.0 - highlight title: sort shopping lists and items",
    defaultMessage: "Shop your way",
    id: "vaYyPe",
  },
  sortDescription: {
    description: "ReleaseNotes 0.20.0 - highlight text: sort shopping lists and items",
    defaultMessage:
      "Sort your lists A–Z, by kind or by context, and a list's items by store section, A–Z or the order you added them. Each kind of list remembers its own order.",
    id: "Pksspg",
  },
  widthTitle: {
    description: "ReleaseNotes 0.20.0 - highlight title: resizable shopping lists column on desktop",
    defaultMessage: "Room for long names",
    id: "RdVKXt",
  },
  widthDescription: {
    description: "ReleaseNotes 0.20.0 - highlight text: resizable shopping lists column on desktop",
    defaultMessage:
      "On wide screens, drag the edge of the Shopping lists column to make it wider. Double-click it to reset.",
    id: "ES9792",
  },
  plannedFixTitle: {
    description: "ReleaseNotes 0.20.0 - fix title: no Suggestions panel in Planned",
    defaultMessage: "A calmer Planned",
    id: "JufFfy",
  },
  plannedFixDescription: {
    description: "ReleaseNotes 0.20.0 - fix text: no Suggestions panel in Planned",
    defaultMessage: "Planned already shows what's coming up, so it no longer opens Suggestions beside it.",
    id: "3Wp1WR",
  },
});

const v0190 = defineMessages({
  plannedTitle: {
    description: "ReleaseNotes 0.19.0 - highlight title: Planned grouped into sections by due date",
    defaultMessage: "See what's coming up",
    id: "QIb9bU",
  },
  plannedDescription: {
    description: "ReleaseNotes 0.19.0 - highlight text: Planned grouped into sections by due date",
    defaultMessage:
      "Planned now sorts your dated tasks into Overdue, Today, Tomorrow, Next 7 days and Later, so anything you've fallen behind on stands out in red. Press the sun on a task to pull it into My Day.",
    id: "waMWQd",
  },
  recurringTitle: {
    description: "ReleaseNotes 0.19.0 - highlight title: recurring tasks wait in Planned until they're due",
    defaultMessage: "My Day stays about today",
    id: "4LGIQf",
  },
  recurringDescription: {
    description: "ReleaseNotes 0.19.0 - highlight text: recurring tasks wait in Planned until they're due",
    defaultMessage:
      "A recurring task that starts later waits in Planned instead of crowding My Day, and turns up in Suggestions on the day it's due.",
    id: "cXwUUa",
  },
  addTitle: {
    description: "ReleaseNotes 0.19.0 - highlight title: adding a task lands it in the view you're in",
    defaultMessage: "Add right where you are",
    id: "OS8sSo",
  },
  addDescription: {
    description: "ReleaseNotes 0.19.0 - highlight text: adding a task lands it in the view you're in",
    defaultMessage:
      "A task added in Planned is due today, one added in Important gets a star, and only My Day puts it in My Day. In Planned the add field suggests repeats like *weekly or *mon,thu.",
    id: "vJvKvK",
  },
});

const v0180 = defineMessages({
  repeatTitle: {
    description: "ReleaseNotes 0.18.0 - highlight title: recurring tasks",
    defaultMessage: "Tasks that come back",
    id: "5tgimk",
  },
  repeatDescription: {
    description: "ReleaseNotes 0.18.0 - highlight text: recurring tasks",
    defaultMessage:
      "Pick Repeat in the task editor to make a task daily, weekly, monthly or on the weekdays you choose. Check it off and the next one is waiting on its next date, reminder included.",
    id: "CkFozA",
  },
  quickAddTitle: {
    description: "ReleaseNotes 0.18.0 - highlight title: repeat syntax in quick add",
    defaultMessage: "Repeat as you type",
    id: "7lV5hz",
  },
  quickAddDescription: {
    description: "ReleaseNotes 0.18.0 - highlight text: repeat syntax in quick add",
    defaultMessage:
      "Add *weekly, *2w or *mon,thu when you add a task and it repeats right away. Agents can send recurring tasks to your inbox too.",
    id: "v/bAZR",
  },
  notifyTitle: {
    description: "ReleaseNotes 0.18.0 - highlight title: recurring task notifications",
    defaultMessage: "A nudge each time",
    id: "jNi2/b",
  },
  notifyDescription: {
    description: "ReleaseNotes 0.18.0 - highlight text: recurring task notifications",
    defaultMessage:
      "Klart now reminds you each time a recurring task is due, at its reminder or at a time you pick under Recurring tasks in Settings → Notifications.",
    id: "D6iv8q",
  },
});

const v0171 = defineMessages({
  keyboardFixTitle: {
    description: "ReleaseNotes 0.17.1 - fix title: adding tasks with the phone keyboard up",
    defaultMessage: "Type and still see your day",
    id: "kI6TSM",
  },
  keyboardFixDescription: {
    description: "ReleaseNotes 0.17.1 - fix text: adding tasks with the phone keyboard up",
    defaultMessage:
      "On phones, My Day opens on your tasks instead of the keyboard, and while you type the add field sits right under your list, above the keyboard.",
    id: "iISdi+",
  },
});

const v0170 = defineMessages({
  iconTitle: {
    description: "ReleaseNotes 0.17.0 - highlight title: new emerald app icon",
    defaultMessage: "A fresh coat of green",
    id: "YPsyZ3",
  },
  iconDescription: {
    description: "ReleaseNotes 0.17.0 - highlight text: new emerald app icon",
    defaultMessage:
      "Klart has a new icon: a white check breaking out of the day ring on an emerald tile. It fits your phone's icon shape and follows themed icons on Android.",
    id: "JsDKeK",
  },
  automationsTitle: {
    description: "ReleaseNotes 0.17.0 - highlight title: automations get their own settings section",
    defaultMessage: "Automations get a home of their own",
    id: "xoW7vX",
  },
  automationsDescription: {
    description: "ReleaseNotes 0.17.0 - highlight text: automations get their own settings section",
    defaultMessage:
      "Automations moved to their own section in Settings, and you can now edit one instead of removing it and adding it again.",
    id: "VRYGYI",
  },
});

const v0160 = defineMessages({
  runTitle: {
    description: "ReleaseNotes 0.16.0 - highlight title: Run button in My Day runs automations",
    defaultMessage: "Fresh tasks at the press of a button",
    id: "emixKM",
  },
  runDescription: {
    description: "ReleaseNotes 0.16.0 - highlight text: Run button in My Day runs automations",
    defaultMessage:
      "Turn on Automations in Settings → Agents & files and a Run button shows up in My Day. Press it to run your own scripts that gather tasks, and Klart syncs in whatever they wrote.",
    id: "R/jZT4",
  },
  anywhereTitle: {
    description: "ReleaseNotes 0.16.0 - highlight title: webhooks and request files work from any device",
    defaultMessage: "Works from your phone too",
    id: "774U0J",
  },
  anywhereDescription: {
    description: "ReleaseNotes 0.16.0 - highlight text: webhooks and request files work from any device",
    defaultMessage:
      "Besides shell commands in the desktop app, an automation can call a webhook or drop a request file in your sync, so a GitHub Action or a script on another computer can do the work.",
    id: "mwGS4u",
  },
  paletteTitle: {
    description: "ReleaseNotes 0.16.0 - highlight title: run automations from the command palette",
    defaultMessage: "Run it from ⌘K",
    id: "32zc5j",
  },
  paletteDescription: {
    description: "ReleaseNotes 0.16.0 - highlight text: run automations from the command palette",
    defaultMessage: "Your automations are in the command palette too: run one, or all of them at once.",
    id: "P33r9N",
  },
});

const v0150 = defineMessages({
  stayPutTitle: {
    description: "ReleaseNotes 0.15.0 - highlight title: contexts stay in the sync they live in",
    defaultMessage: "Contexts stay where they belong",
    id: "mmHo4n",
  },
  stayPutDescription: {
    description: "ReleaseNotes 0.15.0 - highlight text: contexts stay in the sync they live in",
    defaultMessage:
      "With several syncs, a context now stays in the one it lives in. A device that's been closed for a while no longer copies contexts into other syncs or takes them out of their own.",
    id: "Tt7TE2",
  },
  removedTitle: {
    description: "ReleaseNotes 0.15.0 - highlight title: removed tasks and contexts stay removed",
    defaultMessage: "Gone means gone",
    id: "16tIpu",
  },
  removedDescription: {
    description: "ReleaseNotes 0.15.0 - highlight text: removed tasks and contexts stay removed",
    defaultMessage:
      "Tasks, lists and contexts removed on one device, or straight in the folder, stay removed. Other devices won't quietly bring them back the next time they open.",
    id: "AohgNh",
  },
  safetyTitle: {
    description: "ReleaseNotes 0.15.0 - highlight title: sync stops instead of emptying a folder",
    defaultMessage: "A safety net for your folders",
    id: "NVL8RV",
  },
  safetyDescription: {
    description: "ReleaseNotes 0.15.0 - highlight text: sync stops instead of emptying a folder",
    defaultMessage:
      "If a sync folder suddenly looks empty, Klart stops and tells you instead of clearing your data everywhere. Several open windows also take turns syncing.",
    id: "1/QWCc",
  },
});

const v0141 = defineMessages({
  backFixTitle: {
    description: "ReleaseNotes 0.14.1 - fix title: Back from a shopping list returns to the lists",
    defaultMessage: "Back means back",
    id: "P4ZIg7",
  },
  backFixDescription: {
    description: "ReleaseNotes 0.14.1 - fix text: Back from a shopping list returns to the lists",
    defaultMessage:
      "On phones, going Back from a shopping list now takes you to your lists instead of all the way to My Day.",
    id: "s1a35j",
  },
});

const v0140 = defineMessages({
  centeredTitle: {
    description: "ReleaseNotes 0.14.0 - highlight title: My Day keeps to a centered column on wide screens",
    defaultMessage: "Made for big screens",
    id: "lFU0Dx",
  },
  centeredDescription: {
    description: "ReleaseNotes 0.14.0 - highlight text: My Day keeps to a centered column on wide screens",
    defaultMessage:
      "On wide monitors My Day now keeps your tasks in a comfy centered column instead of stretching them edge to edge. Prefer the old look? Turn on Full width in the Display menu.",
    id: "tTrL8j",
  },
  shoppingFixTitle: {
    description: "ReleaseNotes 0.14.0 - fix title: the selected shopping item's outline",
    defaultMessage: "Neater shopping selection",
    id: "EXbtQo",
  },
  shoppingFixDescription: {
    description: "ReleaseNotes 0.14.0 - fix text: the selected shopping item's outline",
    defaultMessage: "The outline around the shopping item you're editing now follows the list's rounded corners.",
    id: "xao01q",
  },
});

const v0130 = defineMessages({
  taskStyleTitle: {
    description: "ReleaseNotes 0.13.0 - highlight title: task style setting",
    defaultMessage: "Dress your tasks your way",
    id: "v1SsnE",
  },
  taskStyleDescription: {
    description: "ReleaseNotes 0.13.0 - highlight text: task style setting",
    defaultMessage:
      "Settings › Appearance has a new Task style: Raised, Floating, Flat, Square, Glow or Outline. Each one goes with any theme, so Glow on Paper or Square on Midnight are yours to try.",
    id: "9LTY7f",
  },
  previewTitle: {
    description: "ReleaseNotes 0.13.0 - highlight title: task styles take the theme's colors",
    defaultMessage: "Your theme, a new shape",
    id: "/Khr+F",
  },
  previewDescription: {
    description: "ReleaseNotes 0.13.0 - highlight text: task styles take the theme's colors",
    defaultMessage:
      "A task style only changes how cards are shaped and edged; the colors still come from your theme. Watch the preview change as you pick, or choose Theme's own to go back.",
    id: "62WgH/",
  },
});

const v0120 = defineMessages({
  stayPutTitle: {
    description: "ReleaseNotes 0.12.0 - highlight title: contexts stay in their own sync",
    defaultMessage: "Everything stays where it belongs",
    id: "0K83QH",
  },
  stayPutDescription: {
    description: "ReleaseNotes 0.12.0 - highlight text: contexts stay in their own sync",
    defaultMessage:
      "With several syncs, like a family repo and a personal one, contexts, tasks and shopping lists no longer jump between contexts or vanish depending on which device synced last. Each sync's folder now decides what it holds.",
    id: "IKS/0j",
  },
  sameVersionTitle: {
    description: "ReleaseNotes 0.12.0 - highlight title: devices on older versions pause syncing",
    defaultMessage: "Every device on the same page",
    id: "J22P9o",
  },
  sameVersionDescription: {
    description: "ReleaseNotes 0.12.0 - highlight text: devices on older versions pause syncing",
    defaultMessage:
      "Devices still on an older Klart pause syncing until they're updated, so they can't undo each other's changes. Their edits wait on the device and sync after the update.",
    id: "zOC6jG",
  },
  listsFixTitle: {
    description: "ReleaseNotes 0.12.0 - fix title: shopping lists keep their context",
    defaultMessage: "Shopping lists stay put",
    id: "gjJpmQ",
  },
  listsFixDescription: {
    description: "ReleaseNotes 0.12.0 - fix text: shopping lists keep their context",
    defaultMessage: "Older shopping lists without a context no longer show up in a different context on each device.",
    id: "UaoOB/",
  },
  gitFixTitle: {
    description: "ReleaseNotes 0.12.0 - fix title: desktop Git sync checks the version first",
    defaultMessage: "Safer Git sync",
    id: "w/YV5y",
  },
  gitFixDescription: {
    description: "ReleaseNotes 0.12.0 - fix text: desktop Git sync checks the version first",
    defaultMessage:
      "The desktop app checks which Klart version last wrote a repository before it commits or pushes anything.",
    id: "Ux0B16",
  },
});

const v0110 = defineMessages({
  topPickTitle: {
    description: "ReleaseNotes 0.11.0 - highlight title: suggestions lead with a top pick",
    defaultMessage: "One clear place to start",
    id: "4CjuAN",
  },
  topPickDescription: {
    description: "ReleaseNotes 0.11.0 - highlight text: suggestions lead with a top pick",
    defaultMessage:
      "Suggestions now lead with a top pick and a short Next up list, each with a reason. A task overdue for ages stops shouting and asks if it's still relevant.",
    id: "zuhivk",
  },
  notTodayTitle: {
    description: "ReleaseNotes 0.11.0 - highlight title: hide a suggestion until tomorrow",
    defaultMessage: "Not today, thanks",
    id: "urHsAv",
  },
  notTodayDescription: {
    description: "ReleaseNotes 0.11.0 - highlight text: hide a suggestion until tomorrow",
    defaultMessage:
      "Press the moon on a suggestion to hide it until tomorrow on this device. Changed your mind? Undo is right there at the bottom of the panel.",
    id: "kZULcW",
  },
  findTitle: {
    description: "ReleaseNotes 0.11.0 - highlight title: filter and search suggestions",
    defaultMessage: "Find what fits",
    id: "FLdANT",
  },
  findDescription: {
    description: "ReleaseNotes 0.11.0 - highlight text: filter and search suggestions",
    defaultMessage:
      "Narrow Suggestions to Overdue, Soon, Goes with today or Important, or press the magnifying glass to search by title or #tag.",
    id: "CcwXSc",
  },
  shoppingEditTitle: {
    description: "ReleaseNotes 0.11.0 - highlight title: edit pane for shopping items",
    defaultMessage: "Fine-tune your shopping",
    id: "TkVgEx",
  },
  shoppingEditDescription: {
    description: "ReleaseNotes 0.11.0 - highlight text: edit pane for shopping items",
    defaultMessage:
      "Open an item on a shopping list to edit it in its own pane, like its name, quantity, price or category.",
    id: "eXXcgr",
  },
});

const v0100 = defineMessages({
  themesTitle: {
    description: "ReleaseNotes 0.10.0 - highlight title: four new themes",
    defaultMessage: "Four fresh looks",
    id: "sltajm",
  },
  themesDescription: {
    description: "ReleaseNotes 0.10.0 - highlight text: four new themes",
    defaultMessage:
      "Settings → Appearance has four new themes: warm, flat Paper; bright and playful Bloom; quiet gray Graphite; and Vivid, pure black with strong colors.",
    id: "ydraxJ",
  },
  vividTitle: {
    description: "ReleaseNotes 0.10.0 - highlight title: the vivid theme colors tasks by context",
    defaultMessage: "Colors that pop",
    id: "xUDmql",
  },
  vividDescription: {
    description: "ReleaseNotes 0.10.0 - highlight text: the vivid theme colors tasks by context",
    defaultMessage:
      "In Vivid, every task is edged in its context's color and its checkbox fills with it, all on a pure black background that looks great on OLED screens.",
    id: "q6cgmp",
  },
  previewTitle: {
    description: "ReleaseNotes 0.10.0 - highlight title: live preview in appearance settings",
    defaultMessage: "Try before you pick",
    id: "b5u4Np",
  },
  previewDescription: {
    description: "ReleaseNotes 0.10.0 - highlight text: live preview in appearance settings",
    defaultMessage:
      "Settings → Appearance now shows a little My Day that changes as you pick a theme, density or motion. Check off or star its tasks to see how it feels.",
    id: "wNJumA",
  },
});

const v091 = defineMessages({
  sidebarFixTitle: {
    description: "ReleaseNotes 0.9.1 - fix title: sidebar wobble when switching pages",
    defaultMessage: "A steadier sidebar",
    id: "6QP5Y6",
  },
  sidebarFixDescription: {
    description: "ReleaseNotes 0.9.1 - fix text: sidebar wobble when switching pages",
    defaultMessage: "Switching between Shopping and My Day no longer makes the sidebar wobble.",
    id: "Ly+nPE",
  },
});

const v090 = defineMessages({
  homeTitle: {
    description: "ReleaseNotes 0.9.0 - highlight title: contexts live in the sync they were created in",
    defaultMessage: "Every context has a home",
    id: "W36wMV",
  },
  homeDescription: {
    description: "ReleaseNotes 0.9.0 - highlight text: contexts live in the sync they were created in",
    defaultMessage:
      "With several syncs, pick where a new context lives when you create it, and it stays there. Settings → Contexts shows every context from every sync and where each one lives.",
    id: "xbHYOJ",
  },
  pickUpTitle: {
    description: "ReleaseNotes 0.9.0 - highlight title: contexts already in a sync are picked up",
    defaultMessage: "Nothing left behind",
    id: "Gs5kUY",
  },
  pickUpDescription: {
    description: "ReleaseNotes 0.9.0 - highlight text: contexts already in a sync are picked up",
    defaultMessage:
      "Connect a sync and Klart brings in every context it already holds, even ones this device kept to itself after you stopped syncing with it.",
    id: "TFIhvl",
  },
  hideTitle: {
    description: "ReleaseNotes 0.9.0 - highlight title: hide contexts on one device",
    defaultMessage: "Out of sight, still in sync",
    id: "SSvt/U",
  },
  hideDescription: {
    description: "ReleaseNotes 0.9.0 - highlight text: hide contexts on one device",
    defaultMessage:
      "Hide a context in Settings → Contexts and this device stops showing it: no tasks, lists or reminders from it. It keeps syncing, so your other devices still have it.",
    id: "O0wbRx",
  },
});

const v080 = defineMessages({
  versionGuardTitle: {
    description: "ReleaseNotes 0.8.0 - highlight title: old apps pause syncing instead of overwriting newer data",
    defaultMessage: "No more time-travelling devices",
    id: "LVxZ6p",
  },
  versionGuardDescription: {
    description: "ReleaseNotes 0.8.0 - highlight text: old apps pause syncing instead of overwriting newer data",
    defaultMessage:
      "When another device has synced with a newer Klart, an older one pauses syncing instead of writing over your data in an older format. Press Update to get the newest version; anything you changed in the meantime syncs right after.",
    id: "UGFUvI",
  },
});

const v070 = defineMessages({
  syncsTitle: {
    description: "ReleaseNotes 0.7.0 - highlight title: several syncs",
    defaultMessage: "Work stays at work",
    id: "DXIV6S",
  },
  syncsDescription: {
    description: "ReleaseNotes 0.7.0 - highlight text: several syncs",
    defaultMessage:
      "Add another sync in Settings → Sync and pick where each context goes: Personal in your own repo, Work in the work folder. Or keep a context on this device only.",
    id: "XhNIfJ",
  },
  shoppingTitle: {
    description: "ReleaseNotes 0.7.0 - highlight title: shopping lists per context",
    defaultMessage: "Lists know their place",
    id: "jp9TlC",
  },
  shoppingDescription: {
    description: "ReleaseNotes 0.7.0 - highlight text: shopping lists per context",
    defaultMessage:
      "Each shopping list belongs to a context, so Work shows the office snacks and Personal shows the groceries. Pick All contexts to see every list at once, each marked with its context.",
    id: "LTCNzC",
  },
  settingsTitle: {
    description: "ReleaseNotes 0.7.0 - highlight title: settings button in the sidebar",
    defaultMessage: "Settings, one click away",
    id: "mPGsch",
  },
  settingsDescription: {
    description: "ReleaseNotes 0.7.0 - highlight text: settings button in the sidebar",
    defaultMessage: "There's a Settings button right above the sync status at the bottom of the sidebar.",
    id: "/W7cb0",
  },
});

const v061 = defineMessages({
  headerFixTitle: {
    description: "ReleaseNotes 0.6.1 - fix title: shopping list header on small screens",
    defaultMessage: "Room for long list names",
    id: "ByyGAB",
  },
  headerFixDescription: {
    description: "ReleaseNotes 0.6.1 - fix text: shopping list header on small screens",
    defaultMessage:
      "On a narrow screen, Complete shrinks to a check so the list name no longer gets squeezed or covered.",
    id: "oOStXG",
  },
  emptyFixTitle: {
    description: "ReleaseNotes 0.6.1 - fix title: new empty shopping lists",
    defaultMessage: "Fresh lists look fresh",
    id: "X4HKnN",
  },
  emptyFixDescription: {
    description: "ReleaseNotes 0.6.1 - fix text: new empty shopping lists",
    defaultMessage: "A list you just made says it has no items yet, instead of claiming everything's bought.",
    id: "Z9cd+p",
  },
});

const v060 = defineMessages({
  shoppingTitle: {
    description: "ReleaseNotes 0.6.0 - highlight title: shopping lists",
    defaultMessage: "Shopping lists",
    id: "5kMMQz",
  },
  shoppingDescription: {
    description: "ReleaseNotes 0.6.0 - highlight text: shopping lists",
    defaultMessage:
      "Pick Shopping under your smart views to plan groceries, gifts and home buys. Type 2x milk 25 kr and Klart works out the quantity, the price and where the milk is in the store.",
    id: "+DePr/",
  },
  myDayTitle: {
    description: "ReleaseNotes 0.6.0 - highlight title: shopping items in My Day",
    defaultMessage: "Shopping meets My Day",
    id: "/pUGWR",
  },
  myDayDescription: {
    description: "ReleaseNotes 0.6.0 - highlight text: shopping items in My Day",
    defaultMessage: "Press the sun on an item to make it a task in My Day. Tick off either one and the other follows.",
    id: "PoipDt",
  },
  completeTitle: {
    description: "ReleaseNotes 0.6.0 - highlight title: completing, renaming and deleting lists",
    defaultMessage: "Done with a list?",
    id: "IVJeAQ",
  },
  completeDescription: {
    description: "ReleaseNotes 0.6.0 - highlight text: completing, renaming and deleting lists",
    defaultMessage:
      "Complete it and move whatever you didn't buy to the next list. Rename or delete a list from its … menu.",
    id: "aoMwEL",
  },
  agentsTitle: {
    description: "ReleaseNotes 0.6.0 - highlight title: agents can shop too",
    defaultMessage: "Your agents can shop too",
    id: "qvxylc",
  },
  agentsDescription: {
    description: "ReleaseNotes 0.6.0 - highlight text: agents can shop too",
    defaultMessage:
      "Lists live in your synced folder, and LLMS.txt explains them, so an agent can add to them for you.",
    id: "BDtozb",
  },
  notificationFixTitle: {
    description: "ReleaseNotes 0.6.0 - fix title: readable reminder notifications",
    defaultMessage: "Reminders you can read",
    id: "FUs0gA",
  },
  notificationFixDescription: {
    description: "ReleaseNotes 0.6.0 - fix text: readable reminder notifications",
    defaultMessage: "On phones, a reminder's task title is no longer cut short. It's shown in full under the heading.",
    id: "L7YUOk",
  },
});

const v053 = defineMessages({
  tagsTitle: {
    description: "ReleaseNotes 0.5.3 - highlight title: tags shown only via the display option",
    defaultMessage: "Tags when you want them",
    id: "aaBZFs",
  },
  tagsDescription: {
    description: "ReleaseNotes 0.5.3 - highlight text: tags shown only via the display option",
    defaultMessage:
      "Tasks no longer stretch open when you hover or hold them. Turn on Tags on tasks in the Display menu to see every task's tags.",
    id: "aO68Oy",
  },
  suggestionsFixTitle: {
    description: "ReleaseNotes 0.5.3 - fix title: suggestions panel scrolls on its own",
    defaultMessage: "Suggestions scroll on their own",
    id: "oIWiad",
  },
  suggestionsFixDescription: {
    description: "ReleaseNotes 0.5.3 - fix text: suggestions panel scrolls on its own",
    defaultMessage: "A long list of suggestions scrolls inside its panel instead of stretching My Day.",
    id: "T40bPV",
  },
});

const v052 = defineMessages({
  iconTitle: {
    description: "ReleaseNotes 0.5.2 - highlight title: sharper app icon on phones",
    defaultMessage: "A sharper icon",
    id: "idFUvF",
  },
  iconDescription: {
    description: "ReleaseNotes 0.5.2 - highlight text: sharper app icon on phones",
    defaultMessage:
      "On Android, Klart's icon now fills your home screen shape, and reminders show the Klart mark in the status bar.",
    id: "sbfSFR",
  },
  reorderFixTitle: {
    description: "ReleaseNotes 0.5.2 - fix title: dragging a task between others",
    defaultMessage: "Drag tasks anywhere",
    id: "fOGeHy",
  },
  reorderFixDescription: {
    description: "ReleaseNotes 0.5.2 - fix text: dragging a task between others",
    defaultMessage: "Dragging a task in My Day lands it where you drop it, not always at the bottom.",
    id: "9qgPr4",
  },
  titleFixTitle: {
    description: "ReleaseNotes 0.5.2 - fix title: task title no longer vanishes while pressed",
    defaultMessage: "Titles stay put",
    id: "9SVGlT",
  },
  titleFixDescription: {
    description: "ReleaseNotes 0.5.2 - fix text: task title no longer vanishes while pressed",
    defaultMessage: "Pressing a task no longer hides its title until you let go.",
    id: "WMUg+a",
  },
});

const v051 = defineMessages({
  starTitle: {
    description: "ReleaseNotes 0.5.1 - highlight title: star at the end of phone task rows",
    defaultMessage: "Stars stand out",
    id: "tIv30F",
  },
  starDescription: {
    description: "ReleaseNotes 0.5.1 - highlight text: star at the end of phone task rows",
    defaultMessage:
      "On your phone, a starred task shows its star at the end of the row instead of tucked under the title.",
    id: "z7uhGb",
  },
  notesTitle: {
    description: "ReleaseNotes 0.5.1 - highlight title: option to hide the note marker",
    defaultMessage: "Hide the note marker",
    id: "bqsBN8",
  },
  notesDescription: {
    description: "ReleaseNotes 0.5.1 - highlight text: option to hide the note marker",
    defaultMessage: "A new Note marker switch in the Display menu hides the little icon on tasks that have a note.",
    id: "g1p+pU",
  },
});

const v050 = defineMessages({
  holdTitle: {
    description: "ReleaseNotes 0.5.0 - highlight title: hold a task to see its tags",
    defaultMessage: "Hold for tags",
    id: "AgaBmF",
  },
  holdDescription: {
    description: "ReleaseNotes 0.5.0 - highlight text: hold a task to see its tags",
    defaultMessage:
      "On your phone, press and hold a task to show its tags. Hold it again to tuck them away. A quick tap still opens the task.",
    id: "njnPaz",
  },
  quickAddTitle: {
    description: "ReleaseNotes 0.5.0 - highlight title: floating quick add on phones",
    defaultMessage: "Quick add floats",
    id: "vdeBro",
  },
  quickAddDescription: {
    description: "ReleaseNotes 0.5.0 - highlight text: floating quick add on phones",
    defaultMessage:
      "Suggestions and quick add now sit in a floating panel above your list, comfortably clear of the bottom edge.",
    id: "YAp2+f",
  },
  gripTitle: {
    description: "ReleaseNotes 0.5.0 - highlight title: slimmer drag grip on phones",
    defaultMessage: "A slimmer grip",
    id: "bQYjRg",
  },
  gripDescription: {
    description: "ReleaseNotes 0.5.0 - highlight text: slimmer drag grip on phones",
    defaultMessage: "The drag grip on phones hugs the edge of the card, leaving more room for the title.",
    id: "8Sx83A",
  },
  tapFixTitle: {
    description: "ReleaseNotes 0.5.0 - fix title: tapping a task no longer flashes its tags",
    defaultMessage: "Calmer taps",
    id: "9x0ZL+",
  },
  tapFixDescription: {
    description: "ReleaseNotes 0.5.0 - fix text: tapping a task no longer flashes its tags",
    defaultMessage: "Tapping a task on your phone opens it without its tags briefly sliding open first.",
    id: "z4PEeD",
  },
});

const v042 = defineMessages({
  starsTitle: {
    description: "ReleaseNotes 0.4.2 - highlight title: starred tasks lead My Day",
    defaultMessage: "Stars rise to the top",
    id: "xeuFCH",
  },
  starsDescription: {
    description: "ReleaseNotes 0.4.2 - highlight text: starred tasks lead My Day",
    defaultMessage:
      "Starred tasks now lead My Day. Star one and it glides up into place, while your own order still holds among the starred tasks and the rest.",
    id: "bB4p84",
  },
  suggestionsTitle: {
    description: "ReleaseNotes 0.4.2 - highlight title: animated adding from Suggestions",
    defaultMessage: "Watch suggestions land",
    id: "wbzX7t",
  },
  suggestionsDescription: {
    description: "ReleaseNotes 0.4.2 - highlight text: animated adding from Suggestions",
    defaultMessage:
      "Adding a suggestion ticks it off the panel and drops it into My Day with a quick glow, so you can see where it went.",
    id: "YdJZPr",
  },
  completeTitle: {
    description: "ReleaseNotes 0.4.2 - highlight title: completed tasks drop into Completed",
    defaultMessage: "Crossed off and counted",
    id: "X1NXBh",
  },
  completeDescription: {
    description: "ReleaseNotes 0.4.2 - highlight text: completed tasks drop into Completed",
    defaultMessage:
      "Completing a task now strikes through its title, then sinks it into Completed, whose count gives a little bump.",
    id: "eEiffN",
  },
});

const v041 = defineMessages({
  leanTitle: {
    description: "ReleaseNotes 0.4.1 - highlight title: leaner task rows on phones",
    defaultMessage: "Room to read on your phone",
    id: "qoCf5Z",
  },
  leanDescription: {
    description: "ReleaseNotes 0.4.1 - highlight text: leaner task rows on phones",
    defaultMessage:
      "Task rows on phones drop their buttons, so titles get nearly the full width. One quiet line underneath shows the due date, reminder, links, note and star.",
    id: "9etEMb",
  },
  detailsTitle: {
    description: "ReleaseNotes 0.4.1 - highlight title: task details sheet on phones",
    defaultMessage: "Tap a task for the details",
    id: "Jn/hc/",
  },
  detailsDescription: {
    description: "ReleaseNotes 0.4.1 - highlight text: task details sheet on phones",
    defaultMessage:
      "A sheet slides up with the whole title, its links and note, a star, and buttons to edit it or take it off My Day.",
    id: "UTa89c",
  },
  checkTitle: {
    description: "ReleaseNotes 0.4.1 - highlight title: animated completion",
    defaultMessage: "A satisfying tick",
    id: "i89f+4",
  },
  checkDescription: {
    description: "ReleaseNotes 0.4.1 - highlight text: animated completion",
    defaultMessage: "Completing a task fills the box and draws the check before it slides down to Completed.",
    id: "4iGVxl",
  },
});

const v040 = defineMessages({
  themesTitle: {
    description: "ReleaseNotes 0.4.0 - highlight title: new Dark and Midnight themes",
    defaultMessage: "A fresh coat of paint",
    id: "HEMYBB",
  },
  themesDescription: {
    description: "ReleaseNotes 0.4.0 - highlight text: new Dark and Midnight themes",
    defaultMessage:
      "Dark is now a crisp near-black look with glowing titles, and Midnight brings navy blues. Pick one in Settings › Appearance, along with density, motion and context tints.",
    id: "mBtm1y",
  },
  reorderTitle: {
    description: "ReleaseNotes 0.4.0 - highlight title: drag to reorder My Day",
    defaultMessage: "Put your day in order",
    id: "5ER/aD",
  },
  reorderDescription: {
    description: "ReleaseNotes 0.4.0 - highlight text: drag to reorder My Day",
    defaultMessage: "Drag a task by its grip to move it up or down My Day, or focus the grip and use the arrow keys.",
    id: "Gmt5g5",
  },
  displayTitle: {
    description: "ReleaseNotes 0.4.0 - highlight title: display options for My Day",
    defaultMessage: "Show only what you need",
    id: "WHgYX2",
  },
  displayDescription: {
    description: "ReleaseNotes 0.4.0 - highlight text: display options for My Day",
    defaultMessage:
      "The Display menu turns dates, link buttons, tags and the tag filter on or off. Minimal clears it all.",
    id: "bxFPXG",
  },
  sidebarTitle: {
    description: "ReleaseNotes 0.4.0 - highlight title: collapsible sidebar",
    defaultMessage: "Fold the sidebar away",
    id: "kA5Vmb",
  },
  sidebarDescription: {
    description: "ReleaseNotes 0.4.0 - highlight text: collapsible sidebar",
    defaultMessage: "Collapse it to a slim rail of icons for more room, and press ⌘\\ or Ctrl+\\ to flip it back.",
    id: "zUSkD3",
  },
  linksTitle: {
    description: "ReleaseNotes 0.4.0 - highlight title: several links share one button",
    defaultMessage: "Links pack together",
    id: "qR0GM3",
  },
  linksDescription: {
    description: "ReleaseNotes 0.4.0 - highlight text: several links share one button",
    defaultMessage:
      "A task with several links shows one button with a count, so the title gets the room. Tap it to pick a link.",
    id: "OGjBMi",
  },
  titlesFixTitle: {
    description: "ReleaseNotes 0.4.0 - fix title: long task titles on phones",
    defaultMessage: "Long titles behave on phones",
    id: "cVLmt4",
  },
  titlesFixDescription: {
    description: "ReleaseNotes 0.4.0 - fix text: long task titles on phones",
    defaultMessage: "Task titles keep to one tidy line on small screens. Open the task to read all of it.",
    id: "qaQYAJ",
  },
});

const v030 = defineMessages({
  drawerTitle: {
    description: "ReleaseNotes 0.3.0 - highlight title: mobile navigation drawer",
    defaultMessage: "Find your way on your phone",
    id: "jzIGtO",
  },
  drawerDescription: {
    description: "ReleaseNotes 0.3.0 - highlight text: mobile navigation drawer",
    defaultMessage:
      "Tap the menu button to hop between My Day, Important, Planned and Tasks. Settings and sync live there too.",
    id: "2WBXF0",
  },
  tagSearchTitle: {
    description: "ReleaseNotes 0.3.0 - highlight title: tag suggestions in search",
    defaultMessage: "Tags finish themselves",
    id: "HnVkJh",
  },
  tagSearchDescription: {
    description: "ReleaseNotes 0.3.0 - highlight text: tag suggestions in search",
    defaultMessage: "Type # in search and pick from your tags instead of spelling them out.",
    id: "vStbdN",
  },
  searchShortcutTitle: {
    description: "ReleaseNotes 0.3.0 - highlight title: search keyboard shortcut",
    defaultMessage: "Press / to search",
    id: "XRb4Vc",
  },
  searchShortcutDescription: {
    description: "ReleaseNotes 0.3.0 - highlight text: search keyboard shortcut",
    defaultMessage: "Jump straight to the search field from anywhere, whatever your keyboard layout.",
    id: "b40je6",
  },
  linkFixTitle: {
    description: "ReleaseNotes 0.3.0 - fix title: www links",
    defaultMessage: "www. links just work",
    id: "H3Mk5k",
  },
  linkFixDescription: {
    description: "ReleaseNotes 0.3.0 - fix text: www links",
    defaultMessage: "Type www.example.com in quick add or the editor and Klart turns it into a proper link.",
    id: "AbbkTA",
  },
});

const v020 = defineMessages({
  resizeTitle: {
    description: "ReleaseNotes 0.2.0 - highlight title: resizable side panel",
    defaultMessage: "Stretch the side panel",
    id: "2OvMyY",
  },
  resizeDescription: {
    description: "ReleaseNotes 0.2.0 - highlight text: resizable side panel",
    defaultMessage:
      "Drag the left edge of suggestions or the task editor to make room for long notes. Klart remembers the width, and a double-click puts it back.",
    id: "CiKK/a",
  },
  backFixTitle: {
    description: "ReleaseNotes 0.2.0 - fix title: Back button",
    defaultMessage: "Back goes back where you'd expect",
    id: "rmLPpd",
  },
  backFixDescription: {
    description: "ReleaseNotes 0.2.0 - fix text: Back button",
    defaultMessage:
      "Back from a task or from settings now lands on your list, like in a phone app, instead of wherever you were before.",
    id: "NIyMrl",
  },
});

const v010 = defineMessages({
  editTitle: {
    description: "ReleaseNotes 0.1.0 - highlight title: edit tasks",
    defaultMessage: "Edit tasks in place",
    id: "zooLFR",
  },
  editDescription: {
    description: "ReleaseNotes 0.1.0 - highlight text: edit tasks",
    defaultMessage:
      "Click any task to tweak its title, due date, reminder, tags, links and notes. Changes save themselves.",
    id: "rkuVuY",
  },
  linksTitle: {
    description: "ReleaseNotes 0.1.0 - highlight title: task links",
    defaultMessage: "Links on tasks",
    id: "8jB1mX",
  },
  linksDescription: {
    description: "ReleaseNotes 0.1.0 - highlight text: task links",
    defaultMessage: "Drop an https:// link into quick add and it sticks to the task, one click away.",
    id: "6k9KNL",
  },
  githubTitle: {
    description: "ReleaseNotes 0.1.0 - highlight title: GitHub sync",
    defaultMessage: "Sync through GitHub",
    id: "9LQS85",
  },
  githubDescription: {
    description: "ReleaseNotes 0.1.0 - highlight text: GitHub sync",
    defaultMessage: "Keep your tasks in a private repository and sync from any browser. Yes, even your phone!",
    id: "KyKEhc",
  },
  folderTitle: {
    description: "ReleaseNotes 0.1.0 - highlight title: folder and Git sync",
    defaultMessage: "Folder and Git sync",
    id: "gzYZ/v",
  },
  folderDescription: {
    description: "ReleaseNotes 0.1.0 - highlight text: folder and Git sync",
    defaultMessage: "Point Klart at OneDrive, iCloud Drive, Dropbox or a Git clone and your tasks follow you around.",
    id: "qQ6VCx",
  },
  desktopTitle: {
    description: "ReleaseNotes 0.1.0 - highlight title: desktop app",
    defaultMessage: "Klart on your desktop",
    id: "DI0paE",
  },
  desktopDescription: {
    description: "ReleaseNotes 0.1.0 - highlight text: desktop app",
    defaultMessage: "A proper app for macOS, Windows and Linux, with native notifications.",
    id: "emIbYa",
  },
  syncFixTitle: {
    description: "ReleaseNotes 0.1.0 - fix title: GitHub sync commits",
    defaultMessage: "Quieter GitHub sync",
    id: "LhXk+v",
  },
  syncFixDescription: {
    description: "ReleaseNotes 0.1.0 - fix text: GitHub sync commits",
    defaultMessage: "Klart no longer makes a commit every half hour just to say it's still around.",
    id: "y7NPKB",
  },
});

/**
 * Newest first. When you bump the version in `apps/web/package.json`, add an
 * entry here; people who update see every entry newer than the last one they saw.
 */
export const RELEASE_NOTES: ReleaseNote[] = [
  {
    version: "0.21.0",
    highlights: [{ emoji: "📅", title: v0210.carryOverTitle, description: v0210.carryOverDescription }],
    fixes: [],
  },
  {
    version: "0.20.0",
    highlights: [
      { emoji: "✅", title: v0200.completeTitle, description: v0200.completeDescription },
      { emoji: "🛒", title: v0200.sortTitle, description: v0200.sortDescription },
      { emoji: "↔️", title: v0200.widthTitle, description: v0200.widthDescription },
    ],
    fixes: [{ emoji: "🗓️", title: v0200.plannedFixTitle, description: v0200.plannedFixDescription }],
  },
  {
    version: "0.19.0",
    highlights: [
      { emoji: "🗓️", title: v0190.plannedTitle, description: v0190.plannedDescription },
      { emoji: "☀️", title: v0190.recurringTitle, description: v0190.recurringDescription },
      { emoji: "🎯", title: v0190.addTitle, description: v0190.addDescription },
    ],
    fixes: [],
  },
  {
    version: "0.18.0",
    highlights: [
      { emoji: "🔁", title: v0180.repeatTitle, description: v0180.repeatDescription },
      { emoji: "⌨️", title: v0180.quickAddTitle, description: v0180.quickAddDescription },
      { emoji: "🔔", title: v0180.notifyTitle, description: v0180.notifyDescription },
    ],
    fixes: [],
  },
  {
    version: "0.17.1",
    highlights: [],
    fixes: [{ emoji: "⌨️", title: v0171.keyboardFixTitle, description: v0171.keyboardFixDescription }],
  },
  {
    version: "0.17.0",
    highlights: [
      { emoji: "💚", title: v0170.iconTitle, description: v0170.iconDescription },
      { emoji: "⚡", title: v0170.automationsTitle, description: v0170.automationsDescription },
    ],
    fixes: [],
  },
  {
    version: "0.16.0",
    highlights: [
      { emoji: "🚀", title: v0160.runTitle, description: v0160.runDescription },
      { emoji: "📱", title: v0160.anywhereTitle, description: v0160.anywhereDescription },
      { emoji: "⌨️", title: v0160.paletteTitle, description: v0160.paletteDescription },
    ],
    fixes: [],
  },
  {
    version: "0.15.0",
    highlights: [
      { emoji: "🏠", title: v0150.stayPutTitle, description: v0150.stayPutDescription },
      { emoji: "🧹", title: v0150.removedTitle, description: v0150.removedDescription },
      { emoji: "🛟", title: v0150.safetyTitle, description: v0150.safetyDescription },
    ],
    fixes: [],
  },
  {
    version: "0.14.1",
    highlights: [],
    fixes: [{ emoji: "↩️", title: v0141.backFixTitle, description: v0141.backFixDescription }],
  },
  {
    version: "0.14.0",
    highlights: [{ emoji: "🖥️", title: v0140.centeredTitle, description: v0140.centeredDescription }],
    fixes: [{ emoji: "🛒", title: v0140.shoppingFixTitle, description: v0140.shoppingFixDescription }],
  },
  {
    version: "0.13.0",
    highlights: [
      { emoji: "🃏", title: v0130.taskStyleTitle, description: v0130.taskStyleDescription },
      { emoji: "🎨", title: v0130.previewTitle, description: v0130.previewDescription },
    ],
    fixes: [],
  },
  {
    version: "0.12.0",
    highlights: [
      { emoji: "🏠", title: v0120.stayPutTitle, description: v0120.stayPutDescription },
      { emoji: "🔄", title: v0120.sameVersionTitle, description: v0120.sameVersionDescription },
    ],
    fixes: [
      { emoji: "🛒", title: v0120.listsFixTitle, description: v0120.listsFixDescription },
      { emoji: "🌿", title: v0120.gitFixTitle, description: v0120.gitFixDescription },
    ],
  },
  {
    version: "0.11.0",
    highlights: [
      { emoji: "🎯", title: v0110.topPickTitle, description: v0110.topPickDescription },
      { emoji: "🌙", title: v0110.notTodayTitle, description: v0110.notTodayDescription },
      { emoji: "🔍", title: v0110.findTitle, description: v0110.findDescription },
      { emoji: "🛒", title: v0110.shoppingEditTitle, description: v0110.shoppingEditDescription },
    ],
    fixes: [],
  },
  {
    version: "0.10.0",
    highlights: [
      { emoji: "🎨", title: v0100.themesTitle, description: v0100.themesDescription },
      { emoji: "🌈", title: v0100.vividTitle, description: v0100.vividDescription },
      { emoji: "👀", title: v0100.previewTitle, description: v0100.previewDescription },
    ],
    fixes: [],
  },
  {
    version: "0.9.1",
    highlights: [],
    fixes: [{ emoji: "🧘", title: v091.sidebarFixTitle, description: v091.sidebarFixDescription }],
  },
  {
    version: "0.9.0",
    highlights: [
      { emoji: "🏠", title: v090.homeTitle, description: v090.homeDescription },
      { emoji: "🧲", title: v090.pickUpTitle, description: v090.pickUpDescription },
      { emoji: "🙈", title: v090.hideTitle, description: v090.hideDescription },
    ],
    fixes: [],
  },
  {
    version: "0.8.0",
    highlights: [{ emoji: "🛡️", title: v080.versionGuardTitle, description: v080.versionGuardDescription }],
    fixes: [],
  },
  {
    version: "0.7.0",
    highlights: [
      { emoji: "🗂️", title: v070.syncsTitle, description: v070.syncsDescription },
      { emoji: "🛒", title: v070.shoppingTitle, description: v070.shoppingDescription },
      { emoji: "⚙️", title: v070.settingsTitle, description: v070.settingsDescription },
    ],
    fixes: [],
  },
  {
    version: "0.6.1",
    highlights: [],
    fixes: [
      { emoji: "📱", title: v061.headerFixTitle, description: v061.headerFixDescription },
      { emoji: "🛒", title: v061.emptyFixTitle, description: v061.emptyFixDescription },
    ],
  },
  {
    version: "0.6.0",
    highlights: [
      { emoji: "🛒", title: v060.shoppingTitle, description: v060.shoppingDescription },
      { emoji: "☀️", title: v060.myDayTitle, description: v060.myDayDescription },
      { emoji: "✅", title: v060.completeTitle, description: v060.completeDescription },
      { emoji: "🤖", title: v060.agentsTitle, description: v060.agentsDescription },
    ],
    fixes: [{ emoji: "🔔", title: v060.notificationFixTitle, description: v060.notificationFixDescription }],
  },
  {
    version: "0.5.3",
    highlights: [{ emoji: "🏷️", title: v053.tagsTitle, description: v053.tagsDescription }],
    fixes: [{ emoji: "📜", title: v053.suggestionsFixTitle, description: v053.suggestionsFixDescription }],
  },
  {
    version: "0.5.2",
    highlights: [{ emoji: "📱", title: v052.iconTitle, description: v052.iconDescription }],
    fixes: [
      { emoji: "↕️", title: v052.reorderFixTitle, description: v052.reorderFixDescription },
      { emoji: "👆", title: v052.titleFixTitle, description: v052.titleFixDescription },
    ],
  },
  {
    version: "0.5.1",
    highlights: [
      { emoji: "⭐", title: v051.starTitle, description: v051.starDescription },
      { emoji: "📝", title: v051.notesTitle, description: v051.notesDescription },
    ],
    fixes: [],
  },
  {
    version: "0.5.0",
    highlights: [
      { emoji: "🏷️", title: v050.holdTitle, description: v050.holdDescription },
      { emoji: "🛟", title: v050.quickAddTitle, description: v050.quickAddDescription },
      { emoji: "↕️", title: v050.gripTitle, description: v050.gripDescription },
    ],
    fixes: [{ emoji: "👆", title: v050.tapFixTitle, description: v050.tapFixDescription }],
  },
  {
    version: "0.4.2",
    highlights: [
      { emoji: "⭐", title: v042.starsTitle, description: v042.starsDescription },
      { emoji: "💡", title: v042.suggestionsTitle, description: v042.suggestionsDescription },
      { emoji: "✅", title: v042.completeTitle, description: v042.completeDescription },
    ],
    fixes: [],
  },
  {
    version: "0.4.1",
    highlights: [
      { emoji: "📱", title: v041.leanTitle, description: v041.leanDescription },
      { emoji: "👆", title: v041.detailsTitle, description: v041.detailsDescription },
      { emoji: "✅", title: v041.checkTitle, description: v041.checkDescription },
    ],
    fixes: [],
  },
  {
    version: "0.4.0",
    highlights: [
      { emoji: "🎨", title: v040.themesTitle, description: v040.themesDescription },
      { emoji: "✋", title: v040.reorderTitle, description: v040.reorderDescription },
      { emoji: "🎛️", title: v040.displayTitle, description: v040.displayDescription },
      { emoji: "📐", title: v040.sidebarTitle, description: v040.sidebarDescription },
      { emoji: "🔗", title: v040.linksTitle, description: v040.linksDescription },
    ],
    fixes: [{ emoji: "📱", title: v040.titlesFixTitle, description: v040.titlesFixDescription }],
  },
  {
    version: "0.3.0",
    highlights: [
      { emoji: "📱", title: v030.drawerTitle, description: v030.drawerDescription },
      { emoji: "🏷️", title: v030.tagSearchTitle, description: v030.tagSearchDescription },
      { emoji: "⌨️", title: v030.searchShortcutTitle, description: v030.searchShortcutDescription },
    ],
    fixes: [{ emoji: "🔗", title: v030.linkFixTitle, description: v030.linkFixDescription }],
  },
  {
    version: "0.2.0",
    highlights: [{ emoji: "↔️", title: v020.resizeTitle, description: v020.resizeDescription }],
    fixes: [{ emoji: "🔙", title: v020.backFixTitle, description: v020.backFixDescription }],
  },
  {
    version: "0.1.0",
    highlights: [
      { emoji: "✏️", title: v010.editTitle, description: v010.editDescription },
      { emoji: "🔗", title: v010.linksTitle, description: v010.linksDescription },
      { emoji: "🐙", title: v010.githubTitle, description: v010.githubDescription },
      { emoji: "📁", title: v010.folderTitle, description: v010.folderDescription },
      { emoji: "🖥️", title: v010.desktopTitle, description: v010.desktopDescription },
    ],
    fixes: [{ emoji: "🤫", title: v010.syncFixTitle, description: v010.syncFixDescription }],
  },
];
