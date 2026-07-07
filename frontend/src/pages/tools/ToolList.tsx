import { useEffect, useState } from 'react'
import { useBandStore } from '../../stores/band'
import { useToolStore } from '../../stores/tool'
import ToolForm from './ToolForm'

export default function ToolList() {
  const activeBand = useBandStore((s) => s.activeBand)
  const tools = useToolStore((s) => s.tools)
  const loading = useToolStore((s) => s.loading)
  const list = useToolStore((s) => s.list)
  const remove = useToolStore((s) => s.remove)

  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)

  useEffect(() => {
    if (activeBand) list(activeBand.id)
  }, [activeBand, list])

  if (!activeBand) return null

  const editingTool = editingId
    ? tools.find((t) => t.id === editingId) ?? null
    : null

  return (
    <div>
      <div className="mb-8 flex items-center justify-between">
        <h1 className="text-xl text-stage-text">Tools</h1>
        <button
          onClick={() => setShowForm(true)}
          className="rounded-full border border-stage-gold bg-stage-bg px-4 py-2 text-sm text-stage-gold transition-colors hover:bg-stage-gold hover:text-black"
        >
          + Add
        </button>
      </div>

      {loading ? (
        <p className="text-stage-muted text-sm">Loading...</p>
      ) : tools.length === 0 ? (
        <p className="text-stage-muted text-sm">No tools yet</p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {tools.map((tool) => (
            <div
              key={tool.id}
              className="group relative rounded-xl border border-stage-border bg-stage-surface p-5 transition-colors hover:border-stage-gold"
            >
              <a
                href={tool.url ?? '#'}
                target="_blank"
                rel="noopener noreferrer"
                className="block"
              >
                <p className="mb-1 text-lg">{tool.icon ?? '🔗'}</p>
                <p className="text-stage-text font-medium">{tool.name}</p>
                {tool.category && (
                  <p className="mt-1 text-xs text-stage-muted">{tool.category}</p>
                )}
              </a>
              <div className="absolute right-3 top-3 hidden gap-2 group-hover:flex">
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    setEditingId(tool.id)
                    setShowForm(true)
                  }}
                  className="text-xs text-stage-muted hover:text-stage-gold"
                >
                  Edit
                </button>
                <button
                  onClick={() => remove(activeBand.id, tool.id)}
                  className="text-xs text-stage-muted hover:text-red-400"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {showForm && (
        <ToolForm
          bandId={activeBand.id}
          tool={editingTool}
          onClose={() => {
            setShowForm(false)
            setEditingId(null)
          }}
        />
      )}
    </div>
  )
}
