import {
  DndContext,
  type DragEndEvent,
  PointerSensor,
  TouchSensor,
  useSensor,
  useSensors,
  useDraggable,
  useDroppable,
  type Modifier,
} from "@dnd-kit/core";
import { snapCenterToCursor } from "@dnd-kit/modifiers";
import clsx from "clsx";
import type { CSSProperties, ReactNode } from "react";

interface DnDWrapperProps {
  onDragEnd: (event: DragEndEvent) => void;
  children: ReactNode;
}

const modifiers: Modifier[] = [snapCenterToCursor];

export function DnDWrapper({ onDragEnd, children }: DnDWrapperProps) {
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 4 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 100, tolerance: 8 } })
  );
  return (
    <DndContext sensors={sensors} modifiers={modifiers} onDragEnd={onDragEnd}>
      {children}
    </DndContext>
  );
}

interface DraggableProps {
  id: string;
  data?: Record<string, unknown>;
  children: ReactNode;
  className?: string;
  disabled?: boolean;
}

export function Draggable({ id, data, children, className, disabled }: DraggableProps) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id,
    data,
    disabled,
  });
  const style: CSSProperties = transform
    ? {
        transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
      }
    : {};
  return (
    <button
      ref={setNodeRef}
      style={style}
      data-kz-dragging={isDragging || undefined}
      {...listeners}
      {...attributes}
      className={clsx(
        "kz-no-select touch-none transition-shadow",
        disabled && "opacity-40 cursor-not-allowed",
        className
      )}
      type="button"
    >
      {children}
    </button>
  );
}

interface DroppableProps {
  id: string;
  data?: Record<string, unknown>;
  children: ReactNode;
  className?: string;
  activeClassName?: string;
}

export function Droppable({
  id,
  data,
  children,
  className,
  activeClassName,
}: DroppableProps) {
  const { setNodeRef, isOver } = useDroppable({ id, data });
  return (
    <div
      ref={setNodeRef}
      className={clsx(className, isOver && (activeClassName ?? "ring-4 ring-sun"))}
    >
      {children}
    </div>
  );
}
