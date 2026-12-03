import type { ContextSwitcherOption } from "~/components/actions/context-switcher/ContextSwitcher";
import type { SuggestionItem } from "~/components/display/suggestion-list/SuggestionList";
import type { TaskRowTask } from "~/components/display/task-row/TaskRow";
import type { TaskDropPosition } from "~/components/display/task-row/UseTaskReorder";
import type { QuickAddPreview } from "~/components/input/quick-add/QuickAddInput";
import type {
  TaskEditorContextOption,
  TaskEditorPatch,
  TaskEditorTask,
} from "~/components/input/task-editor/TaskEditor";
import type { ContextColor } from "~/core/contexts/KlartContext";
import type { SyncOverview } from "~/core/sync/SyncTargets";
import type { SuggestionReason } from "~/core/tasks/Day";
import type { DisplayOptions } from "~/core/tasks/DisplayOptions";
import type { SmartView } from "~/core/tasks/KlartAtoms";

export interface MyDayTask extends TaskRowTask {
  isInMyDay: boolean;
  /** In today's My Day and marked to be passed on to tomorrow's. */
  isCarryOver?: boolean;
  /** Shown in the details sheet that a tap on a task opens on phones. */
  notes: string;
}

export interface MyDayContextProps {
  options: ContextSwitcherOption[];
  selectedId: string;
  selectedName: string;
  selectedColor: ContextColor | "all";
  onSelect: (id: string) => void;
  onManage: () => void;
}

export interface MyDaySmartViewItem {
  id: SmartView;
  count: number;
}

export interface MyDayTagItem {
  tag: string;
  count: number;
}

export interface MyDayTaskActions {
  onToggleDone: (taskId: string, done: boolean) => void;
  onToggleImportant: (taskId: string) => void;
  onAddToMyDay: (taskId: string) => void;
  onRemoveFromMyDay: (taskId: string) => void;
  /** Marks or unmarks a My Day task to be passed on to tomorrow's My Day. */
  onToggleCarryOver: (taskId: string) => void;
  onArchive: (taskId: string) => void;
  /** Opens the task in the editor. */
  onOpen: (taskId: string) => void;
  /** Reorders My Day: puts a task just before or after another one. */
  onMoveInMyDay: (taskId: string, targetId: string, position: TaskDropPosition) => void;
}

export interface MyDayTaskEditorProps {
  /** The task being edited, or `null` when the editor is closed. */
  task: TaskEditorTask | null;
  /** Today's local date, where a task without a due date starts repeating. */
  today: string;
  contexts: TaskEditorContextOption[];
  onChange: (patch: TaskEditorPatch) => void;
  onToggleDone: () => void;
  onToggleImportant: () => void;
  onToggleMyDay: () => void;
  onArchive: () => void;
  onClose: () => void;
}

export interface MyDayQuickAddProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  preview: QuickAddPreview | null;
}

export interface MyDaySuggestionsProps {
  items: SuggestionItem[];
  count: number;
  /** Suggestions that need attention today, shown on the panel's toggle. */
  urgentCount: number;
  dueCount: number;
  snoozedCount: number;
  /** Off in views where pulling tasks into today doesn't fit, e.g. Planned; hides the panel and its toggles. */
  isAvailable: boolean;
  isOpen: boolean;
  onToggle: () => void;
  onAdd: (taskId: string, reason: SuggestionReason) => void;
  onAddAllDue: () => void;
  onSnooze: (taskId: string) => void;
  onUndoSnooze: () => void;
  /** Completes the task right from the suggestions, without adding it to My Day. */
  onComplete: (taskId: string) => void;
}

export interface MyDaySidebarProps {
  context: MyDayContextProps;
  search: { value: string; onChange: (value: string) => void; focusRequest?: number; tags?: string[] };
  smartViews: { items: MyDaySmartViewItem[]; active: SmartView; onSelect: (view: SmartView) => void };
  tags: { items: MyDayTagItem[]; active: string | null; onSelect: (tag: string | null) => void };
  sync: { overview: SyncOverview; onPress: () => void };
  /** The Shopping row under the smart views; `count` is how many items are left to buy. */
  shopping: MyDayShoppingNavProps;
}

export interface MyDayShoppingNavProps {
  count: number;
  /** Shopping is the page shown, so it's the active row instead of a smart view. */
  isActive: boolean;
  onOpen: () => void;
}

export interface MyDayDisplayProps {
  options: DisplayOptions;
  onChange: (options: DisplayOptions) => void;
}

export interface MyDaySidebarCollapseProps {
  isCollapsed: boolean;
  onToggle: () => void;
  /** Expands the sidebar and focuses its search field. */
  onSearch: () => void;
}
