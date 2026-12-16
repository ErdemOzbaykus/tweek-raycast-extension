/// <reference types="@raycast/api">

/* 🚧 🚧 🚧
 * This file is auto-generated from the extension's manifest.
 * Do not modify manually. Instead, update the `package.json` file.
 * 🚧 🚧 🚧 */

/* eslint-disable @typescript-eslint/ban-types */

type ExtensionPreferences = {
  /** Tweek Personal API Key / Access Token - Generate your Personal API Key in Tweek → Profile → API Settings. */
  "apiKey": string,
  /** Default Calendar Name or ID - Optional name or ID of your preferred default calendar. Leave empty to use your primary Tweek calendar. */
  "defaultCalendar": string,
  /** Hide Completed Tasks - Whether to hide completed tasks by default in the Dashboard and Search views. */
  "hideCompleted": boolean,
  /** Date Format - Preferred date display format across lists and details. */
  "dateFormat": "dd/MM/yyyy" | "MM/dd/yyyy",
  /** Week Starts On - First day of the week for weekly views and filters. */
  "weekStartsOn": "Monday" | "Sunday",
  /** Dashboard View - When enabled, the Tweek Dashboard opens as a monthly calendar instead of the task list. You can still switch to the task list from the calendar. */
  "defaultToMonthView": boolean,
  /** Default Task Color - Default color badge assigned to newly created tasks. */
  "defaultTaskColor": "blank" | "pink" | "yellowish" | "cornflower" | "mango" | "greenish" | "lilac" | "grey" | "black"
}

/** Preferences accessible in all the extension's commands */
declare type Preferences = ExtensionPreferences

declare namespace Preferences {
  /** Preferences accessible in the `dashboard` command */
  export type Dashboard = ExtensionPreferences & {}
  /** Preferences accessible in the `ask-tweek` command */
  export type AskTweek = ExtensionPreferences & {}
  /** Preferences accessible in the `quick-add` command */
  export type QuickAdd = ExtensionPreferences & {}
  /** Preferences accessible in the `search-tasks` command */
  export type SearchTasks = ExtensionPreferences & {}
  /** Preferences accessible in the `create-task` command */
  export type CreateTask = ExtensionPreferences & {}
}

declare namespace Preferences {
  namespace Widgets {
    export type TodayTasks = ExtensionPreferences & {
  /** Calendar Name or ID - Override the default calendar for this widget. */
  "widgetCalendar": string,
  /** Task Scope - Which dated tasks to show in the widget. */
  "scope": "today_and_overdue" | "today_only" | "this_week" | "upcoming_7_days",
  /** Layout - Display tasks as compact rows or cards. */
  "layout": "rows" | "tiles",
  /** Completed Tasks - Include completed tasks in the widget list. */
  "showCompleted": boolean
}
    export type TaskOverview = ExtensionPreferences & {
  /** Calendar Name or ID - Override the default calendar for this widget. */
  "widgetCalendar": string
}
    export type SomedayTasks = ExtensionPreferences & {
  /** Calendar Name or ID - Override the default calendar for this widget. */
  "widgetCalendar": string,
  /** Someday List Name or ID - Optional specific Someday list name or ID. Leave empty to include all visible lists. */
  "somedayList": string,
  /** Layout - Display Someday tasks as tiles or rows. */
  "layout": "tiles" | "rows"
}
    export type ActivityTrend = ExtensionPreferences & {
  /** Calendar Name or ID - Override the default calendar for this widget. */
  "widgetCalendar": string,
  /** Daily Goal - Target completed tasks per day (drawn as a dashed reference line; 0 to hide). */
  "dailyGoal": string
}
  }
}

declare namespace Arguments {
  /** Arguments passed to the `dashboard` command */
  export type Dashboard = {}
  /** Arguments passed to the `ask-tweek` command */
  export type AskTweek = {
  /** What's on my plate this week? */
  "prompt": string
}
  /** Arguments passed to the `quick-add` command */
  export type QuickAdd = {
  /** Buy milk @today #pink */
  "text": string,
  /** today, tomorrow, or YYYY-MM-DD */
  "date": string,
  /** Optional note or details */
  "note": string
}
  /** Arguments passed to the `search-tasks` command */
  export type SearchTasks = {}
  /** Arguments passed to the `create-task` command */
  export type CreateTask = {}
}

