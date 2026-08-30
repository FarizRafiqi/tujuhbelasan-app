import { useState } from 'react'
import { Form } from '@adonisjs/inertia/react'
import { Plus, CheckCircle2, Circle, Clock, PlusCircle, Award, Calendar } from 'lucide-react'
import { useCommitteeBoard } from '../../hooks/use_committee_board'

type Member = {
  id: number
  name: string
  role: string
  phone: string | null
}

type Task = {
  id: number
  title: string
  description: string | null
  status: any
  assignedTo: number | null
  assignee?: Member | null
  startDate?: any
  dueDate?: any
}

type KanbanData = {
  todo: Task[]
  in_progress: Task[]
  done: Task[]
}

type CommitteeIndexProps = {
  members: Member[]
  tasks: Task[]
  kanban: KanbanData
  user?: any
}

export default function CommitteeIndex({
  members,
  kanban,
  user,
}: CommitteeIndexProps) {
  const {
    isAddMemberOpen,
    setIsAddMemberOpen,
    isAddTaskOpen,
    setIsAddTaskOpen,
    localKanban,
    draggedOverColumn,
    setDraggedOverColumn,
    activeInputColumn,
    setActiveInputColumn,
    newTitle,
    setNewTitle,
    progressPercent,
    handleMoveTask,
    handleInlineCreateTask,
  } = useCommitteeBoard({ initialKanban: kanban })

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header Bar */}
      <header className="pb-4 border-b border-[#e2e2e2]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <span className="text-xs font-bold text-primary uppercase tracking-[0.15em] mb-2 block">
              Manajemen Organisasi
            </span>
            <h1 className="font-serif font-bold text-4xl text-on-surface">Panitia & Tugas</h1>
            <p className="text-secondary text-sm font-medium mt-1">
              Atur kepanitiaan HUT RI dan lacak progres gotong royong warga melalui papan Kanban.
            </p>
          </div>
          {user && (
            <div className="flex gap-2 shrink-0">
              <button
                onClick={() => {
                  setIsAddMemberOpen(!isAddMemberOpen)
                  setIsAddTaskOpen(false)
                }}
                className="flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg border border-[#e2e2e2] bg-white hover:bg-surface-container text-secondary font-bold text-xs shadow-sm transition-all"
              >
                <PlusCircle className="w-4 h-4 text-primary" /> Tambah Panitia
              </button>
              <button
                onClick={() => {
                  setIsAddTaskOpen(!isAddTaskOpen)
                  setIsAddMemberOpen(false)
                }}
                className="flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg text-white bg-primary hover:opacity-90 font-bold text-xs shadow-md transition-all"
              >
                <Plus className="w-4 h-4" /> Tambah Tugas
              </button>
            </div>
          )}
        </div>
      </header>

      {/* Forms Panel */}
      {user && (isAddMemberOpen || isAddTaskOpen) && (
        <div className="bg-white border border-[#e2e2e2] rounded-xl p-6 sm:p-8 shadow-[0_12px_24px_rgba(0,0,0,0.04)] relative overflow-hidden transition-all duration-300">
          <div className="absolute top-0 left-0 right-0 h-1 bg-primary"></div>
          
          {isAddMemberOpen && (
            <div className="space-y-4">
              <h2 className="text-base font-serif font-bold text-on-surface flex items-center gap-2">
                👤 Form Tambah Anggota Panitia
              </h2>
              <Form route="committee.store_member" onSuccess={() => setIsAddMemberOpen(false)}>
                {({ errors, processing }) => (
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label htmlFor="name" className="block text-[10px] font-bold uppercase tracking-wider text-secondary mb-2">
                        Nama Lengkap
                      </label>
                      <input
                        type="text"
                        name="name"
                        id="name"
                        required
                        placeholder="Nama Anggota"
                        className="w-full px-3 py-2 rounded-lg border border-[#e2e2e2] bg-surface-container-low text-xs font-semibold outline-none focus:bg-white focus:ring-1 focus:ring-primary text-on-surface"
                      />
                      {errors.name && <p className="text-[10px] text-red-600 mt-1">⚠️ {errors.name}</p>}
                    </div>

                    <div>
                      <label htmlFor="role" className="block text-[10px] font-bold uppercase tracking-wider text-secondary mb-2">
                        Jabatan / Seksi
                      </label>
                      <input
                        type="text"
                        name="role"
                        id="role"
                        required
                        placeholder="misal: Seksi Acara, Ketua"
                        className="w-full px-3 py-2 rounded-lg border border-[#e2e2e2] bg-surface-container-low text-xs font-semibold outline-none focus:bg-white focus:ring-1 focus:ring-primary text-on-surface"
                      />
                      {errors.role && <p className="text-[10px] text-red-600 mt-1">⚠️ {errors.role}</p>}
                    </div>

                    <div>
                      <label htmlFor="phone" className="block text-[10px] font-bold uppercase tracking-wider text-secondary mb-2">
                        No WhatsApp / HP (Opsional)
                      </label>
                      <input
                        type="text"
                        name="phone"
                        id="phone"
                        placeholder="contoh: 0812XXXXXXXX"
                        className="w-full px-3 py-2 rounded-lg border border-[#e2e2e2] bg-surface-container-low text-xs font-semibold outline-none focus:bg-white focus:ring-1 focus:ring-primary text-on-surface"
                      />
                    </div>

                    <div className="sm:col-span-3 flex justify-end gap-2 pt-4 border-t border-[#e2e2e2]">
                      <button
                        type="button"
                        onClick={() => setIsAddMemberOpen(false)}
                        className="px-3.5 py-2 rounded-lg border border-[#e2e2e2] text-secondary hover:bg-surface-container font-bold text-xs transition-all"
                      >
                        Batal
                      </button>
                      <button
                        type="submit"
                        disabled={processing}
                        className="px-4 py-2 rounded-lg text-white bg-primary hover:opacity-90 font-bold text-xs transition-all disabled:opacity-55"
                      >
                        {processing ? 'Menyimpan...' : 'Simpan Panitia'}
                      </button>
                    </div>
                  </div>
                )}
              </Form>
            </div>
          )}

          {isAddTaskOpen && (
            <div className="space-y-4">
              <h2 className="text-base font-serif font-bold text-on-surface flex items-center gap-2">
                📝 Form Tambah Tugas Baru
              </h2>
              <Form route="committee.store_task" onSuccess={() => setIsAddTaskOpen(false)}>
                {({ errors, processing }) => (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="title" className="block text-[10px] font-bold uppercase tracking-wider text-secondary mb-2">
                        Judul Tugas
                      </label>
                      <input
                        type="text"
                        name="title"
                        id="title"
                        required
                        placeholder="misal: Membeli piala perlombaan"
                        className="w-full px-3 py-2 rounded-lg border border-[#e2e2e2] bg-surface-container-low text-xs font-semibold outline-none focus:bg-white focus:ring-1 focus:ring-primary text-on-surface"
                      />
                      {errors.title && <p className="text-[10px] text-red-600 mt-1">⚠️ {errors.title}</p>}
                    </div>

                    <div>
                      <label htmlFor="assignedTo" className="block text-[10px] font-bold uppercase tracking-wider text-secondary mb-2">
                        Tugaskan Kepada (Opsional)
                      </label>
                      <select
                        name="assignedTo"
                        id="assignedTo"
                        className="w-full px-3 py-2 rounded-lg border border-[#e2e2e2] bg-surface-container-low text-xs font-semibold outline-none focus:bg-white focus:ring-1 focus:ring-primary text-on-surface"
                      >
                        <option value="">Belum Ditugaskan</option>
                        {members.map((m) => (
                          <option key={m.id} value={m.id}>{m.name} ({m.role})</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="startDate" className="block text-[10px] font-bold uppercase tracking-wider text-secondary mb-2">
                        Tanggal Mulai (Opsional)
                      </label>
                      <input
                        type="date"
                        name="startDate"
                        id="startDate"
                        className="w-full px-3 py-2 rounded-lg border border-[#e2e2e2] bg-surface-container-low text-xs font-semibold outline-none focus:bg-white focus:ring-1 focus:ring-primary text-on-surface"
                      />
                    </div>

                    <div>
                      <label htmlFor="dueDate" className="block text-[10px] font-bold uppercase tracking-wider text-secondary mb-2">
                        Tanggal Selesai (Opsional)
                      </label>
                      <input
                        type="date"
                        name="dueDate"
                        id="dueDate"
                        className="w-full px-3 py-2 rounded-lg border border-[#e2e2e2] bg-surface-container-low text-xs font-semibold outline-none focus:bg-white focus:ring-1 focus:ring-primary text-on-surface"
                      />
                    </div>

                    <div className="md:col-span-2">
                      <label htmlFor="description" className="block text-[10px] font-bold uppercase tracking-wider text-secondary mb-2">
                        Rincian / Deskripsi Tugas
                      </label>
                      <textarea
                        name="description"
                        id="description"
                        rows={2}
                        placeholder="Tulis detail pekerjaan yang harus dilakukan..."
                        className="w-full px-3 py-2 rounded-lg border border-[#e2e2e2] bg-surface-container-low text-xs font-semibold outline-none focus:bg-white focus:ring-1 focus:ring-primary text-on-surface"
                      ></textarea>
                    </div>

                    <div className="md:col-span-2 flex justify-end gap-2 pt-4 border-t border-[#e2e2e2]">
                      <button
                        type="button"
                        onClick={() => setIsAddTaskOpen(false)}
                        className="px-3.5 py-2 rounded-lg border border-[#e2e2e2] text-secondary hover:bg-surface-container font-bold text-xs transition-all"
                      >
                        Batal
                      </button>
                      <button
                        type="submit"
                        disabled={processing}
                        className="px-4 py-2 rounded-lg text-white bg-primary hover:opacity-90 font-bold text-xs transition-all disabled:opacity-55"
                      >
                        {processing ? 'Menyimpan...' : 'Simpan Tugas'}
                      </button>
                    </div>
                  </div>
                )}
              </Form>
            </div>
          )}
        </div>
      )}

      {/* Main Grid: Structure + Kanban */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Side: Structure & Progress Bar (Span 3) */}
        <section className="lg:col-span-3 space-y-6">
          <div className="bg-white border border-[#e2e2e2] rounded-xl p-6 shadow-[0_12px_24px_rgba(0,0,0,0.04)] space-y-6">
            <h3 className="text-xs font-bold text-primary uppercase tracking-wider border-b border-surface-container pb-2">
              Struktur Panitia
            </h3>
            
            <div className="space-y-4 max-h-[300px] overflow-y-auto pr-1">
              {members.length > 0 ? (
                members.map((member) => (
                  <div key={member.id} className="flex items-center space-x-3 group">
                    <div className="w-8 h-8 rounded-full bg-surface-container flex items-center justify-center text-[10px] font-bold text-primary shrink-0 border border-[#e2e2e2]">
                      {member.name.substring(0, 2).toUpperCase()}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-bold text-on-surface truncate">{member.name}</p>
                      <p className="text-[10px] text-secondary font-bold uppercase tracking-tight">{member.role}</p>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-4 text-secondary text-xs font-medium">
                  Belum ada susunan panitia.
                </div>
              )}
            </div>

            <div className="pt-6 border-t border-[#e2e2e2]">
              <div className="bg-[#b22127]/5 p-4 rounded-lg border border-[#b22127]/10">
                <p className="text-xs font-bold text-primary mb-2 flex items-center gap-1">
                  <Award className="w-4 h-4" /> Progres Panitia
                </p>
                <div className="w-full bg-surface-container h-1.5 rounded-full overflow-hidden">
                  <div
                    className="bg-primary h-full transition-all duration-500"
                    style={{ width: `${progressPercent}%` }}
                  ></div>
                </div>
                <p className="text-[10px] text-secondary font-bold mt-2">
                  {progressPercent}% Tugas selesai tepat waktu
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Right Side: Kanban Columns (Span 9) */}
        <div className="lg:col-span-9 grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Column: To Do */}
          <div
            onDragOver={(e) => user && e.preventDefault()}
            onDragEnter={() => user && setDraggedOverColumn('todo')}
            onDragLeave={() => user && setDraggedOverColumn(null)}
            onDrop={(e) => {
              if (user) {
                setDraggedOverColumn(null)
                const taskId = e.dataTransfer.getData('text/plain')
                if (taskId) handleMoveTask(Number(taskId), 'todo')
              }
            }}
            className={`p-4 rounded-xl shadow-[0_12px_24px_rgba(0,0,0,0.04)] space-y-4 border transition-all duration-300 ${
              draggedOverColumn === 'todo'
                ? 'border-primary ring-2 ring-primary/10 bg-primary/5'
                : 'bg-white border-[#e2e2e2]'
            }`}
          >
            <div className="flex justify-between items-center px-1 border-b border-surface-container pb-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-secondary">
                <Circle className="w-3.5 h-3.5 text-secondary opacity-65" /> Belum Mulai
              </span>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold text-secondary bg-surface-container px-2 py-0.5 rounded-full">
                  {localKanban.todo.length}
                </span>
                {user && (
                  <button
                    onClick={() => {
                      setActiveInputColumn(activeInputColumn === 'todo' ? null : 'todo')
                      setNewTitle('')
                    }}
                    className="p-1 hover:bg-surface-container rounded-full text-secondary hover:text-primary transition-all"
                    title="Tambah Tugas"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            <div className="space-y-3 min-h-[300px] flex flex-col pt-2">
              {user && activeInputColumn === 'todo' && (
                <div className="bg-white border border-primary p-3 rounded-lg shadow-sm space-y-2 mb-2 animate-fade-in">
                  <textarea
                    autoFocus
                    placeholder="Tulis judul tugas..."
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault()
                        handleInlineCreateTask('todo')
                      }
                    }}
                    rows={2}
                    className="w-full px-2 py-1.5 border border-[#e2e2e2] rounded text-xs font-semibold bg-surface-container-low text-on-surface outline-none focus:bg-white resize-none"
                  />
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => handleInlineCreateTask('todo')}
                      className="bg-primary text-white text-[10px] font-bold px-3 py-1.5 rounded hover:opacity-95 transition-all shadow-sm"
                    >
                      Tambah
                    </button>
                    <button
                      onClick={() => {
                        setActiveInputColumn(null)
                        setNewTitle('')
                      }}
                      className="text-secondary hover:text-on-surface text-[10px] font-bold px-2 py-1.5 rounded transition-all"
                    >
                      Batal
                    </button>
                  </div>
                </div>
              )}

              <div className="space-y-3 flex-grow">
                {localKanban.todo.map((task) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    members={members}
                    user={user}
                    onDragStart={(e) => e.dataTransfer.setData('text/plain', task.id.toString())}
                  />
                ))}
                {localKanban.todo.length === 0 && (
                  <p className="text-[10px] text-center text-secondary py-8 font-semibold italic bg-surface-container-low rounded-lg border border-dashed border-[#e2e2e2]">
                    Tidak ada tugas
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Column: In Progress */}
          <div
            onDragOver={(e) => user && e.preventDefault()}
            onDragEnter={() => user && setDraggedOverColumn('in_progress')}
            onDragLeave={() => user && setDraggedOverColumn(null)}
            onDrop={(e) => {
              if (user) {
                setDraggedOverColumn(null)
                const taskId = e.dataTransfer.getData('text/plain')
                if (taskId) handleMoveTask(Number(taskId), 'in_progress')
              }
            }}
            className={`p-4 rounded-xl shadow-[0_12px_24px_rgba(0,0,0,0.04)] space-y-4 border transition-all duration-300 ${
              draggedOverColumn === 'in_progress'
                ? 'border-primary ring-2 ring-primary/10 bg-primary/5'
                : 'bg-white border-[#e2e2e2]'
            }`}
          >
            <div className="flex justify-between items-center px-1 border-b border-surface-container pb-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-primary">
                <Clock className="w-3.5 h-3.5 text-primary" /> Sedang Proses
              </span>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold text-primary bg-primary-fixed px-2 py-0.5 rounded-full">
                  {localKanban.in_progress.length}
                </span>
                {user && (
                  <button
                    onClick={() => {
                      setActiveInputColumn(activeInputColumn === 'in_progress' ? null : 'in_progress')
                      setNewTitle('')
                    }}
                    className="p-1 hover:bg-surface-container rounded-full text-secondary hover:text-primary transition-all"
                    title="Tambah Tugas"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            <div className="space-y-3 min-h-[300px] flex flex-col pt-2">
              {user && activeInputColumn === 'in_progress' && (
                <div className="bg-white border border-primary p-3 rounded-lg shadow-sm space-y-2 mb-2 animate-fade-in">
                  <textarea
                    autoFocus
                    placeholder="Tulis judul tugas..."
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault()
                        handleInlineCreateTask('in_progress')
                      }
                    }}
                    rows={2}
                    className="w-full px-2 py-1.5 border border-[#e2e2e2] rounded text-xs font-semibold bg-surface-container-low text-on-surface outline-none focus:bg-white resize-none"
                  />
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => handleInlineCreateTask('in_progress')}
                      className="bg-primary text-white text-[10px] font-bold px-3 py-1.5 rounded hover:opacity-95 transition-all shadow-sm"
                    >
                      Tambah
                    </button>
                    <button
                      onClick={() => {
                        setActiveInputColumn(null)
                        setNewTitle('')
                      }}
                      className="text-secondary hover:text-on-surface text-[10px] font-bold px-2 py-1.5 rounded transition-all"
                    >
                      Batal
                    </button>
                  </div>
                </div>
              )}

              <div className="space-y-3 flex-grow">
                {localKanban.in_progress.map((task) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    members={members}
                    user={user}
                    onDragStart={(e) => e.dataTransfer.setData('text/plain', task.id.toString())}
                  />
                ))}
                {localKanban.in_progress.length === 0 && (
                  <p className="text-[10px] text-center text-secondary py-8 font-semibold italic bg-surface-container-low rounded-lg border border-dashed border-[#e2e2e2]">
                    Tidak ada tugas
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Column: Done */}
          <div
            onDragOver={(e) => user && e.preventDefault()}
            onDragEnter={() => user && setDraggedOverColumn('done')}
            onDragLeave={() => user && setDraggedOverColumn(null)}
            onDrop={(e) => {
              if (user) {
                setDraggedOverColumn(null)
                const taskId = e.dataTransfer.getData('text/plain')
                if (taskId) handleMoveTask(Number(taskId), 'done')
              }
            }}
            className={`p-4 rounded-xl shadow-[0_12px_24px_rgba(0,0,0,0.04)] space-y-4 border transition-all duration-300 ${
              draggedOverColumn === 'done'
                ? 'border-primary ring-2 ring-primary/10 bg-primary/5'
                : 'bg-white border-[#e2e2e2]'
            }`}
          >
            <div className="flex justify-between items-center px-1 border-b border-surface-container pb-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-700">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Selesai
              </span>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                  {localKanban.done.length}
                </span>
                {user && (
                  <button
                    onClick={() => {
                      setActiveInputColumn(activeInputColumn === 'done' ? null : 'done')
                      setNewTitle('')
                    }}
                    className="p-1 hover:bg-surface-container rounded-full text-secondary hover:text-primary transition-all"
                    title="Tambah Tugas"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            <div className="space-y-3 min-h-[300px] flex flex-col pt-2">
              {user && activeInputColumn === 'done' && (
                <div className="bg-white border border-primary p-3 rounded-lg shadow-sm space-y-2 mb-2 animate-fade-in">
                  <textarea
                    autoFocus
                    placeholder="Tulis judul tugas..."
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault()
                        handleInlineCreateTask('done')
                      }
                    }}
                    rows={2}
                    className="w-full px-2 py-1.5 border border-[#e2e2e2] rounded text-xs font-semibold bg-surface-container-low text-on-surface outline-none focus:bg-white resize-none"
                  />
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => handleInlineCreateTask('done')}
                      className="bg-primary text-white text-[10px] font-bold px-3 py-1.5 rounded hover:opacity-95 transition-all shadow-sm"
                    >
                      Tambah
                    </button>
                    <button
                      onClick={() => {
                        setActiveInputColumn(null)
                        setNewTitle('')
                      }}
                      className="text-secondary hover:text-on-surface text-[10px] font-bold px-2 py-1.5 rounded transition-all"
                    >
                      Batal
                    </button>
                  </div>
                </div>
              )}

              <div className="space-y-3 flex-grow">
                {localKanban.done.map((task) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    members={members}
                    user={user}
                    onDragStart={(e) => e.dataTransfer.setData('text/plain', task.id.toString())}
                  />
                ))}
                {localKanban.done.length === 0 && (
                  <p className="text-[10px] text-center text-secondary py-8 font-semibold italic bg-surface-container-low rounded-lg border border-dashed border-[#e2e2e2]">
                    Belum ada tugas selesai
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

const formatDate = (dateString: string | null | undefined) => {
  if (!dateString) return ''
  const date = new Date(dateString)
  if (isNaN(date.getTime())) return ''
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'short',
  }).format(date)
}

const toDateInputValue = (dateString: string | null | undefined) => {
  if (!dateString) return ''
  const date = new Date(dateString)
  if (isNaN(date.getTime())) return ''
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

/* Subcomponent for Task Card */
function TaskCard({
  task,
  members,
  user,
  onDragStart,
}: {
  task: Task
  members: Member[]
  user: any
  onDragStart: (e: React.DragEvent) => void
}) {
  const [isEditOpen, setIsEditOpen] = useState(false)

  return (
    <div
      draggable={user ? true : false}
      onDragStart={user ? onDragStart : undefined}
      className={`bg-white p-4 rounded-lg border border-[#e2e2e2] hover:border-outline transition-all duration-300 shadow-sm space-y-3 group relative ${
        user ? 'cursor-grab active:cursor-grabbing' : ''
      }`}
    >
      <div className="space-y-1">
        <h4 className="text-xs font-bold text-on-surface leading-snug break-words">
          {task.title}
        </h4>
        {task.description && (
          <p className="text-[10px] text-secondary font-medium leading-relaxed break-words line-clamp-3">
            {task.description}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-2 pt-2 border-t border-surface-container">
        {/* Assignee Badge */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5 min-w-0">
            <div className="w-4 h-4 rounded bg-surface-container text-secondary flex items-center justify-center text-[8px] font-bold shrink-0">
              👤
            </div>
            <span className="text-[9px] text-secondary font-bold truncate">
              {task.assignee ? task.assignee.name : 'Belum ditugaskan'}
            </span>
          </div>

          {user && (
            <button
              onClick={() => setIsEditOpen(!isEditOpen)}
              className="text-[9px] font-bold text-secondary hover:text-primary no-print"
            >
              Ubah
            </button>
          )}
        </div>

        {/* Date details */}
        {(task.startDate || task.dueDate) && (
          <div className="flex items-center gap-1.5 text-[9px] text-secondary font-bold">
            <Calendar className="w-3.5 h-3.5 text-primary opacity-85 shrink-0" />
            <span>
              {task.startDate ? formatDate(task.startDate) : 'N/A'}
              {' - '}
              {task.dueDate ? formatDate(task.dueDate) : 'N/A'}
            </span>
          </div>
        )}

        {/* Change Assignee and Date Dropdown (Admin/User only) */}
        {user && isEditOpen && (
          <Form
            route="committee.update_task"
            routeParams={{ id: task.id }}
            onSuccess={() => setIsEditOpen(false)}
            className="space-y-2 mt-1 no-print p-2 bg-surface-container-low rounded border border-[#e2e2e2]"
          >
            {({ processing }) => (
              <div className="space-y-2">
                <div>
                  <label className="block text-[8px] font-bold uppercase tracking-wider text-secondary mb-1">
                    Assignee
                  </label>
                  <select
                    name="assignedTo"
                    defaultValue={task.assignedTo || ''}
                    className="w-full px-2 py-1 bg-white border border-[#e2e2e2] rounded text-[10px] font-semibold outline-none text-on-surface"
                  >
                    <option value="">Lepas Tugas</option>
                    {members.map((m) => (
                      <option key={m.id} value={m.id}>{m.name}</option>
                    ))}
                  </select>
                </div>
                
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[8px] font-bold uppercase tracking-wider text-secondary mb-1">
                      Mulai
                    </label>
                    <input
                      type="date"
                      name="startDate"
                      defaultValue={task.startDate ? toDateInputValue(task.startDate) : ''}
                      className="w-full px-2 py-1 bg-white border border-[#e2e2e2] rounded text-[10px] font-semibold outline-none text-on-surface"
                    />
                  </div>
                  <div>
                    <label className="block text-[8px] font-bold uppercase tracking-wider text-secondary mb-1">
                      Selesai
                    </label>
                    <input
                      type="date"
                      name="dueDate"
                      defaultValue={task.dueDate ? toDateInputValue(task.dueDate) : ''}
                      className="w-full px-2 py-1 bg-white border border-[#e2e2e2] rounded text-[10px] font-semibold outline-none text-on-surface"
                    />
                  </div>
                </div>

                <div className="flex justify-end gap-1.5 pt-1">
                  <button
                    type="button"
                    onClick={() => setIsEditOpen(false)}
                    className="px-2 py-1 rounded border border-[#e2e2e2] text-secondary text-[9px] font-bold hover:bg-white"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    disabled={processing}
                    className="px-2 py-1 rounded bg-primary text-white text-[9px] font-bold disabled:opacity-55"
                  >
                    Simpan
                  </button>
                </div>
              </div>
            )}
          </Form>
        )}

        {/* Kanban Transitions Actions (Admin/User only) */}
        {user && (
          <div className="flex gap-1 pt-1 justify-end no-print opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity">
            {task.status !== 'todo' && (
              <Form route="committee.update_task" routeParams={{ id: task.id }}>
                <input type="hidden" name="status" value="todo" />
                <button type="submit" className="px-2 py-0.5 rounded bg-surface-container hover:bg-surface-container-high text-secondary font-bold text-[8px] border border-[#e2e2e2]">
                  Belum
                </button>
              </Form>
            )}
            {task.status !== 'in_progress' && (
              <Form route="committee.update_task" routeParams={{ id: task.id }}>
                <input type="hidden" name="status" value="in_progress" />
                <button type="submit" className="px-2 py-0.5 rounded bg-primary-fixed hover:opacity-90 text-primary font-bold text-[8px] border border-primary-fixed-dim">
                  Proses
                </button>
              </Form>
            )}
            {task.status !== 'done' && (
              <Form route="committee.update_task" routeParams={{ id: task.id }}>
                <input type="hidden" name="status" value="done" />
                <button type="submit" className="px-2 py-0.5 rounded bg-emerald-50 hover:bg-emerald-100 text-emerald-700 font-bold text-[8px] border border-emerald-100/30">
                  Selesai
                </button>
              </Form>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
