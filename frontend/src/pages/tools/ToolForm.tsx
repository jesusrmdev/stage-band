import { useState, type FormEvent } from 'react'
import { useToolStore } from '../../stores/tool'

interface Props {
  bandId: string
  tool: {
    id: string
    name: string
    url: string | null
    icon: string | null
    category: string | null
  } | null
  onClose: () => void
}

const ICON_OPTIONS = ['🔗', '🎵', '🎸', '🥁', '🎤', '🎹', '⏱', '📝', '⚙', '🔊', '🎧', '📱']

export default function ToolForm({ bandId, tool, onClose }: Props) {
  const [name, setName] = useState(tool?.name ?? '')
  const [url, setUrl] = useState(tool?.url ?? '')
  const [icon, setIcon] = useState(tool?.icon ?? '')
  const [category, setCategory] = useState(tool?.category ?? '')
  const [error, setError] = useState('')
  const create = useToolStore((s) => s.create)
  const update = useToolStore((s) => s.update)

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setError('')
    try {
      if (tool) {
        await update(bandId, tool.id, {
          name,
          url: url || undefined,
          icon: icon || undefined,
          category: category || undefined,
        })
      } else {
        await create(bandId, {
          name,
          url: url || undefined,
          icon: icon || undefined,
          category: category || undefined,
        })
      }
      onClose()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save')
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <div className="w-full max-w-md rounded-xl border border-stage-border bg-stage-surface p-6">
        <h2 className="mb-6 text-lg text-stage-text">
          {tool ? 'Edit tool' : 'New tool'}
        </h2>

        {error && <p className="mb-4 text-sm text-red-400">{error}</p>}

        <form onSubmit={handleSubmit} className="space-y-5">
          <input
            type="text"
            placeholder="Tool name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full border-b border-stage-border bg-transparent px-1 pb-2 text-stage-text outline-none transition-colors focus:border-stage-gold"
            required
          />
          <input
            type="url"
            placeholder="URL"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            className="w-full border-b border-stage-border bg-transparent px-1 pb-2 text-stage-text outline-none transition-colors focus:border-stage-gold"
          />
          <input
            type="text"
            placeholder="Category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full border-b border-stage-border bg-transparent px-1 pb-2 text-stage-text outline-none transition-colors focus:border-stage-gold"
          />
          <div>
            <p className="mb-2 text-xs text-stage-muted">Icon</p>
            <div className="flex flex-wrap gap-2">
              {ICON_OPTIONS.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setIcon(opt)}
                  className={`rounded-lg px-3 py-1.5 text-lg transition-colors ${
                    icon === opt
                      ? 'bg-stage-gold text-black'
                      : 'bg-stage-border text-stage-muted hover:text-stage-text'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
          <div className="flex gap-3 pt-2">
            <button
              type="submit"
              className="flex-1 rounded-full border border-stage-gold bg-stage-bg px-4 py-2.5 text-sm text-stage-gold transition-colors hover:bg-stage-gold hover:text-black"
            >
              {tool ? 'Save' : 'Create'}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex-1 rounded-full border border-stage-border bg-stage-bg px-4 py-2.5 text-sm text-stage-muted transition-colors hover:text-stage-text"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
