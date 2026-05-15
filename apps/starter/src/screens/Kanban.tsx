import type { ReactNode } from 'react'
import {
  Avatar,
  Badge,
  Breadcrumbs,
  Button,
  FilterButton,
  IconButton,
  Sidebar,
  Tabs,
  Tag,
  IconAdd,
  IconArrowDown,
  IconAttachmentLine,
  IconCalendar,
  IconChat3Line,
  IconClock,
  IconDashboardLine,
  IconEditLine,
  IconFilter3Fill,
  IconFolderLine,
  IconMapPin2Line,
  IconMore2Fill,
  IconSearch,
  IconSettings4Line,
  IconStar,
} from '@widelab-development/design-system'

/* ------------------------------------------------------------------ *
 *  Kanban board — Figma node 14714:39336
 *  "_Design Analysis 2024" project, Board view.
 *
 *  Three regions:
 *  - Sidebar (260, full height)        — DS Sidebar.Root + Sections
 *  - Header (top, 88px)                — Breadcrumbs + actions + Tabs
 *  - Content (filter row + 3 columns)  — bespoke kanban composition
 * ------------------------------------------------------------------ */

// ---------- Types & sample data ----------

type CardBadge = { label: string; color: 'positive' | 'negative' | 'notice' | 'neutral' | 'info' }

type CardDataAssignee = {
  kind: 'assignee'
  name: string
  initials: string
  avatarColor?: 'brand' | 'green' | 'orange' | 'red' | 'violet' | 'blue' | 'cyan'
  trailing?: string // "6d" or date
  title: string
  miniBadges?: { label: string; color?: CardBadge['color']; emphasis?: 'low' | 'high' }[]
  extraTitle?: string
  bottomBadge?: CardBadge
  bottomEntity?: { icon: typeof IconAttachmentLine; label: string }
}

type CardDataDetails = {
  kind: 'details'
  title: string // "Unknown" — header
  rows: { icon: typeof IconAdd; label: string }[]
  bottomBadge?: CardBadge
}

type CardData = CardDataAssignee | CardDataDetails

type Column = {
  id: string
  title: string
  count: number
  color: 'green' | 'orange' | 'indigo' | 'red'
  cards: CardData[]
}

const COLUMNS: Column[] = [
  {
    id: 'backlog',
    title: 'Backlog',
    count: 3,
    color: 'green',
    cards: [
      {
        kind: 'details',
        title: 'Unknown',
        rows: [
          { icon: IconMapPin2Line, label: 'California, USA' },
          { icon: IconCalendar,    label: '21/01/2025' },
          { icon: IconMore2Fill,   label: 'More information' },
        ],
        bottomBadge: { label: 'Medium', color: 'notice' },
      },
      {
        kind: 'assignee',
        name: 'Andrew Tang',
        initials: 'AT',
        avatarColor: 'violet',
        trailing: '6d',
        title: 'Optimize team workflow to improve efficiency and reduce bottlenecks.',
        miniBadges: [
          { label: '♥ 254', color: 'neutral', emphasis: 'low' },
          { label: 'Medium', color: 'notice', emphasis: 'low' },
          { label: 'Client Approved', color: 'positive', emphasis: 'low' },
        ],
        extraTitle: 'Enhance client satisfaction',
        bottomBadge: { label: 'Required', color: 'info' },
      },
    ],
  },
  {
    id: 'partial-support',
    title: 'Partial support',
    count: 2,
    color: 'orange',
    cards: [
      {
        kind: 'assignee',
        name: 'Ryan Gosling',
        initials: 'RG',
        avatarColor: 'green',
        trailing: '21/01/2025',
        title: 'Incorporate client feedback on a multi-location restaurant menu redesign',
      },
      {
        kind: 'assignee',
        name: 'Jake Gyllenhaal',
        initials: 'JG',
        avatarColor: 'green',
        title: 'Build a click-through prototype of a scheduling tool for usability testing',
        bottomBadge: { label: 'High', color: 'negative' },
        bottomEntity: { icon: IconAttachmentLine, label: '4 attachments' },
      },
    ],
  },
]

// ---------- Sidebar ----------

function SpaceIcon({ color }: { color: 'violet' | 'green' | 'blue' }) {
  const map = {
    violet: 'var(--non-semantic-fill-violet-strong)',
    green:  'var(--non-semantic-fill-green-strong)',
    blue:   'var(--non-semantic-fill-blue-strong)',
  } as const
  return (
    <span
      aria-hidden
      style={{
        width: 14,
        height: 14,
        borderRadius: 3,
        background: map[color],
        flexShrink: 0,
      }}
    />
  )
}

function NavLink({ icon: Icon, label, active }: { icon: typeof IconAdd; label: string; active?: boolean }) {
  return (
    <a
      href="#"
      onClick={(e) => e.preventDefault()}
      className={`ws-ghost ws-focus${active ? ' is-selected' : ''}`}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        padding: '6px 8px',
        borderRadius: 6,
        fontSize: 14,
        color: 'var(--static-text-base)',
        textDecoration: 'none',
        background: active ? 'var(--static-fill-alpha-subtle)' : 'transparent',
      }}
    >
      <Icon style={{ fontSize: 16, color: 'var(--static-text-subtle)' }} />
      <span>{label}</span>
    </a>
  )
}

function SpaceItem({ color, label }: { color: 'violet' | 'green' | 'blue'; label: string }) {
  return (
    <a
      href="#"
      onClick={(e) => e.preventDefault()}
      className="ws-ghost ws-focus"
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        padding: '6px 8px',
        borderRadius: 6,
        fontSize: 14,
        color: 'var(--static-text-base)',
        textDecoration: 'none',
      }}
    >
      <SpaceIcon color={color} />
      <span>{label}</span>
    </a>
  )
}

function SidebarSectionLabel({ children }: { children: ReactNode }) {
  return (
    <div
      style={{
        padding: '8px 8px 4px',
        fontSize: 12,
        color: 'var(--static-text-subtle)',
        fontWeight: 500,
      }}
    >
      {children}
    </div>
  )
}

function SidebarFooter() {
  return (
    <div
      style={{
        padding: 12,
        borderTop: '1px solid var(--static-stroke-subtle)',
        display: 'flex',
        flexDirection: 'column',
        gap: 8,
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontSize: 13, color: 'var(--static-text-base)', fontWeight: 500 }}>Onboarding</span>
        <span style={{ fontSize: 12, color: 'var(--static-text-subtle)' }}>3/5</span>
      </div>
      <div
        style={{
          height: 4,
          background: 'var(--static-fill-alpha-subtle)',
          borderRadius: 2,
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            width: '60%',
            height: '100%',
            background: 'var(--non-semantic-fill-green-strong)',
            borderRadius: 2,
          }}
        />
      </div>
      <span style={{ fontSize: 12, color: 'var(--static-text-subtle)' }}>Fulfill personal information</span>
    </div>
  )
}

function SidebarContent() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      {/* Logo */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '14px 16px',
          borderBottom: '1px solid var(--static-stroke-subtle)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span
            aria-hidden
            style={{
              width: 24,
              height: 24,
              borderRadius: 6,
              background: 'var(--dynamic-primary-default)',
              color: 'var(--dynamic-on-primary-default)',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 14,
              fontWeight: 700,
            }}
          >
            w
          </span>
          <span style={{ fontSize: 15, fontWeight: 600, color: 'var(--static-text-base)' }}>Wideset</span>
        </div>
        <IconButton icon={IconArrowDown} variant="secondary" preset="ghost" size="sm" />
      </div>

      {/* Workspace card */}
      <div style={{ padding: '12px 12px 4px' }}>
        <button
          type="button"
          className="ws-ghost ws-focus"
          style={{
            width: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '8px 12px',
            border: '1px solid var(--static-stroke-base)',
            borderRadius: 8,
            background: 'var(--static-fill-foreground)',
            cursor: 'pointer',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
            <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--static-text-base)' }}>Widelab</span>
            <span style={{ fontSize: 12, color: 'var(--static-text-subtle)' }}>31 seats</span>
          </div>
          <IconArrowDown style={{ fontSize: 16, color: 'var(--static-text-subtle)' }} />
        </button>
      </div>

      {/* Nav */}
      <nav style={{ display: 'flex', flexDirection: 'column', gap: 2, padding: '8px' }}>
        <NavLink icon={IconDashboardLine} label="Explore" />
        <NavLink icon={IconClock}         label="Recent" />
        <NavLink icon={IconStar}          label="Starred" />
      </nav>

      {/* Pinned Spaces */}
      <div style={{ padding: '0 8px' }}>
        <SidebarSectionLabel>Pinned Spaces</SidebarSectionLabel>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <SpaceItem color="violet" label="Project Kick-off" />
          <SpaceItem color="green"  label="Research & Discovery" />
          <SpaceItem color="blue"   label="Ideas & Concepts" />
        </div>
      </div>

      {/* Spaces */}
      <div style={{ padding: '0 8px' }}>
        <SidebarSectionLabel>Spaces</SidebarSectionLabel>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <SpaceItem color="blue"  label="Design" />
          <SpaceItem color="blue"  label="Development Handoff" />
          <SpaceItem color="green" label="Feedback & Iteration" />
        </div>
      </div>

      <div style={{ flex: 1 }} />
      <SidebarFooter />
    </div>
  )
}

// ---------- Header ----------

function TopHeader() {
  return (
    <div
      style={{
        height: 48,
        flexShrink: 0,
        display: 'flex',
        alignItems: 'center',
        padding: '8px 20px',
        borderBottom: '1px solid var(--static-stroke-subtle)',
        background: 'var(--static-fill-foreground)',
        gap: 16,
      }}
    >
      <Breadcrumbs>
        <Breadcrumbs.Item>
          <IconFolderLine style={{ fontSize: 14, marginRight: 4 }} />
          Teams
        </Breadcrumbs.Item>
        <Breadcrumbs.Item>Projects</Breadcrumbs.Item>
        <Breadcrumbs.Item aria-disabled>_Design Analysis 2024</Breadcrumbs.Item>
      </Breadcrumbs>

      <div style={{ flex: 1 }} />

      <Button variant="secondary" preset="border" size="sm">Share</Button>
      <Button variant="secondary" preset="border" size="sm">
        <Button.Icon Icon={IconSettings4Line} />
        Settings
      </Button>
      <IconButton icon={IconChat3Line} variant="secondary" preset="ghost" size="sm" />
    </div>
  )
}

function TabsRow() {
  return (
    <div
      style={{
        height: 40,
        flexShrink: 0,
        display: 'flex',
        alignItems: 'center',
        padding: '0 20px',
        borderBottom: '1px solid var(--static-stroke-base)',
        background: 'var(--static-fill-foreground)',
        gap: 8,
      }}
    >
      <Tabs defaultValue="board">
        <Tabs.List>
          <Tabs.Item value="board"><Tabs.Label>Board</Tabs.Label></Tabs.Item>
          <Tabs.Item value="list"><Tabs.Label>List</Tabs.Label></Tabs.Item>
          <Tabs.Item value="calendar"><Tabs.Label>Calendar</Tabs.Label></Tabs.Item>
          <Tabs.Item value="table"><Tabs.Label>Table</Tabs.Label></Tabs.Item>
          <Tabs.Item value="gantt"><Tabs.Label>Gantt</Tabs.Label></Tabs.Item>
        </Tabs.List>
      </Tabs>

      <div style={{ flex: 1 }} />

      <Button variant="secondary" preset="ghost" size="sm">
        <Button.Icon Icon={IconSearch} />
        Search
      </Button>
      <Button variant="secondary" preset="ghost" size="sm">
        <Button.Icon Icon={IconFilter3Fill} />
        Filter
      </Button>
      <Button variant="secondary" preset="ghost" size="sm">
        <Button.Icon Icon={IconEditLine} />
        Customize
      </Button>
      <IconButton icon={IconArrowDown} variant="secondary" preset="ghost" size="sm" />
    </div>
  )
}

function FilterRow() {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        padding: '12px 20px',
        gap: 8,
      }}
    >
      <FilterButton
        placeholder="Team"
        options={[
          { value: 'design', label: 'Design' },
          { value: 'eng',    label: 'Engineering' },
          { value: 'pm',     label: 'Product' },
        ]}
        onChange={() => {}}
      />
      <FilterButton
        placeholder="Assigned to"
        options={[
          { value: 'me',  label: 'Me' },
          { value: 'all', label: 'Anyone' },
        ]}
        onChange={() => {}}
      />
      <FilterButton
        placeholder="Sort by newest"
        options={[
          { value: 'newest', label: 'Newest' },
          { value: 'oldest', label: 'Oldest' },
        ]}
        onChange={() => {}}
      />

      <div style={{ flex: 1 }} />

      <Button variant="secondary" preset="border" size="sm">
        <Button.Icon Icon={IconAdd} />
        Create
      </Button>
    </div>
  )
}

// ---------- Cards ----------

function MiniBadge({ label, color = 'neutral' }: { label: string; color?: CardBadge['color'] }) {
  return (
    <Badge color={color} emphasis="low" size="sm">
      {label}
    </Badge>
  )
}

function CardDetails({ data }: { data: CardDataDetails }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column' }}>
      {/* Header */}
      <div
        style={{
          padding: 12,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span
            aria-hidden
            style={{
              width: 24,
              height: 24,
              borderRadius: '50%',
              background: 'var(--static-fill-alpha-subtle)',
              border: '1px dashed var(--static-stroke-base)',
            }}
          />
          <span style={{ fontSize: 14, color: 'var(--static-text-base)' }}>{data.title}</span>
        </div>
        <IconButton icon={IconMore2Fill} variant="secondary" preset="ghost" size="xs" />
      </div>

      {/* Detail rows */}
      <div style={{ padding: '0 12px 8px', display: 'flex', flexDirection: 'column', gap: 8 }}>
        {data.rows.map((row, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <row.icon style={{ fontSize: 16, color: 'var(--static-text-subtle)' }} />
            <span style={{ fontSize: 13, color: 'var(--static-text-base)' }}>{row.label}</span>
          </div>
        ))}
      </div>

      {/* Bottom badge */}
      {data.bottomBadge && (
        <div style={{ padding: '0 12px 12px' }}>
          <Badge color={data.bottomBadge.color} emphasis="low" size="sm">
            {data.bottomBadge.label}
          </Badge>
        </div>
      )}
    </div>
  )
}

function CardAssignee({ data }: { data: CardDataAssignee }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column' }}>
      {/* Header */}
      <div
        style={{
          padding: 12,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flex: 1, minWidth: 0 }}>
          <Avatar size="sm" initials={data.initials} />
          <span style={{ fontSize: 14, color: 'var(--static-text-base)', fontWeight: 500 }}>{data.name}</span>
        </div>
        {data.trailing && (
          <span style={{ fontSize: 12, color: 'var(--static-text-subtle)' }}>{data.trailing}</span>
        )}
        {!data.trailing && (
          <IconButton icon={IconMore2Fill} variant="secondary" preset="ghost" size="xs" />
        )}
      </div>

      {/* Title */}
      <div style={{ padding: '0 12px 8px' }}>
        <p style={{ fontSize: 13, color: 'var(--static-text-base)', margin: 0, lineHeight: '20px' }}>{data.title}</p>
      </div>

      {/* Mini badges */}
      {data.miniBadges && data.miniBadges.length > 0 && (
        <div style={{ padding: '0 12px 8px', display: 'flex', gap: 4, flexWrap: 'wrap' }}>
          {data.miniBadges.map((b, i) => (
            <MiniBadge key={i} label={b.label} color={b.color} />
          ))}
        </div>
      )}

      {/* Extra title (separator section) */}
      {data.extraTitle && (
        <>
          <div style={{ borderTop: '1px solid var(--static-stroke-subtle)', margin: '0 12px' }} />
          <div style={{ padding: '8px 12px' }}>
            <p style={{ fontSize: 13, color: 'var(--static-text-base)', margin: 0 }}>{data.extraTitle}</p>
          </div>
        </>
      )}

      {/* Bottom badge + entity */}
      {(data.bottomBadge || data.bottomEntity) && (
        <div style={{ padding: '0 12px 12px', display: 'flex', flexDirection: 'column', gap: 8 }}>
          {data.bottomBadge && (
            <div>
              <Badge color={data.bottomBadge.color} emphasis="low" size="sm">
                {data.bottomBadge.label}
              </Badge>
            </div>
          )}
          {data.bottomEntity && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <data.bottomEntity.icon style={{ fontSize: 16, color: 'var(--static-text-subtle)' }} />
              <span style={{ fontSize: 13, color: 'var(--static-text-subtle)' }}>{data.bottomEntity.label}</span>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

function KanbanCard({ data }: { data: CardData }) {
  return (
    <div
      className="ws-card"
      style={{
        background: 'var(--static-fill-foreground)',
        border: '1px solid var(--static-stroke-base)',
        borderRadius: 8,
        boxShadow: '0 1px 1px rgba(20, 21, 26, 0.03)',
      }}
    >
      {data.kind === 'details' ? <CardDetails data={data} /> : <CardAssignee data={data} />}
    </div>
  )
}

// ---------- Kanban column ----------

function KanbanColumn({ column }: { column: Column }) {
  return (
    <div
      style={{
        width: 369,
        minWidth: 369,
        display: 'flex',
        flexDirection: 'column',
        gap: 8,
        padding: 8,
        background: 'var(--static-fill-alpha-subtle)',
        borderRadius: 8,
        height: 'fit-content',
        maxHeight: '100%',
      }}
    >
      {/* Column header */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 4,
          padding: '4px 8px',
        }}
      >
        <Tag size="sm" color={column.color}>
          {column.title}
        </Tag>
        <span style={{ fontSize: 13, color: 'var(--static-text-subtle)' }}>{column.count}</span>
        <IconButton icon={IconMore2Fill} variant="secondary" preset="ghost" size="xs" />
        <div style={{ flex: 1 }} />
        <IconButton icon={IconAdd} variant="secondary" preset="ghost" size="xs" />
      </div>

      {/* Cards */}
      {column.cards.map((card, i) => (
        <KanbanCard key={i} data={card} />
      ))}

      {/* +New task button */}
      <Button variant="secondary" preset="ghost" size="sm">
        <Button.Icon Icon={IconAdd} />
        New task
      </Button>
    </div>
  )
}

// ---------- Empty state (add new column) ----------

function AddNewColumnEmpty() {
  return (
    <div
      style={{
        width: 369,
        minWidth: 369,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'flex-start',
        gap: 16,
        padding: 32,
        height: 'fit-content',
      }}
    >
      {/* Illustration — exported as single SVG via use_figma (node 14715:40284) */}
      <img
        src={`${import.meta.env.BASE_URL}illustration-calendar.svg`}
        alt=""
        width={140}
        height={140}
        style={{ display: 'block' }}
      />


      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, maxWidth: 320, textAlign: 'center' }}>
        <h3 style={{ margin: 0, fontSize: 15, fontWeight: 600, color: 'var(--static-text-base)' }}>
          Add new column
        </h3>
        <p style={{ margin: 0, fontSize: 13, color: 'var(--static-text-subtle)', lineHeight: '18px' }}>
          Create a new column to better organize tasks and workflow stages on your board
        </p>
      </div>

      <Button variant="secondary" preset="border" size="sm">
        <Button.Icon Icon={IconAdd} />
        Create column
      </Button>
    </div>
  )
}

// ---------- Main ----------

function Kanban() {
  return (
    <div style={{ display: 'flex', height: '100%', background: 'var(--static-fill-foreground)' }}>
      {/* Sidebar — DS component, 260px wide */}
      <div style={{ borderRight: '1px solid var(--static-stroke-subtle)' }}>
        <Sidebar.Root defaultCollapsed={false}>
          <Sidebar.Section expandedContent={<SidebarContent />} collapsedContent={<div />} />
        </Sidebar.Root>
      </div>

      {/* Main area */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        <TopHeader />
        <TabsRow />
        <FilterRow />

        {/* Kanban board */}
        <div
          style={{
            flex: 1,
            minHeight: 0,
            display: 'flex',
            alignItems: 'flex-start',
            gap: 16,
            padding: '0 20px 20px',
            overflow: 'auto',
          }}
        >
          {COLUMNS.map((column) => (
            <KanbanColumn key={column.id} column={column} />
          ))}
          <AddNewColumnEmpty />
        </div>
      </div>
    </div>
  )
}

export default Kanban
