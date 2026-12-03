import { useMemo, useState } from "react";
import { toast } from "@heroui/react";
import { useBreakpoint } from "@package/react";
import { useAtom, useAtomValue, useSetAtom } from "jotai";
import { useIntl } from "react-intl";
import type { ContextSwitcherOption } from "~/components/actions/context-switcher/ContextSwitcher";
import type { SuggestionItem } from "~/components/display/suggestion-list/SuggestionList";
import { formatDue } from "~/components/display/task-row/TaskDateFormat";
import type { TaskEditorTask } from "~/components/input/task-editor/TaskEditor";
import { useAutomations } from "~/core/automations/UseAutomations";
import type { KlartContext } from "~/core/contexts/KlartContext";
import { ALL_CONTEXTS, findContext } from "~/core/contexts/KlartContext";
import { canUpdateApp, updateApp } from "~/core/pwa/UpdateApp";
import { useHierarchyNavigation } from "~/core/routes/UseHierarchyNavigation";
import type { SettingsSectionId } from "~/core/settings/SettingsSection";
import type { ShoppingList } from "~/core/shopping/ShoppingList";
import { SHOPPING_KIND_COLORS } from "~/core/shopping/ShoppingList";
import { useShopping } from "~/core/shopping/UseShopping";
import { taskPath } from "~/core/sync/FolderSync";
import { useFolderSync } from "~/core/sync/UseFolderSync";
import {
  displayOptionsAtom,
  klartDataAtom,
  searchFocusRequestAtom,
  showSuggestionsAtom,
  sidebarCollapsedAtom,
  snoozedSuggestionsAtom,
} from "~/core/tasks/KlartAtoms";
import type { TaskPatch } from "~/core/tasks/KlartData";
import { parseQuickAdd, placeQuickAdd } from "~/core/tasks/QuickAdd";
import { getSnoozedToday, isUrgentSuggestion, selectDueSuggestions } from "~/core/tasks/Suggestions";
import type { Task } from "~/core/tasks/Task";
import { useKlartActions } from "~/core/tasks/UseKlartActions";
import { useMyDay } from "~/core/tasks/UseMyDay";
import { useTask } from "~/core/tasks/UseTask";
import type { MyDayTask, MyDayTaskEditorProps } from "~/views/my-day/MyDayTypes";
import type { MyDayViewProps } from "~/views/my-day/MyDayView";

function toMyDayTask(
  task: Task,
  contexts: KlartContext[],
  inTodayIds: Set<string>,
  lists: Record<string, ShoppingList> = {}
): MyDayTask {
  const context = findContext(contexts, task.context);
  const list = task.shopping ? lists[task.shopping.listId] : undefined;
  const isListShown = !!list && !list.deletedAt;
  return {
    id: task.id,
    title: task.title,
    done: task.status === "done",
    important: task.important,
    due: task.due,
    remindAt: task.remindAt,
    repeat: task.repeat,
    tags: task.tags.filter((tag) => tag !== context?.tag),
    links: task.links,
    hasNotes: !!task.notes.trim(),
    notes: task.notes,
    contextName: context?.name ?? task.context,
    contextColor: context?.color ?? "blue",
    isInMyDay: inTodayIds.has(task.id),
    shopping: isListShown ? { listName: list.name, color: SHOPPING_KIND_COLORS[list.kind] } : undefined,
  };
}

function toEditorTask(task: Task, contexts: KlartContext[], inTodayIds: Set<string>): TaskEditorTask {
  const context = findContext(contexts, task.context);
  return {
    id: task.id,
    title: task.title,
    done: task.status === "done",
    important: task.important,
    due: task.due,
    remindAt: task.remindAt,
    repeat: task.repeat ?? null,
    tags: task.tags.filter((tag) => tag !== context?.tag),
    links: task.links,
    notes: task.notes,
    contextId: task.context,
    contextColor: context?.color ?? "blue",
    isInMyDay: inTodayIds.has(task.id),
    file: taskPath(task),
  };
}

/** Builds My Day's props. On the `shop` page the sidebar is shared, and picking a view or tag leaves Shopping. */
export function useMyDayRoute(editingId: string | null, page: "day" | "shop" = "day"): MyDayViewProps {
  const intl = useIntl();
  const navigation = useHierarchyNavigation();
  const myDay = useMyDay();
  const actions = useKlartActions();
  const sync = useFolderSync();
  const isWide = useBreakpoint("xl");
  const [showSuggestions, setShowSuggestions] = useAtom(showSuggestionsAtom);
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const [snoozes, setSnoozes] = useAtom(snoozedSuggestionsAtom);
  const [displayOptions, setDisplayOptions] = useAtom(displayOptionsAtom);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useAtom(sidebarCollapsedAtom);
  const requestSearchFocus = useSetAtom(searchFocusRequestAtom);
  const [draft, setDraft] = useState("");
  const editingTask = useTask(editingId);
  const { lists, tasks: allTasks } = useAtomValue(klartDataAtom);
  const shopping = useShopping();
  const automations = useAutomations();

  const { contexts, currentContext, today, inTodayIds, carryOverIds } = myDay;
  const selected = findContext(contexts, currentContext);
  const allName = intl.formatMessage({
    description: "MyDay - name of the built-in view showing every context",
    defaultMessage: "All contexts",
    id: "6JfLsW",
  });

  function openSettings(section?: SettingsSectionId): void {
    navigation.down({ to: "/settings", search: section ? { section } : {} });
  }

  function openShopping(listId?: string): void {
    navigation.down({ to: "/shopping", search: listId ? { list: listId } : {} });
  }

  function leaveShopping(): void {
    if (page === "shop") {
      // From a list opened from the lists, this pops both, so Back doesn't return to Shopping.
      navigation.upTo({ to: "/" });
    }
  }

  function openTask(taskId: string): void {
    if (taskId === editingId) {
      return;
    }
    // A task made from a shopping list opens the list, where the item is edited.
    const listId = allTasks[taskId]?.shopping?.listId;
    if (listId && lists[listId] && !lists[listId].deletedAt) {
      openShopping(listId);
      return;
    }
    // Switching tasks replaces the entry, so Back from any task lands on the list.
    const open = editingId ? navigation.across : navigation.down;
    open({ to: "/", search: { task: taskId } });
  }

  function closeTask(): void {
    if (editingId) {
      navigation.up({ to: "/" });
    }
  }

  const contextOptions = useMemo<ContextSwitcherOption[]>(
    () => [
      {
        id: ALL_CONTEXTS,
        name: allName,
        color: "all",
        dayCount: myDay.dayCountByContext[ALL_CONTEXTS] ?? 0,
        shortcut: "0",
      },
      ...contexts.map((context, index) => ({
        id: context.id,
        name: context.name,
        color: context.color,
        dayCount: myDay.dayCountByContext[context.id] ?? 0,
        shortcut: index < 9 ? String(index + 1) : undefined,
      })),
    ],
    [allName, contexts, myDay.dayCountByContext]
  );

  const suggestionItems = useMemo<SuggestionItem[]>(
    () =>
      myDay.rankedSuggestions.map(({ task, reason, why, kinds }) => {
        const row = toMyDayTask(task, contexts, inTodayIds);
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
    [contexts, inTodayIds, myDay.rankedSuggestions]
  );
  const dueSuggestions = selectDueSuggestions(myDay.suggestionGroups);

  const editor: MyDayTaskEditorProps = {
    task: editingTask ? toEditorTask(editingTask, contexts, inTodayIds) : null,
    today,
    contexts: contexts.map((context) => ({ id: context.id, name: context.name, color: context.color })),
    onChange: ({ contextId, ...rest }) => {
      if (!editingTask) {
        return;
      }
      const context = findContext(contexts, editingTask.context);
      // The editor hides the context's routing tag; keep it on the task unless the task moves context.
      const keepsTag = !contextId && !!context && editingTask.tags.includes(context.tag);
      const patch: TaskPatch = { ...rest };
      if (rest.tags) {
        patch.tags = keepsTag ? [context.tag, ...rest.tags.filter((tag) => tag !== context.tag)] : rest.tags;
      }
      if (contextId && contextId !== editingTask.context) {
        patch.context = contextId;
        patch.tags = (patch.tags ?? editingTask.tags).filter((tag) => tag !== context?.tag);
      }
      actions.updateTask(editingTask.id, patch);
    },
    onToggleDone: () => editingTask && actions.setDone(editingTask.id, editingTask.status !== "done"),
    onToggleImportant: () => editingTask && actions.toggleImportant(editingTask.id),
    onToggleMyDay: () => {
      if (!editingTask) {
        return;
      }
      if (inTodayIds.has(editingTask.id)) {
        actions.removeFromToday(editingTask.id);
      } else {
        actions.addToToday([{ taskId: editingTask.id, reason: null, addedBy: "user" }]);
      }
    },
    onArchive: () => {
      if (editingTask) {
        actions.archive(editingTask.id);
        closeTask();
      }
    },
    onClose: closeTask,
  };

  // The preview shows the task as the current view will add it (Planned dates it today, Important stars it).
  const parsed = draft.trim()
    ? placeQuickAdd(parseQuickAdd(draft, { today, contexts, currentContext }), myDay.smartView, today).task
    : null;
  const parsedContext = parsed ? findContext(contexts, parsed.context) : undefined;

  return {
    today,
    context: {
      options: contextOptions,
      selectedId: currentContext,
      selectedName: selected?.name ?? allName,
      selectedColor: selected?.color ?? "all",
      onSelect: (id) => {
        myDay.setCurrentContext(id);
        myDay.setTag(null);
      },
      onManage: () => openSettings("contexts"),
    },
    search: {
      value: myDay.search,
      onChange: myDay.setSearch,
      focusRequest: myDay.searchFocusRequest,
      tags: myDay.searchTags,
    },
    smartViews: {
      items: (["day", "important", "planned", "tasks"] as const).map((id) => ({ id, count: myDay.smartCounts[id] })),
      active: myDay.smartView,
      onSelect: (view) => {
        myDay.setSmartView(view);
        leaveShopping();
      },
    },
    tags: {
      items: myDay.tags,
      active: myDay.tag,
      onSelect: (tag) => {
        myDay.setTag(tag);
        leaveShopping();
      },
    },
    sync: {
      overview: sync.overview,
      onPress: () => {
        if (sync.overview.state === "needs-permission") {
          void sync.reconnect();
        } else if (sync.overview.state === "outdated" && canUpdateApp()) {
          void updateApp();
        } else {
          openSettings("sync");
        }
      },
    },
    shopping: {
      count: shopping.itemsLeft,
      isActive: page === "shop",
      onOpen: () => page === "day" && openShopping(),
    },
    tasks: myDay.listTasks.map((task) => ({
      ...toMyDayTask(task, contexts, inTodayIds, lists),
      isCarryOver: carryOverIds.has(task.id),
    })),
    doneTasks:
      myDay.smartView === "day" ? myDay.doneTasks.map((task) => toMyDayTask(task, contexts, inTodayIds, lists)) : [],
    showContextOnTasks: currentContext === ALL_CONTEXTS,
    taskActions: {
      onToggleDone: actions.setDone,
      onToggleImportant: actions.toggleImportant,
      onAddToMyDay: (taskId) => actions.addToToday([{ taskId, reason: null, addedBy: "user" }]),
      onRemoveFromMyDay: actions.removeFromToday,
      onToggleCarryOver: actions.toggleCarryOver,
      onArchive: (taskId) => {
        actions.archive(taskId);
        if (taskId === editingId) {
          closeTask();
        }
      },
      onOpen: (taskId) => {
        openTask(taskId);
        setIsSheetOpen(false);
      },
      onMoveInMyDay: actions.moveInToday,
    },
    quickAdd: {
      value: draft,
      onChange: setDraft,
      onSubmit: () => {
        const added = actions.quickAdd(draft);
        if (!added) {
          return;
        }
        setDraft("");
        if (myDay.smartView === "day" && !added.inMyDay && added.task.due) {
          // A recurring task starting later leaves My Day's list, so say where it went.
          toast(
            intl.formatMessage(
              {
                description: "MyDayRoute - toast when a recurring task added in My Day goes to Planned instead",
                defaultMessage: "Added to Planned, due {date}",
                id: "ZZSERg",
              },
              { date: formatDue(intl, added.task.due, today) }
            )
          );
        }
      },
      preview: parsed
        ? {
            title: parsed.title,
            contextName: parsedContext?.name ?? parsed.context,
            contextColor: parsedContext?.color ?? "blue",
            due: parsed.due,
            remindAt: parsed.remindAt,
            repeat: parsed.repeat,
            important: parsed.important,
            tags: parsed.tags.filter((tag) => tag !== parsedContext?.tag),
            links: parsed.links,
          }
        : null,
    },
    suggestions: {
      items: suggestionItems,
      count: suggestionItems.length,
      urgentCount: myDay.rankedSuggestions.filter(isUrgentSuggestion).length,
      dueCount: dueSuggestions.length,
      snoozedCount: myDay.snoozedCount,
      // Planned already lists what's coming up, so suggesting the same tasks for today is noise there.
      isAvailable: myDay.smartView !== "planned",
      // On wide screens the editor replaces the panel, so the toggle closes the editor and brings suggestions back.
      isOpen: myDay.smartView !== "planned" && (isWide ? showSuggestions && !editor.task : isSheetOpen),
      onToggle: () => {
        if (!isWide) {
          setIsSheetOpen(!isSheetOpen);
        } else if (editor.task) {
          closeTask();
          setShowSuggestions(true);
        } else {
          setShowSuggestions(!showSuggestions);
        }
      },
      onAdd: (taskId, reason) => actions.addToToday([{ taskId, reason }]),
      onAddAllDue: () => actions.addToToday(dueSuggestions.map(({ task, reason }) => ({ taskId: task.id, reason }))),
      onSnooze: (taskId) => {
        // Rewritten from today's entries only, so yesterday's don't pile up.
        const kept = [...getSnoozedToday(snoozes, today), taskId];
        setSnoozes(Object.fromEntries(kept.map((id) => [id, today])));
      },
      onUndoSnooze: () => setSnoozes({}),
      onComplete: (taskId) => actions.setDone(taskId, true),
    },
    editor,
    agentJson: displayOptions.agentJson ? JSON.stringify(myDay.todayView, null, 2) : "",
    display: { options: displayOptions, onChange: setDisplayOptions },
    sidebar: {
      isCollapsed: isSidebarCollapsed,
      onToggle: () => setIsSidebarCollapsed(!isSidebarCollapsed),
      onSearch: () => {
        setIsSidebarCollapsed(false);
        requestSearchFocus((current) => current + 1);
      },
    },
    onOpenSettings: () => openSettings(),
    onOpenNotifications: () => openSettings("notifications"),
    automations:
      automations.settings.showButton && automations.runnable.length > 0
        ? {
            items: automations.runnable.map(({ id, name }) => ({ id, name })),
            isRunning: automations.isRunning,
            onRunAll: automations.runAll,
            onRun: automations.run,
          }
        : undefined,
  };
}
