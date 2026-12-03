import { useCallback, useMemo } from "react";
import { useAtomValue, useSetAtom } from "jotai";
import type { DayItemSource, SuggestionReason } from "./Day";
import { currentContextAtom, klartDataAtom, smartViewAtom, todayAtom, visibleKlartDataAtom } from "./KlartAtoms";
import type { KlartData, TaskPatch } from "./KlartData";
import {
  addContext,
  addToDay,
  archiveTask,
  createTask,
  moveContext,
  moveDayItemNextTo,
  removeContext,
  removeFromDay,
  setTaskDone,
  toggleCarryOver,
  updateContext,
  updateTask,
} from "./KlartData";
import { parseQuickAdd, placeQuickAdd } from "./QuickAdd";
import type { Task } from "./Task";
import type { ContextColor, KlartContext } from "~/core/contexts/KlartContext";
import { createContextId, toContextTag } from "~/core/contexts/KlartContext";
import { reconcileShoppingTasks } from "~/core/shopping/ShoppingData";

export interface KlartActions {
  /**
   * Parses a quick-add line and creates the task, in today's My Day when added from there and due by today (see
   * `placeQuickAdd`). Returns the created task and where it went, or `null` for an empty title.
   */
  quickAdd: (text: string) => { task: Task; inMyDay: boolean } | null;
  setDone: (taskId: string, done: boolean) => void;
  toggleImportant: (taskId: string) => void;
  updateTask: (taskId: string, patch: TaskPatch) => void;
  archive: (taskId: string) => void;
  addToToday: (items: { taskId: string; reason: SuggestionReason | null; addedBy?: DayItemSource }[]) => void;
  removeFromToday: (taskId: string) => void;
  /** Marks or unmarks a task in today's My Day to be passed on to tomorrow's. */
  toggleCarryOver: (taskId: string) => void;
  /** Reorders today's My Day: puts a task just before or after another one. */
  moveInToday: (taskId: string, targetId: string, position: "before" | "after") => void;
  createContext: (name: string, color: ContextColor) => KlartContext;
  updateContext: (id: string, patch: Partial<Omit<KlartContext, "id">>) => void;
  removeContext: (id: string) => void;
  moveContext: (id: string, direction: -1 | 1) => void;
}

/**
 * All mutations of Klart's data. Each one stamps `updatedAt` so sync can resolve conflicts, and carries task
 * changes over to linked shopping items (completing "Buy: milk" marks the milk bought).
 */
export function useKlartActions(): KlartActions {
  const setData = useSetAtom(klartDataAtom);
  const data = useAtomValue(klartDataAtom);
  // Quick add routes among the contexts this device shows, so a task never lands in a hidden one.
  const { contexts: visibleContexts } = useAtomValue(visibleKlartDataAtom);
  const currentContext = useAtomValue(currentContextAtom);
  const today = useAtomValue(todayAtom);
  const smartView = useAtomValue(smartViewAtom);

  const change = useCallback(
    (fn: (current: KlartData, now: Date) => KlartData) => {
      setData((current) => reconcileShoppingTasks(fn(current, new Date())));
    },
    [setData]
  );

  const quickAdd = useCallback(
    (text: string): { task: Task; inMyDay: boolean } | null => {
      const placed = placeQuickAdd(
        parseQuickAdd(text, { today, contexts: visibleContexts, currentContext }),
        smartView,
        today
      );
      if (!placed.task.title) {
        return null;
      }
      const task = createTask(placed.task, new Date());
      change((current, now) => {
        const withTask = { ...current, tasks: { ...current.tasks, [task.id]: task } };
        return placed.inMyDay
          ? addToDay(withTask, today, [{ taskId: task.id, addedBy: "quick_add", reason: null }], now)
          : withTask;
      });
      return { task, inMyDay: placed.inMyDay };
    },
    [change, currentContext, visibleContexts, smartView, today]
  );

  return useMemo(
    () => ({
      quickAdd,
      setDone: (taskId, done) => change((current, now) => setTaskDone(current, taskId, done, now)),
      toggleImportant: (taskId) =>
        change((current, now) => updateTask(current, taskId, { important: !current.tasks[taskId]?.important }, now)),
      updateTask: (taskId, patch) => change((current, now) => updateTask(current, taskId, patch, now)),
      archive: (taskId) => change((current, now) => removeFromDay(archiveTask(current, taskId, now), today, taskId)),
      addToToday: (items) =>
        change((current, now) =>
          addToDay(
            current,
            today,
            items.map((item) => ({ taskId: item.taskId, reason: item.reason, addedBy: item.addedBy ?? "suggestion" })),
            now
          )
        ),
      removeFromToday: (taskId) => change((current) => removeFromDay(current, today, taskId)),
      toggleCarryOver: (taskId) => change((current) => toggleCarryOver(current, today, taskId)),
      moveInToday: (taskId, targetId, position) =>
        change((current) => moveDayItemNextTo(current, today, taskId, targetId, position)),
      createContext: (name, color) => {
        const context: KlartContext = {
          id: createContextId(name, data.contexts),
          name: name.trim(),
          color,
          tag: toContextTag(name),
        };
        change((current) => addContext(current, context));
        return context;
      },
      updateContext: (id, patch) =>
        change((current) => updateContext(current, id, patch.tag ? { ...patch, tag: toContextTag(patch.tag) } : patch)),
      removeContext: (id) => change((current, now) => removeContext(current, id, now)),
      moveContext: (id, direction) => change((current) => moveContext(current, id, direction)),
    }),
    [change, data.contexts, quickAdd, today]
  );
}
