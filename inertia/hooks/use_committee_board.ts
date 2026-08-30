import { useState, useEffect } from 'react'
import { router } from '@inertiajs/react'
import { toast } from 'sonner'

export type Member = {
  id: number
  name: string
  role: string
  phone: string | null
}

export type Task = {
  id: number
  title: string
  description: string | null
  status: 'todo' | 'in_progress' | 'done'
  assignedTo: number | null
  assignee?: Member | null
  startDate?: any
  dueDate?: any
}

export type KanbanData = {
  todo: Task[]
  in_progress: Task[]
  done: Task[]
}

interface UseCommitteeBoardProps {
  initialKanban: KanbanData
}

export function useCommitteeBoard({ initialKanban }: UseCommitteeBoardProps) {
  const [isAddMemberOpen, setIsAddMemberOpen] = useState(false)
  const [isAddTaskOpen, setIsAddTaskOpen] = useState(false)

  // Local Kanban state for optimistic updates
  const [localKanban, setLocalKanban] = useState<KanbanData>(initialKanban)
  const [draggedOverColumn, setDraggedOverColumn] = useState<'todo' | 'in_progress' | 'done' | null>(null)
  const [activeInputColumn, setActiveInputColumn] = useState<'todo' | 'in_progress' | 'done' | null>(null)
  const [newTitle, setNewTitle] = useState('')

  // Sync state with props
  useEffect(() => {
    setLocalKanban(initialKanban)
  }, [initialKanban])

  // Calculate live progress
  const totalTasks = localKanban.todo.length + localKanban.in_progress.length + localKanban.done.length
  const doneTasks = localKanban.done.length
  const progressPercent = totalTasks > 0 ? Math.round((doneTasks / totalTasks) * 100) : 0

  // Handle Drag & Drop move
  const handleMoveTask = (taskId: number, newStatus: 'todo' | 'in_progress' | 'done') => {
    const updatedKanban = { ...localKanban }
    let foundTask: Task | null = null
    const columns: ('todo' | 'in_progress' | 'done')[] = ['todo', 'in_progress', 'done']
    
    // Find and remove task from its current column
    for (const col of columns) {
      const idx = updatedKanban[col].findIndex(t => t.id === taskId)
      if (idx !== -1) {
        foundTask = updatedKanban[col][idx]
        // If it's already in the target column, do nothing
        if (col === newStatus) return
        updatedKanban[col].splice(idx, 1)
        break
      }
    }

    if (foundTask) {
      // Optimistically update
      foundTask.status = newStatus
      updatedKanban[newStatus] = [...updatedKanban[newStatus], foundTask]
      setLocalKanban(updatedKanban)

      // Post updates to Adonis backend
      router.post(`/committee/tasks/${taskId}`, {
        status: newStatus
      }, {
        preserveScroll: true,
        onSuccess: () => {
          toast.success(`Tugas berhasil dipindahkan ke ${
            newStatus === 'todo' ? 'Belum Mulai' : newStatus === 'in_progress' ? 'Sedang Proses' : 'Selesai'
          }`)
        },
        onError: () => {
          // Rollback on error
          setLocalKanban(initialKanban)
          toast.error('Gagal memindahkan tugas!')
        }
      })
    }
  }

  // Handle Inline Quick Task Creation (Trello style)
  const handleInlineCreateTask = (status: 'todo' | 'in_progress' | 'done') => {
    if (!newTitle.trim()) return

    const titleToSubmit = newTitle.trim()
    
    // Optimistically update the UI locally with a temporary ID
    const tempId = Date.now()
    const newTask: Task = {
      id: tempId,
      title: titleToSubmit,
      description: null,
      status: status,
      assignedTo: null,
      assignee: null,
      startDate: null,
      dueDate: null
    }

    const updatedKanban = { ...localKanban }
    updatedKanban[status] = [...updatedKanban[status], newTask]
    setLocalKanban(updatedKanban)

    // Clear inputs
    setNewTitle('')
    setActiveInputColumn(null)

    // Post to Adonis backend
    router.post('/committee/tasks', {
      title: titleToSubmit,
      status: status
    }, {
      preserveScroll: true,
      onSuccess: () => {
        toast.success('Tugas baru berhasil ditambahkan!')
      },
      onError: () => {
        // Rollback
        setLocalKanban(initialKanban)
        toast.error('Gagal membuat tugas!')
      }
    })
  }

  return {
    isAddMemberOpen,
    setIsAddMemberOpen,
    isAddTaskOpen,
    setIsAddTaskOpen,
    localKanban,
    setLocalKanban,
    draggedOverColumn,
    setDraggedOverColumn,
    activeInputColumn,
    setActiveInputColumn,
    newTitle,
    setNewTitle,
    progressPercent,
    handleMoveTask,
    handleInlineCreateTask,
  }
}
