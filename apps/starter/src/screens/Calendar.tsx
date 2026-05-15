import type { ReactNode } from 'react'
import {
  Avatar,
  Button,
  IconButton,
  Search,
  Sidebar,
  IconAdd,
  IconCalendar,
  IconCalendarWeek,
  IconChevronLeft,
  IconChevronRight,
  IconClose,
  IconFileCopyLine,
  IconFilter3Fill,
  IconFlashlightFill,
  IconLayoutBoard,
  IconLayoutTimeline,
  IconListView,
  IconMailLine,
  IconMore2Fill,
  IconNotification3Line,
  IconQuestionLine,
  IconSearch,
  IconSettings4Line,
  IconSortDesc,
  IconTableLine,
} from '@widelab-development/design-system'

/* ------------------------------------------------------------------ *
 *  Calendar — Figma node 13525:38908
 *  "Product Design" project, month Calendar view (May 2024).
 *
 *  Sidebar (DS) + content: two-row top nav + 7×5 month grid.
 *  Pixel values + token names verbatim from get_design_context.
 * ------------------------------------------------------------------ */

// ---------- Calendar data ----------

type ChipColor = 'purple' | 'cyan' | 'green'

type EventChip = {
  kind: 'chip'
  title: string
  time?: string
  color: ChipColor
  span?: number // columns the chip spans (default 1)
}
type EventShift = { kind: 'shift'; title: string; offset?: number }
type CalEvent = EventChip | EventShift

type Day = {
  num: number
  muted?: boolean // days outside the current month
  today?: boolean
  events: CalEvent[]
}

const WEEKDAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']

// 5 weeks × 7 days. Apr 29 – Jun 2, 2024.
const WEEKS: Day[][] = [
  [
    { num: 29, muted: true, events: [{ kind: 'chip', title: 'Q1 UKR', color: 'purple' }] },
    { num: 30, muted: true, events: [] },
    { num: 1, today: true, events: [] },
    { num: 2, events: [{ kind: 'shift', title: 'Standup', offset: 26 }] },
    { num: 3, events: [] },
    { num: 4, events: [] },
    { num: 5, events: [] },
  ],
  [
    { num: 6, events: [] },
    { num: 7, events: [{ kind: 'chip', title: 'Design Critique', time: '10am - 11 am', color: 'green' }] },
    { num: 8, events: [{ kind: 'shift', title: 'Time off' }] },
    {
      num: 9,
      events: [
        { kind: 'chip', title: 'Design Jam', time: '8pm - 9pm', color: 'green' },
        { kind: 'chip', title: 'Maciej & Michał', color: 'green' },
      ],
    },
    { num: 10, events: [] },
    { num: 11, events: [] },
    { num: 12, events: [] },
  ],
  [
    { num: 13, events: [] },
    { num: 14, events: [{ kind: 'chip', title: 'Design Jam', color: 'green', span: 3 }] },
    { num: 15, events: [] },
    { num: 16, events: [] },
    { num: 17, events: [] },
    { num: 18, events: [] },
    { num: 19, events: [] },
  ],
  [
    { num: 20, events: [{ kind: 'chip', title: 'Design Critique', time: '10am - 11 am', color: 'cyan' }] },
    { num: 21, events: [] },
    { num: 22, events: [] },
    { num: 23, events: [{ kind: 'chip', title: 'Maciej & Michał', color: 'green' }] },
    { num: 24, events: [] },
    { num: 25, events: [] },
    { num: 26, events: [] },
  ],
  [
    { num: 27, events: [] },
    { num: 28, events: [{ kind: 'chip', title: 'Sprint Planning', time: '8pm - 9pm', color: 'purple' }] },
    { num: 29, events: [] },
    { num: 30, events: [] },
    { num: 31, events: [] },
    { num: 1, muted: true, events: [] },
    { num: 2, muted: true, events: [] },
  ],
]

// Column widths: Mon–Fri 184, Sat–Sun 120 (sum = 1160).
const COL_W = [184, 184, 184, 184, 184, 120, 120]
const ROW_H = 164.8

const CHIP_TOKENS: Record<ChipColor, { bg: string; fg: string }> = {
  purple: { bg: 'var(--non-semantic-fill-purple-subtle)', fg: 'var(--non-semantic-text-purple-on-subtle)' },
  cyan:   { bg: 'var(--non-semantic-fill-cyan-subtle)',   fg: 'var(--non-semantic-text-teal-on-subtle)' },
  green:  { bg: 'var(--non-semantic-fill-green-subtle)',  fg: 'var(--non-semantic-text-green-on-subtle)' },
}

// ---------- Event chips ----------

function ChipEvent({ ev }: { ev: EventChip }) {
  const t = CHIP_TOKENS[ev.color]
  const span = ev.span ?? 1
  // A multi-day chip overflows its cell to the right.
  const width = span > 1 ? span * 184 - 13 : '100%'
  return (
    <div
      className="ws-chip"
      style={{
        width,
        background: t.bg,
        // Figma asymmetric radius: tl/bl 6, tr/br 8.
        borderRadius: '6px 8px 8px 6px',
        padding: '6px 8px',
        display: 'flex',
        flexDirection: 'column',
        gap: 4,
        boxSizing: 'border-box',
        overflow: 'hidden',
      }}
    >
      <span style={{ fontSize: 12, lineHeight: '16px', fontWeight: 500, color: t.fg, whiteSpace: 'nowrap' }}>
        {ev.title}
      </span>
      {ev.time && (
        <span style={{ fontSize: 12, lineHeight: '16px', color: t.fg, whiteSpace: 'nowrap' }}>{ev.time}</span>
      )}
    </div>
  )
}

function ShiftEvent({ ev }: { ev: EventShift }) {
  return (
    <div
      className="ws-chip"
      style={{
        width: '100%',
        borderRadius: '6px 8px 8px 6px',
        padding: '6px 8px',
        boxSizing: 'border-box',
        color: 'var(--static-text-subtle)',
        fontSize: 12,
        lineHeight: '16px',
        background:
          'repeating-linear-gradient(-45deg, var(--static-fill-alpha-subtle) 0 6px, transparent 6px 12px), var(--static-fill-alpha-subtle)',
      }}
    >
      {ev.title}
    </div>
  )
}

// ---------- Calendar cell ----------

function CalendarCell({
  day,
  weekday,
  colWidth,
}: {
  day: Day
  weekday?: string
  colWidth: number
}) {
  const topOffset = weekday ? 32 : 6
  return (
    <div
      className="ws-cell"
      style={{
        width: colWidth,
        minWidth: colWidth,
        height: ROW_H,
        position: 'relative',
        borderBottom: '1px solid var(--static-stroke-subtle)',
        borderRight: '1px solid var(--static-stroke-subtle)',
        // transparent — grid container owns the white fill so multi-day
        // chips that overflow into neighbouring cells aren't painted over.
        background: 'transparent',
        boxSizing: 'border-box',
      }}
    >
      {/* Weekday name — first row only */}
      {weekday && (
        <span
          style={{
            position: 'absolute',
            top: 8,
            left: 8,
            fontSize: 14,
            fontWeight: 500,
            color: 'var(--static-text-strong)',
            letterSpacing: '-0.1px',
          }}
        >
          {weekday}
        </span>
      )}

      {/* Date number — bottom-right; "today" gets a filled marker */}
      {day.today ? (
        <span
          style={{
            position: 'absolute',
            bottom: 6,
            right: 6,
            width: 20,
            height: 20,
            borderRadius: 6,
            background: 'var(--static-fill-alpha-subtle)',
            color: 'var(--static-text-base)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 14,
          }}
        >
          {day.num}
        </span>
      ) : (
        <span
          style={{
            position: 'absolute',
            bottom: 7,
            right: 7,
            fontSize: 14,
            color: 'var(--static-text-subtle)',
            opacity: day.muted ? 0.55 : 1,
          }}
        >
          {day.num}
        </span>
      )}

      {/* Events */}
      {day.events.length > 0 && (
        <div
          style={{
            position: 'absolute',
            top: topOffset,
            left: 6,
            right: 7,
            display: 'flex',
            flexDirection: 'column',
            gap: 4,
          }}
        >
          {day.events.map((ev, i) =>
            ev.kind === 'chip' ? (
              <ChipEvent key={i} ev={ev} />
            ) : (
              <div key={i} style={{ marginTop: ev.offset ?? 0 }}>
                <ShiftEvent ev={ev} />
              </div>
            ),
          )}
        </div>
      )}
    </div>
  )
}

// ---------- Sidebar ----------

function ProjectDot({ color }: { color: 'blue' | 'purple' | 'teal' }) {
  const map = {
    blue: 'var(--non-semantic-fill-blue-strong)',
    purple: 'var(--non-semantic-fill-purple-strong)',
    teal: 'var(--non-semantic-fill-teal-strong)',
  } as const
  return <span aria-hidden style={{ width: 14, height: 14, borderRadius: 4, background: map[color], flexShrink: 0 }} />
}

function NavRow({
  icon: Icon,
  label,
  shortcut,
  active,
  dot,
}: {
  icon?: typeof IconAdd
  label: string
  shortcut?: string
  active?: boolean
  dot?: ReactNode
}) {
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
        textDecoration: 'none',
        color: active ? 'var(--static-text-strong)' : 'var(--static-text-base)',
        background: active ? 'var(--static-fill-alpha-subtle)' : 'transparent',
        fontWeight: active ? 500 : 400,
      }}
    >
      {Icon && <Icon style={{ fontSize: 16, color: 'var(--static-text-subtle)' }} />}
      {dot}
      <span style={{ flex: 1 }}>{label}</span>
      {shortcut && <span style={{ fontSize: 12, color: 'var(--static-text-subtle)' }}>{shortcut}</span>}
    </a>
  )
}

function SidebarSectionLabel({ children, action }: { children: ReactNode; action?: boolean }) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '8px 8px 4px',
      }}
    >
      <span style={{ fontSize: 12, fontWeight: 500, color: 'var(--static-text-subtle)' }}>{children}</span>
      {action && <IconAdd style={{ fontSize: 14, color: 'var(--static-text-subtle)' }} />}
    </div>
  )
}

function SidebarContent() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      {/* Workspace header */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          padding: '14px 16px',
        }}
      >
        <span
          aria-hidden
          style={{
            width: 32,
            height: 32,
            borderRadius: 8,
            background: 'var(--dynamic-primary-default)',
            color: 'var(--dynamic-on-primary-default)',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 16,
            fontWeight: 700,
            flexShrink: 0,
          }}
        >
          W
        </span>
        <div style={{ display: 'flex', flexDirection: 'column', flex: 1, minWidth: 0 }}>
          <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--static-text-base)' }}>Wideset</span>
          <span style={{ fontSize: 12, color: 'var(--static-text-subtle)' }}>Team Plan</span>
        </div>
        <IconButton icon={IconChevronRight} variant="secondary" preset="ghost" size="sm" />
      </div>

      {/* Search */}
      <div style={{ padding: '0 12px 8px' }}>
        <Search size="sm" placeholder="Search" />
      </div>

      {/* Primary nav */}
      <nav style={{ display: 'flex', flexDirection: 'column', gap: 2, padding: '0 8px' }}>
        <NavRow icon={IconMailLine}         label="Inbox"    shortcut="⌘1" />
        <NavRow icon={IconNotification3Line} label="Activity" shortcut="⌘2" />
        <NavRow icon={IconCalendar}          label="Schedule" shortcut="⌘3" />
      </nav>

      {/* Shared */}
      <div style={{ padding: '0 8px' }}>
        <SidebarSectionLabel action>Shared</SidebarSectionLabel>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <NavRow icon={IconFlashlightFill} label="Boosts" />
          <NavRow icon={IconFileCopyLine}   label="Documents" active />
        </div>
      </div>

      {/* Projects */}
      <div style={{ padding: '0 8px' }}>
        <SidebarSectionLabel action>Projects</SidebarSectionLabel>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <NavRow dot={<ProjectDot color="blue" />}   label="Design" />
          <NavRow dot={<ProjectDot color="purple" />} label="Development Handoff" />
          <NavRow dot={<ProjectDot color="teal" />}   label="Feedback & Iteration" />
          <NavRow icon={IconAdd} label="Add new project" />
        </div>
      </div>

      <div style={{ flex: 1 }} />

      {/* Settings / Help */}
      <nav style={{ display: 'flex', flexDirection: 'column', gap: 2, padding: '8px' }}>
        <NavRow icon={IconSettings4Line} label="Settings" />
        <NavRow icon={IconQuestionLine}  label="Help" />
      </nav>

      {/* User footer */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          padding: '12px 16px',
          borderTop: '1px solid var(--static-stroke-subtle)',
        }}
      >
        <Avatar size="sm" initials="AS" />
        <div style={{ display: 'flex', flexDirection: 'column', flex: 1, minWidth: 0 }}>
          <span style={{ fontSize: 13, fontWeight: 500, color: 'var(--static-text-base)' }}>Adam Smith</span>
          <span style={{ fontSize: 12, color: 'var(--static-text-subtle)' }}>hello@wideset.co</span>
        </div>
        <IconButton icon={IconChevronRight} variant="secondary" preset="ghost" size="sm" />
      </div>
    </div>
  )
}

// ---------- Top navigation ----------

function TabButton({
  icon: Icon,
  label,
  active,
}: {
  icon: typeof IconAdd
  label: string
  active?: boolean
}) {
  return (
    <button
      type="button"
      className={`ws-ghost ws-focus${active ? ' is-selected' : ''}`}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 2,
        height: 32,
        padding: '0 10px',
        border: 'none',
        borderRadius: 8,
        cursor: 'pointer',
        background: active ? 'var(--static-fill-alpha-subtle)' : 'transparent',
        color: 'var(--static-text-strong)',
        fontSize: 14,
        fontWeight: 500,
        letterSpacing: '-0.1px',
      }}
    >
      <Icon style={{ fontSize: 16 }} />
      <span style={{ padding: '0 2px' }}>{label}</span>
    </button>
  )
}

function TopNavRow1() {
  return (
    <div
      style={{
        height: 64,
        flexShrink: 0,
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        padding: '12px 20px',
        borderBottom: '1px solid var(--static-stroke-base)',
        background: 'var(--static-fill-foreground)',
      }}
    >
      <span
        style={{
          fontSize: 18,
          fontWeight: 500,
          letterSpacing: '-0.2px',
          color: 'var(--static-text-base)',
          whiteSpace: 'nowrap',
        }}
      >
        Product Design
      </span>
      <span aria-hidden style={{ width: 1, height: 20, background: 'var(--static-stroke-base)' }} />
      <div style={{ display: 'flex', gap: 2 }}>
        <TabButton icon={IconListView} label="List" />
        <TabButton icon={IconCalendar} label="Calendar" active />
        <TabButton icon={IconLayoutBoard} label="Board" />
        <TabButton icon={IconLayoutTimeline} label="Timeline" />
        <TabButton icon={IconTableLine} label="Table" />
        <TabButton icon={IconAdd} label="View" />
      </div>

      <div style={{ flex: 1 }} />

      <Avatar.Group maxCount={3} size="sm">
        <Avatar initials="AW" />
        <Avatar initials="ES" />
        <Avatar initials="KH" />
      </Avatar.Group>
      <Button variant="secondary" preset="border" size="sm">Share</Button>
    </div>
  )
}

function ActionButton({
  icon: Icon,
  label,
  active,
}: {
  icon: typeof IconAdd
  label: string
  active?: boolean
}) {
  return (
    <button
      type="button"
      className={`ws-ghost ws-focus${active ? ' is-selected' : ''}`}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 2,
        height: 32,
        padding: '0 10px',
        border: 'none',
        borderRadius: 8,
        cursor: 'pointer',
        background: active ? 'var(--static-fill-alpha-subtle)' : 'transparent',
        color: 'var(--static-text-strong)',
        fontSize: 14,
        fontWeight: 500,
        letterSpacing: '-0.1px',
      }}
    >
      <Icon style={{ fontSize: 16 }} />
      <span style={{ padding: '0 2px' }}>{label}</span>
    </button>
  )
}

function TopNavRow2() {
  return (
    <div
      style={{
        height: 48,
        flexShrink: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '8px 20px',
        borderBottom: '1px solid var(--static-stroke-base)',
        background: 'var(--static-fill-foreground)',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <div style={{ display: 'flex', gap: 4 }}>
          <IconButton icon={IconChevronLeft} variant="secondary" preset="ghost" size="sm" />
          <IconButton icon={IconChevronRight} variant="secondary" preset="ghost" size="sm" />
        </div>
        <span style={{ fontSize: 18, fontWeight: 500, letterSpacing: '-0.2px', color: 'var(--static-text-base)' }}>
          May 2024
        </span>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 2 }}>
        <ActionButton icon={IconFilter3Fill} label="1 filter" active />
        <ActionButton icon={IconSortDesc} label="Sort" />
        <ActionButton icon={IconCalendarWeek} label="Week" />
        <ActionButton icon={IconSearch} label="Search" />
        <IconButton icon={IconMore2Fill} variant="secondary" preset="ghost" size="sm" />
      </div>
    </div>
  )
}

// ---------- Info popover ----------

function InfoCard() {
  return (
    <div
      style={{
        position: 'absolute',
        right: 20,
        bottom: 20,
        width: 330,
        background: 'var(--static-fill-foreground)',
        borderRadius: 16,
        padding: 24,
        display: 'flex',
        flexDirection: 'column',
        gap: 24,
        boxShadow:
          '0px 1px 0px 0px rgba(0,0,0,0.08), 0px 0px 0px 1px rgba(0,0,0,0.08), 0px 20px 26px 0px rgba(0,0,0,0.09), 0px 5px 7px 0px rgba(0,0,0,0.06), 0px 2px 3px 0px rgba(0,0,0,0.05), 0px 1px 2px 0px rgba(0,0,0,0.03)',
        zIndex: 20,
      }}
    >
      <div style={{ position: 'absolute', top: 16, right: 16 }}>
        <IconButton icon={IconClose} variant="secondary" preset="ghost" size="sm" />
      </div>
      <div style={{ display: 'flex', justifyContent: 'center', padding: '0 32px' }}>
        <img src={`${import.meta.env.BASE_URL}illustration-computer.svg`} alt="" width={140} height={140} style={{ display: 'block' }} />
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <h3 style={{ margin: 0, fontSize: 20, fontWeight: 500, lineHeight: '28px', letterSpacing: '-0.4px', color: 'var(--static-text-base)' }}>
            There are 3 new features!
          </h3>
          <p style={{ margin: 0, fontSize: 14, lineHeight: '20px', color: 'var(--static-text-subtle)' }}>
            You can review and try them for free right now. This will be available for 2 weeks.
          </p>
        </div>
        <div>
          <Button variant="secondary" preset="border" size="sm">Take me there</Button>
        </div>
      </div>
    </div>
  )
}

// ---------- Main ----------

function Calendar() {
  return (
    <div style={{ display: 'flex', height: '100%', background: 'var(--static-fill-foreground)' }}>
      {/* Sidebar — DS component */}
      <div style={{ borderRight: '1px solid var(--static-stroke-subtle)' }}>
        <Sidebar.Root defaultCollapsed={false}>
          <Sidebar.Section expandedContent={<SidebarContent />} collapsedContent={<div />} />
        </Sidebar.Root>
      </div>

      {/* Content */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0, position: 'relative' }}>
        <TopNavRow1 />
        <TopNavRow2 />

        {/* Calendar grid */}
        <div style={{ flex: 1, minHeight: 0, overflow: 'auto' }}>
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              width: 1160,
              minWidth: 1160,
              background: 'var(--static-fill-foreground)',
            }}
          >
            {WEEKS.map((week, wi) => (
              <div key={wi} style={{ display: 'flex' }}>
                {week.map((day, di) => (
                  <CalendarCell
                    key={di}
                    day={day}
                    weekday={wi === 0 ? WEEKDAYS[di] : undefined}
                    colWidth={COL_W[di]}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>

        <InfoCard />
      </div>
    </div>
  )
}

export default Calendar
