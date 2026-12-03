import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, screen, waitFor, within } from "storybook/test";
import type { MyDayTask } from "./MyDayTypes";
import { MyDayView as Component } from "./MyDayView";
import type { MyDayViewProps as Props } from "./MyDayView";
import { ALL_CONTEXTS, findContext } from "~/core/contexts/KlartContext";
import { SHOPPING_KIND_COLORS } from "~/core/shopping/ShoppingList";
import { taskPath } from "~/core/sync/FolderSync";
import { buildTodayView } from "~/core/tasks/AgentViews";
import type { DisplayOptions } from "~/core/tasks/DisplayOptions";
import { MINIMAL_DISPLAY_OPTIONS } from "~/core/tasks/DisplayOptions";
import { addDays } from "~/core/tasks/LocalDate";
import { isUrgentSuggestion, rankSuggestions, selectDueSuggestions, buildSuggestions } from "~/core/tasks/Suggestions";
import type { Task } from "~/core/tasks/Task";
import { DEMO_DATA, DEMO_TODAY } from "~/storybook/data/KlartDemoData";
import { demoSyncOverview } from "~/storybook/data/SyncDemoData";
import { ShoppingView } from "~/views/shopping/ShoppingView";

const inToday = new Set(DEMO_DATA.days[DEMO_TODAY]!.items.map((item) => item.taskId));

function toRow(task: Task): MyDayTask {
  const context = findContext(DEMO_DATA.contexts, task.context)!;
  const list = task.shopping ? DEMO_DATA.lists[task.shopping.listId] : undefined;
  return {
    id: task.id,
    title: task.title,
    done: task.status === "done",
    important: task.important,
    due: task.due,
    remindAt: task.remindAt,
    repeat: task.repeat,
    tags: task.tags.filter((tag) => tag !== context.tag),
    links: task.links,
    hasNotes: !!task.notes.trim(),
    notes: task.notes,
    contextName: context.name,
    contextColor: context.color,
    isInMyDay: inToday.has(task.id),
    shopping: list ? { listName: list.name, color: SHOPPING_KIND_COLORS[list.kind] } : undefined,
  };
}

/** Builds view props from the design's sample data with the real ranking logic. */
function buildArgs(contextId: string): Props {
  const tasks = Object.values(DEMO_DATA.tasks).filter(
    (task) => contextId === ALL_CONTEXTS || task.context === contextId
  );
  const dayTasks = DEMO_DATA.days[DEMO_TODAY]!.items.flatMap((item) => tasks.filter((task) => task.id === item.taskId));
  const suggestionInput = {
    tasks,
    today: DEMO_TODAY,
    todayDay: DEMO_DATA.days[DEMO_TODAY],
    yesterdayDay: DEMO_DATA.days[addDays(DEMO_TODAY, -1)],
    contextTags: DEMO_DATA.contexts.map((context) => context.tag),
  };
  const groups = buildSuggestions(suggestionInput);
  const ranked = rankSuggestions(suggestionInput);
  const selected = findContext(DEMO_DATA.contexts, contextId);
  const open = tasks.filter((task) => task.status === "open");
  const tagCounts = new Map<string, number>();
  open.forEach((task) => task.tags.forEach((tag) => tagCounts.set(tag, (tagCounts.get(tag) ?? 0) + 1)));

  return {
    today: DEMO_TODAY,
    context: {
      options: [
        { id: ALL_CONTEXTS, name: "All contexts", color: "all", dayCount: 3, shortcut: "0" },
        ...DEMO_DATA.contexts.map((context, index) => ({
          id: context.id,
          name: context.name,
          color: context.color,
          dayCount: 1,
          shortcut: String(index + 1),
        })),
      ],
      selectedId: contextId,
      selectedName: selected?.name ?? "All contexts",
      selectedColor: selected?.color ?? "all",
      onSelect: fn(),
      onManage: fn(),
    },
    search: { value: "", onChange: fn() },
    smartViews: {
      items: [
        { id: "day", count: dayTasks.filter((task) => task.status === "open").length },
        { id: "important", count: open.filter((task) => task.important).length },
        { id: "planned", count: open.filter((task) => task.due).length },
        { id: "tasks", count: open.length },
      ],
      active: "day",
      onSelect: fn(),
    },
    tags: {
      items: [...tagCounts.entries()].map(([tag, count]) => ({ tag, count })).sort((a, b) => b.count - a.count),
      active: null,
      onSelect: fn(),
    },
    sync: {
      overview: demoSyncOverview({
        state: "synced",
        method: "folder",
        folderName: "OneDrive/Klart",
        lastSyncedAt: "2026-10-21T09:58:00Z",
      }),
      onPress: fn(),
    },
    shopping: { count: 11, isActive: false, onOpen: fn() },
    tasks: dayTasks.filter((task) => task.status === "open").map(toRow),
    doneTasks: dayTasks.filter((task) => task.status === "done").map(toRow),
    showContextOnTasks: contextId === ALL_CONTEXTS,
    taskActions: {
      onToggleDone: fn(),
      onToggleImportant: fn(),
      onAddToMyDay: fn(),
      onRemoveFromMyDay: fn(),
      onToggleCarryOver: fn(),
      onArchive: fn(),
      onOpen: fn(),
      onMoveInMyDay: fn(),
    },
    quickAdd: { value: "", onChange: fn(), onSubmit: fn(), preview: null },
    suggestions: {
      items: ranked.map(({ task, reason, why, kinds }) => {
        const row = toRow(task);
        return {
          id: row.id,
          title: row.title,
          contextColor: row.contextColor,
          contextName: row.contextName,
          important: row.important,
          tags: row.tags,
          reason,
          why,
          kinds,
        };
      }),
      count: ranked.length,
      urgentCount: ranked.filter(isUrgentSuggestion).length,
      dueCount: selectDueSuggestions(groups).length,
      snoozedCount: 0,
      isAvailable: true,
      isOpen: true,
      onToggle: fn(),
      onAdd: fn(),
      onAddAllDue: fn(),
      onSnooze: fn(),
      onUndoSnooze: fn(),
      onComplete: fn(),
    },
    editor: {
      task: null,
      today: DEMO_TODAY,
      contexts: DEMO_DATA.contexts.map((context) => ({ id: context.id, name: context.name, color: context.color })),
      onChange: fn(),
      onToggleDone: fn(),
      onToggleImportant: fn(),
      onToggleMyDay: fn(),
      onArchive: fn(),
      onClose: fn(),
    },
    agentJson: JSON.stringify(buildTodayView(DEMO_DATA, DEMO_TODAY, "2026-10-21T10:00:00Z"), null, 2),
    display: { options: MINIMAL_DISPLAY_OPTIONS, onChange: fn() },
    sidebar: { isCollapsed: false, onToggle: fn(), onSearch: fn() },
    onOpenSettings: fn(),
    onOpenNotifications: fn(),
  };
}

const meta: Meta<typeof Component> = {
  component: Component,
  title: "Views/My Day",
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Personal: Story = {
  args: buildArgs("personal"),
  parameters: { viewport: { value: "full" } },
};

export const Work: Story = {
  args: buildArgs("work"),
};

export const AllContexts: Story = {
  args: buildArgs(ALL_CONTEXTS),
};

/** Planned: every dated task in sections by due date, overdue first. Only the sun puts one in My Day. */
export const Planned: Story = (() => {
  const base = buildArgs(ALL_CONTEXTS);
  const planned = Object.values(DEMO_DATA.tasks)
    .filter((task) => task.status === "open" && task.due)
    .sort((a, b) => a.due!.localeCompare(b.due!))
    .map(toRow);
  return {
    args: {
      ...base,
      smartViews: { ...base.smartViews, active: "planned" },
      tasks: planned,
      doneTasks: [],
      suggestions: { ...base.suggestions, isAvailable: false, isOpen: false },
    },
    play: async ({ canvasElement }) => {
      const tasks = within(canvasElement).getByTestId("my-day__tasks");
      const sections = within(tasks).getAllByRole("region");
      await expect(sections.map((section) => section.getAttribute("data-testid"))).toEqual([
        "my-day__planned-overdue",
        "my-day__planned-today",
        "my-day__planned-tomorrow",
        "my-day__planned-week",
        "my-day__planned-later",
      ]);
      await expect(within(sections[0]!).getByRole("heading")).toHaveTextContent("Overdue");
      await expect(within(sections[0]!).getByText("Find more tasks to create")).toBeVisible();
      // Planned already shows what's coming up, so there's no suggestions panel or toggle.
      await expect(within(canvasElement).queryByTestId("my-day__toggle-suggestions")).toBeNull();
      await expect(within(canvasElement).queryByTestId("suggestion-list")).toBeNull();
    },
  };
})();

/** Shopping takes My Day's place beside the sidebar; the suggestions panel goes with My Day. */
export const ShoppingPage: Story = {
  args: {
    ...buildArgs("personal"),
    shopping: { count: 11, isActive: true, onOpen: fn() },
    page: (
      <ShoppingView
        today={DEMO_TODAY}
        openGroups={[]}
        doneLists={[]}
        listSort={{ value: "newest", options: ["newest", "name", "kind"], onChange: fn() }}
        itemSort={{ value: "category", options: ["category", "name", "added"], onChange: fn() }}
        selected={null}
        isListShownOnPhone={false}
        onSelectList={fn()}
        onBackToLists={fn()}
        newList={{ onCreate: fn() }}
        draft={{ value: "", onChange: fn(), onSubmit: fn(), preview: null }}
        moveTargets={[]}
        itemEditor={{ item: null, color: "green", showCategory: true, onChange: fn(), onClose: fn() }}
        listActions={{
          onOpenItem: fn(),
          onToggleBought: fn(),
          onToggleImportant: fn(),
          onToggleItemMyDay: fn(),
          onRemoveItem: fn(),
          onComplete: fn(),
          onReopen: fn(),
          onRename: fn(),
          onDelete: fn(),
        }}
      />
    ),
  },
  parameters: { viewport: { value: "full" } },
  play: async ({ canvas }) => {
    await expect(canvas.getByTestId("sidebar__shopping")).toHaveAttribute("aria-current", "page");
    await expect(canvas.getByTestId("sidebar__view-day")).not.toHaveAttribute("aria-current");
    await expect(canvas.getByRole("heading", { name: "Shopping", level: 1 })).toBeVisible();
    await expect(canvas.queryByRole("complementary", { name: "Suggestions" })).toBeNull();
  },
};

/** Automations turned on in Settings: Run runs them all, the chevron runs one. */
export const WithAutomations: Story = {
  args: {
    ...buildArgs("work"),
    // Closed so the suggestions sheet doesn't cover the header at narrow test viewports.
    suggestions: { ...buildArgs("work").suggestions, isOpen: false },
    automations: {
      items: [
        { id: "a", name: "Collect work tasks" },
        { id: "b", name: "n8n morning flow" },
      ],
      isRunning: false,
      onRunAll: fn(),
      onRun: fn(),
    },
  },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByTestId("my-day__run-automations"));
    await expect(args.automations?.onRunAll).toHaveBeenCalled();
    await userEvent.click(canvas.getByTestId("my-day__automations-menu"));
    await userEvent.click(await screen.findByRole("menuitem", { name: "n8n morning flow" }));
    await expect(args.automations?.onRun).toHaveBeenCalledWith("b");
  },
};

/** One automation: no menu. While it runs the button shows a spinner and is disabled. */
export const RunningAutomation: Story = {
  args: {
    ...buildArgs("work"),
    automations: { items: [{ id: "a", name: "Collect work tasks" }], isRunning: true, onRunAll: fn(), onRun: fn() },
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByTestId("my-day__run-automations")).toBeDisabled();
    await expect(canvas.queryByTestId("my-day__automations-menu")).toBeNull();
  },
};

function withDisplay(context: string, options: Partial<DisplayOptions>): Props {
  const args = buildArgs(context);
  return { ...args, display: { ...args.display, options: { ...MINIMAL_DISPLAY_OPTIONS, ...options } } };
}

export const WithAgentJson: Story = {
  args: withDisplay("work", { agentJson: true }),
};

/** Every task's tags shown, as with Display › Tags on tasks. Off, they appear on hover or focus. */
export const WithTags: Story = {
  args: withDisplay("personal", { taskTags: true }),
};

/** Display › Tag filter on: the tag list in the sidebar, or the chips on phones. */
export const WithTagFilter: Story = {
  args: withDisplay("personal", { tagFilter: true }),
};

/** Display › Dates & reminders, Note marker and Link buttons off: just titles. */
export const TitlesOnly: Story = {
  args: withDisplay("work", { details: false, notes: false, links: false }),
};

/** The Display menu flips an option and resets to the minimal view. */
export const DisplayMenu: Story = {
  // Closed so the suggestions sheet doesn't cover the page at narrow test viewports.
  args: { ...buildArgs("personal"), suggestions: { ...buildArgs("personal").suggestions, isOpen: false } },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByTestId("my-day__display"));
    const option = await screen.findByTestId("my-day__display-taskTags");
    await userEvent.click(within(option).getByRole("switch"));
    await expect(args.display.onChange).toHaveBeenCalledWith({ ...MINIMAL_DISPLAY_OPTIONS, taskTags: true });
    await userEvent.click(screen.getByTestId("my-day__display-minimal"));
    await expect(args.display.onChange).toHaveBeenLastCalledWith(MINIMAL_DISPLAY_OPTIONS);
  },
};

/** The completed list starts folded; its button expands it via Display › Completed tasks. */
export const CompletedFolded: Story = {
  args: { ...buildArgs("personal"), suggestions: { ...buildArgs("personal").suggestions, isOpen: false } },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByTestId("my-day__toggle-completed"));
    await expect(args.display.onChange).toHaveBeenCalledWith({ ...MINIMAL_DISPLAY_OPTIONS, completed: true });
  },
};

/** The sidebar folded to a rail of icons, with ⌘\ or its own button. Desktop widths only. */
export const CollapsedSidebar: Story = {
  args: { ...buildArgs("personal"), sidebar: { isCollapsed: true, onToggle: fn(), onSearch: fn() } },
  parameters: { viewport: { value: "full" } },
  play: async ({ args, canvas }) => {
    // The rail only shows at desktop widths, so press it directly rather than through the pointer.
    canvas.getByTestId("rail__settings").click();
    await expect(args.onOpenSettings).toHaveBeenCalled();
  },
};

/** Settings sits above the sync status at the bottom of the sidebar. Desktop widths only. */
export const SidebarSettings: Story = {
  args: buildArgs("personal"),
  parameters: { viewport: { value: "full" } },
  play: async ({ args, canvas }) => {
    canvas.getByTestId("my-day__settings").click();
    await expect(args.onOpenSettings).toHaveBeenCalled();
  },
};

/** Alt with arrow up or down on a task's title moves it, as does pressing and dragging it. */
export const ReorderWithKeyboard: Story = {
  args: { ...buildArgs(ALL_CONTEXTS), suggestions: { ...buildArgs(ALL_CONTEXTS).suggestions, isOpen: false } },
  play: async ({ args, canvas, userEvent }) => {
    const [firstTitle] = canvas.getAllByTestId("task-row__open");
    firstTitle!.focus();
    await userEvent.keyboard("{Alt>}{ArrowDown}{/Alt}");
    await expect(args.taskActions.onMoveInMyDay).toHaveBeenCalledWith(args.tasks[0]!.id, args.tasks[1]!.id, "after");
  },
};

export const WithQuickAddPreview: Story = {
  args: {
    ...buildArgs("personal"),
    quickAdd: {
      value: "#work #acme @fri ^09:00 ! prepare sprint planning",
      onChange: fn(),
      onSubmit: fn(),
      preview: {
        title: "Prepare sprint planning",
        contextName: "Work",
        contextColor: "orange",
        due: "2026-10-23",
        remindAt: "2026-10-23T09:00",
        repeat: null,
        important: true,
        tags: ["acme"],
        links: [],
      },
    },
  },
};

export const Empty: Story = {
  args: {
    ...buildArgs("personal"),
    tasks: [],
    doneTasks: [],
    suggestions: { ...buildArgs("personal").suggestions, items: [], count: 0, urgentCount: 0, dueCount: 0 },
  },
};

export const Phone: Story = {
  args: { ...buildArgs("personal"), suggestions: { ...buildArgs("personal").suggestions, isOpen: false } },
  globals: { viewport: { value: "iphonex" } },
};

/** The menu button opens the navigation drawer; picking a view or Settings closes it behind the action. */
export const PhoneNavigation: Story = {
  args: { ...buildArgs("personal"), suggestions: { ...buildArgs("personal").suggestions, isOpen: false } },
  globals: { viewport: { value: "iphonex" } },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByTestId("my-day__open-nav"));
    await userEvent.click(await screen.findByTestId("nav-drawer__view-important"));
    await expect(args.smartViews.onSelect).toHaveBeenCalledWith("important");

    await userEvent.click(canvas.getByTestId("my-day__open-nav"));
    await userEvent.click(await screen.findByTestId("nav-drawer__settings"));
    await expect(args.onOpenSettings).toHaveBeenCalled();
  },
};

export const CompleteFromMyDay: Story = {
  // Closed so the bottom sheet doesn't cover the list at narrow test viewports.
  args: { ...buildArgs("personal"), suggestions: { ...buildArgs("personal").suggestions, isOpen: false } },
  play: async ({ args, canvas, userEvent }) => {
    const [firstToggle] = canvas.getAllByTestId("task-row__toggle");
    await userEvent.click(firstToggle!);
    // The check animates before the task is marked done.
    await waitFor(() => expect(args.taskActions.onToggleDone).toHaveBeenCalledWith("p8", true), { timeout: 2000 });
  },
};

/** The first My Day task open in the editor, which takes the suggestions panel's place on wide screens. */
function buildEditingArgs(): Props {
  const args = buildArgs("personal");
  const task = DEMO_DATA.tasks[args.tasks[0]!.id]!;
  const row = toRow(task);
  return {
    ...args,
    editor: {
      ...args.editor,
      task: {
        id: task.id,
        title: task.title,
        done: row.done,
        important: task.important,
        due: task.due,
        remindAt: task.remindAt,
        repeat: task.repeat ?? null,
        tags: row.tags,
        links: task.links,
        notes: task.notes,
        contextId: task.context,
        contextColor: row.contextColor,
        isInMyDay: row.isInMyDay,
        file: taskPath(task),
      },
    },
  };
}

export const Editing: Story = {
  args: buildEditingArgs(),
  parameters: { viewport: { value: "full" } },
};

/** On phones a tap shows the task's details in a sheet; Edit there opens the editor. */
export const OpenTaskFromList: Story = {
  args: { ...buildArgs("personal"), suggestions: { ...buildArgs("personal").suggestions, isOpen: false } },
  globals: { viewport: { value: "iphonex" } },
  play: async ({ args, canvas, userEvent }) => {
    const [firstOpen] = canvas.getAllByTestId("task-row__open");
    await userEvent.click(firstOpen!);
    await expect(await screen.findByTestId("task-details__title")).toHaveTextContent(args.tasks[0]!.title);
    await expect(args.taskActions.onOpen).not.toHaveBeenCalled();

    await userEvent.click(screen.getByTestId("task-details__edit"));
    await expect(args.taskActions.onOpen).toHaveBeenCalledWith("p8");
  },
};

export const EditingPhone: Story = {
  args: { ...buildEditingArgs(), suggestions: { ...buildEditingArgs().suggestions, isOpen: false } },
  globals: { viewport: { value: "iphonex" } },
};
