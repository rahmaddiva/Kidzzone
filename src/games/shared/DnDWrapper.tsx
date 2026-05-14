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
import { createContext, useCallback, useContext, useMemo, useState, type CSSProperties, type ReactNode } from "react";

interface DnDWrapperProps {
  onDragEnd: (event: DragEndEvent) => void;
  children: ReactNode;
}

const modifiers: Modifier[] = [snapCenterToCursor];

/**
 * Tap-to-select context — alternatif drag untuk anak yang kesulitan men-drag
 * (mouse user, accessibility, touch device dengan masalah).
 *
 * Cara kerja:
 *  - User tap Draggable → selectedId di-set
 *  - User tap Droppable → onDragEnd dipanggil dengan event mirip dnd-kit
 *  - Tap Draggable yang sama lagi → batal pilih
 */
interface TapContextValue {
  selectedId: string | null;
  selectedData: Record<string, unknown> | null;
  selectItem: (id: string, data?: Record<string, unknown>) => void;
  dropOnto: (overId: string, overData?: Record<string, unknown>) => void;
}

const TapContext = createContext<TapContextValue | null>(null);

export function DnDWrapper({ onDragEnd, children }: DnDWrapperProps) {
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 4 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 100, tolerance: 8 } })
  );

  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [selectedData, setSelectedData] = useState<Record<string, unknown> | null>(null);

  const selectItem = useCallback((id: string, data?: Record<string, unknown>) => {
    setSelectedId((cur) => (cur === id ? null : id));
    setSelectedData(data ?? null);
  }, []);

  const dropOnto = useCallback(
    (overId: string, overData?: Record<string, unknown>) => {
      if (!selectedId) return;
      // Bangun event minimal yang kompatibel dengan handler onDragEnd
      const fakeEvent = {
        active: {
          id: selectedId,
          data: { current: selectedData ?? undefined },
          rect: { current: { initial: null, translated: null } },
        },
        over: {
          id: overId,
          data: { current: overData ?? undefined },
          rect: undefined as unknown,
          disabled: false,
        },
        delta: { x: 0, y: 0 },
        collisions: null,
        activatorEvent: null,
      } as unknown as DragEndEvent;
      onDragEnd(fakeEvent);
      setSelectedId(null);
      setSelectedData(null);
    },
    [onDragEnd, selectedId, selectedData]
  );

  const ctx = useMemo<TapContextValue>(
    () => ({ selectedId, selectedData, selectItem, dropOnto }),
    [selectedId, selectedData, selectItem, dropOnto]
  );

  return (
    <TapContext.Provider value={ctx}>
      <DndContext
        sensors={sensors}
        modifiers={modifiers}
        onDragEnd={(e) => {
          // Reset selection saat ada drag aktual
          setSelectedId(null);
          setSelectedData(null);
          onDragEnd(e);
        }}
      >
        {children}
      </DndContext>
    </TapContext.Provider>
  );
}

interface DraggableProps {
  id: string;
  data?: Record<string, unknown>;
  children: ReactNode;
  className?: string;
  disabled?: boolean;
  /** Style CSS class saat item terpilih (tap mode). Default ring-4 ring-sun. */
  selectedClassName?: string;
}

export function Draggable({
  id,
  data,
  children,
  className,
  disabled,
  selectedClassName,
}: DraggableProps) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id,
    data,
    disabled,
  });
  const tap = useContext(TapContext);
  const isSelected = tap?.selectedId === id;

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
      data-kz-selected={isSelected || undefined}
      {...listeners}
      {...attributes}
      // Tap-to-select: dipanggil saat klik pendek (dnd-kit menahan event drag jadi
      // klik tetap memicu onClick kalau distance < activation threshold).
      onClick={(e) => {
        // Jangan trigger select kalau drag aktif
        if (isDragging) return;
        // Cegah Modal/parent yang punya onClick stop propagation tertangani 2x
        e.stopPropagation();
        if (disabled) return;
        tap?.selectItem(id, data);
      }}
      className={clsx(
        "kz-no-select touch-none transition-all",
        isSelected &&
          (selectedClassName ??
            "ring-4 ring-sun ring-offset-2 ring-offset-transparent scale-105"),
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
  const tap = useContext(TapContext);
  const hasSelection = !!tap?.selectedId;

  return (
    <div
      ref={setNodeRef}
      role={hasSelection ? "button" : undefined}
      tabIndex={hasSelection ? 0 : undefined}
      onClick={() => {
        if (hasSelection) tap?.dropOnto(id, data);
      }}
      onKeyDown={(e) => {
        if (hasSelection && (e.key === "Enter" || e.key === " ")) {
          e.preventDefault();
          tap?.dropOnto(id, data);
        }
      }}
      className={clsx(
        className,
        isOver && (activeClassName ?? "ring-4 ring-sun"),
        hasSelection && "cursor-pointer"
      )}
    >
      {children}
    </div>
  );
}
