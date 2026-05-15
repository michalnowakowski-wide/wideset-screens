import { useEffect, useRef, useState } from 'react'
import { screens } from './screens'

/**
 * Top-level shell with a screen switcher.
 *
 * - Reads/writes the current screen id from `location.hash` so URLs are
 *   shareable and survive reloads (e.g. `#/clients-table`).
 * - To add a new screen: create `src/screens/MyScreen.tsx` (default export),
 *   then register it in `src/screens/index.ts` (include the `model` field).
 */
function App() {
  const [screenId, setScreenId] = useState<string>(() => {
    const fromHash = window.location.hash.replace(/^#\/?/, '')
    return screens.find((s) => s.id === fromHash)?.id ?? screens[0].id
  })

  useEffect(() => {
    const onHash = () => {
      const id = window.location.hash.replace(/^#\/?/, '')
      if (screens.some((s) => s.id === id)) setScreenId(id)
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  const select = (id: string) => {
    window.location.hash = `/${id}`
    setScreenId(id)
  }

  const active = screens.find((s) => s.id === screenId) ?? screens[0]
  const ScreenComponent = active.component

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <ScreenSwitcher
        screens={screens}
        activeId={active.id}
        onSelect={select}
      />
      <div style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column' }}>
        <ScreenComponent />
      </div>
    </div>
  )
}

// ---------- Switcher UI ----------

type SwitcherScreen = { id: string; label: string; model: string }

/** Small pill showing the model a screen was built with. */
function ModelTag({ model }: { model: string }) {
  return (
    <span
      style={{
        fontFamily: 'inherit',
        fontSize: 10,
        lineHeight: 1,
        padding: '3px 6px',
        borderRadius: 4,
        background: 'rgba(255, 255, 255, 0.12)',
        color: 'rgba(255, 255, 255, 0.75)',
        whiteSpace: 'nowrap',
      }}
    >
      {model}
    </span>
  )
}

function ScreenSwitcher({
  screens,
  activeId,
  onSelect,
}: {
  screens: SwitcherScreen[]
  activeId: string
  onSelect: (id: string) => void
}) {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const rootRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const active = screens.find((s) => s.id === activeId) ?? screens[0]
  const filtered = screens.filter((s) =>
    s.label.toLowerCase().includes(query.trim().toLowerCase()),
  )

  // Close on outside click or Escape.
  useEffect(() => {
    if (!open) return
    const onPointerDown = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('mousedown', onPointerDown)
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('mousedown', onPointerDown)
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  // Focus the search field and reset the query each time the panel opens.
  useEffect(() => {
    if (open) {
      setQuery('')
      // Defer so the input exists in the DOM.
      requestAnimationFrame(() => inputRef.current?.focus())
    }
  }, [open])

  const choose = (id: string) => {
    onSelect(id)
    setOpen(false)
  }

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        padding: '6px 12px',
        height: 36,
        flexShrink: 0,
        background: '#111',
        color: '#fff',
        fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
        fontSize: 12,
        borderBottom: '1px solid #000',
      }}
    >
      <span style={{ opacity: 0.6, marginRight: 4 }}>preview</span>

      {/* Dropdown */}
      <div ref={rootRef} style={{ position: 'relative' }}>
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            border: '1px solid rgba(255, 255, 255, 0.18)',
            cursor: 'pointer',
            padding: '4px 8px',
            borderRadius: 6,
            fontFamily: 'inherit',
            fontSize: 12,
            background: open ? 'rgba(255, 255, 255, 0.1)' : 'transparent',
            color: '#fff',
          }}
        >
          <span>{active.label}</span>
          <ModelTag model={active.model} />
          <span style={{ opacity: 0.5, fontSize: 9 }}>{open ? '▲' : '▼'}</span>
        </button>

        {open && (
          <div
            style={{
              position: 'absolute',
              top: 'calc(100% + 6px)',
              left: 0,
              width: 280,
              background: '#1c1c1c',
              border: '1px solid rgba(255, 255, 255, 0.16)',
              borderRadius: 8,
              boxShadow: '0 8px 24px rgba(0, 0, 0, 0.5)',
              zIndex: 1000,
              overflow: 'hidden',
            }}
          >
            {/* Search field */}
            <div style={{ padding: 8, borderBottom: '1px solid rgba(255, 255, 255, 0.1)' }}>
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search screens…"
                style={{
                  width: '100%',
                  boxSizing: 'border-box',
                  padding: '6px 8px',
                  borderRadius: 5,
                  border: '1px solid rgba(255, 255, 255, 0.16)',
                  background: '#111',
                  color: '#fff',
                  fontFamily: 'inherit',
                  fontSize: 12,
                  outline: 'none',
                }}
              />
            </div>

            {/* Results */}
            <div style={{ maxHeight: 260, overflowY: 'auto', padding: 4 }}>
              {filtered.length === 0 && (
                <div
                  style={{
                    padding: '10px 8px',
                    opacity: 0.45,
                    fontSize: 12,
                  }}
                >
                  No screens match “{query}”
                </div>
              )}
              {filtered.map((s) => {
                const isActive = s.id === activeId
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => choose(s.id)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 8,
                      width: '100%',
                      border: 'none',
                      cursor: 'pointer',
                      padding: '7px 8px',
                      borderRadius: 5,
                      fontFamily: 'inherit',
                      fontSize: 12,
                      textAlign: 'left',
                      background: isActive ? 'rgba(255, 255, 255, 0.1)' : 'transparent',
                      color: '#fff',
                    }}
                    onMouseEnter={(e) => {
                      if (!isActive) e.currentTarget.style.background = 'rgba(255, 255, 255, 0.06)'
                    }}
                    onMouseLeave={(e) => {
                      if (!isActive) e.currentTarget.style.background = 'transparent'
                    }}
                  >
                    <span style={{ flex: 1 }}>{s.label}</span>
                    <ModelTag model={s.model} />
                    {isActive && <span style={{ opacity: 0.6, fontSize: 10 }}>✓</span>}
                  </button>
                )
              })}
            </div>
          </div>
        )}
      </div>

      <span style={{ marginLeft: 'auto', opacity: 0.4 }}>
        {screens.length} screen{screens.length === 1 ? '' : 's'}
      </span>
    </div>
  )
}

export default App
