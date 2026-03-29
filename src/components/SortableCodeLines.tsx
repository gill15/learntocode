import {
  DndContext,
  DragEndEvent,
  KeyboardSensor,
  MouseSensor,
  TouchSensor,
  closestCenter,
  useSensor,
  useSensors,
} from '@dnd-kit/core'
import {
  SortableContext,
  arrayMove,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'

type SortableCodeLinesProps = {
  items: { id: string; text: string }[]
  order: string[]
  onOrderChange: (nextOrder: string[]) => void
}

function SortableLine({
  id,
  text,
  index,
}: {
  id: string
  text: string
  index: number
}) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } =
    useSortable({ id })

  const style: React.CSSProperties = {
    transform: CSS.Transform.toString(transform),
    transition,
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`codeLine ${isDragging ? 'codeLineDragging' : ''}`}
      {...attributes}
      {...listeners}
    >
      <div className="codeLineGutter">{String(index + 1).padStart(2, '0')}</div>
      <pre className="codeLineText">{text}</pre>
      <div className="codeLineHandle" aria-hidden>
        ⋮⋮
      </div>
    </div>
  )
}

export function SortableCodeLines({ items, order, onOrderChange }: SortableCodeLinesProps) {
  // Mouse-only vs touch-only sensors: PointerSensor steals touch before drag works on many
  // Android WebViews. TouchSensor uses a short hold then drag; MouseSensor uses movement threshold.
  const sensors = useSensors(
    useSensor(MouseSensor, { activationConstraint: { distance: 8 } }),
    useSensor(TouchSensor, {
      activationConstraint: { delay: 200, tolerance: 6 },
    }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  )

  const byId = new Map(items.map((it) => [it.id, it]))
  const ordered = order.map((id) => byId.get(id)).filter(Boolean) as { id: string; text: string }[]

  function onDragEnd(event: DragEndEvent) {
    const { active, over } = event
    if (!over) return
    if (active.id === over.id) return

    const oldIndex = order.indexOf(String(active.id))
    const newIndex = order.indexOf(String(over.id))
    if (oldIndex === -1 || newIndex === -1) return

    onOrderChange(arrayMove(order, oldIndex, newIndex))
  }

  return (
    <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={onDragEnd}>
      <SortableContext items={order} strategy={verticalListSortingStrategy}>
        <div className="codeLines" role="list">
          {ordered.map((line, idx) => (
            <SortableLine key={line.id} id={line.id} text={line.text} index={idx} />
          ))}
        </div>
      </SortableContext>
    </DndContext>
  )
}

