import type { ComponentType, CSSProperties, SVGProps } from 'react'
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

type IconComponent = ComponentType<SVGProps<SVGSVGElement>>
type ChipTone = 'purple' | 'cyan' | 'green'
type ProjectTone = 'blue' | 'purple' | 'teal'

type CalendarEvent =
  | {
      kind: 'chip'
      title: string
      tone: ChipTone
      time?: string
      span?: number
    }
  | {
      kind: 'shift'
      title: string
      offset?: number
    }

type CalendarDay = {
  date: string
  muted?: boolean
  today?: boolean
  events?: CalendarEvent[]
}

const COLUMN_WIDTHS = [184, 184, 184, 184, 184, 120, 120]
const ROW_HEIGHT = 164.8
const WEEKDAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']

const CHIP_TONES: Record<ChipTone, { background: string; color: string }> = {
  purple: {
    background: 'var(--non-semantic-fill-purple-subtle)',
    color: 'var(--non-semantic-text-purple-on-subtle)',
  },
  cyan: {
    background: 'var(--non-semantic-fill-cyan-subtle)',
    color: 'var(--non-semantic-text-teal-on-subtle)',
  },
  green: {
    background: 'var(--non-semantic-fill-green-subtle)',
    color: 'var(--non-semantic-text-green-on-subtle)',
  },
}

const PROJECT_TONES: Record<ProjectTone, string> = {
  blue: 'var(--non-semantic-fill-blue-strong)',
  purple: 'var(--non-semantic-fill-purple-strong)',
  teal: 'var(--non-semantic-fill-teal-strong)',
}

const WEEKS: CalendarDay[][] = [
  [
    { date: '29', muted: true, events: [{ kind: 'chip', title: 'Q1 UKR', tone: 'purple' }] },
    { date: '30', muted: true },
    { date: '1', today: true },
    { date: '2', events: [{ kind: 'shift', title: 'Standup', offset: 26 }] },
    { date: '3' },
    { date: '4' },
    { date: '5' },
  ],
  [
    { date: '6' },
    { date: '7', events: [{ kind: 'chip', title: 'Design Critique', time: '10am - 11 am', tone: 'green' }] },
    { date: '8', events: [{ kind: 'shift', title: 'Time off' }] },
    {
      date: '9',
      events: [
        { kind: 'chip', title: 'Design Jam', time: '8pm - 9pm', tone: 'green' },
        { kind: 'chip', title: 'Maciej & Michał', tone: 'green' },
      ],
    },
    { date: '10' },
    { date: '11' },
    { date: '12' },
  ],
  [
    { date: '13' },
    { date: '14', events: [{ kind: 'chip', title: 'Design Jam', tone: 'green', span: 3 }] },
    { date: '15' },
    { date: '16' },
    { date: '17' },
    { date: '18' },
    { date: '19' },
  ],
  [
    { date: '20', events: [{ kind: 'chip', title: 'Design Critique', time: '10am - 11 am', tone: 'cyan' }] },
    { date: '21' },
    { date: '22' },
    { date: '23', events: [{ kind: 'chip', title: 'Maciej & Michał', tone: 'green' }] },
    { date: '24' },
    { date: '25' },
    { date: '26' },
  ],
  [
    { date: '27' },
    { date: '28', events: [{ kind: 'chip', title: 'Sprint Planning', time: '8pm - 9pm', tone: 'purple' }] },
    { date: '29' },
    { date: '30' },
    { date: '31' },
    { date: '1', muted: true },
    { date: '2', muted: true },
  ],
]

function NavRow({
  icon: Icon,
  label,
  shortcut,
  active,
}: {
  icon: IconComponent
  label: string
  shortcut?: string
  active?: boolean
}) {
  return (
    <a
      href="#"
      onClick={(event) => event.preventDefault()}
      className={`ws-ghost ws-focus${active ? ' is-selected' : ''}`}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        padding: '6px 8px',
        borderRadius: 6,
        fontSize: 14,
        fontWeight: active ? 500 : 400,
        color: active ? 'var(--static-text-strong)' : 'var(--static-text-base)',
        textDecoration: 'none',
        background: active ? 'var(--static-fill-alpha-subtle)' : 'transparent',
      }}
    >
      <Icon style={{ fontSize: 16, color: 'var(--static-text-subtle)', flexShrink: 0 }} />
      <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{label}</span>
      {shortcut && (
        <span
          style={{
            marginLeft: 'auto',
            fontSize: 12,
            color: 'var(--static-text-subtle)',
            whiteSpace: 'nowrap',
          }}
        >
          {shortcut}
        </span>
      )}
    </a>
  )
}

function ProjectDot({ tone }: { tone: ProjectTone }) {
  return (
    <span
      aria-hidden
      style={{
        width: 14,
        height: 14,
        borderRadius: 4,
        background: PROJECT_TONES[tone],
        flexShrink: 0,
      }}
    />
  )
}

function ProjectRow({ label, tone }: { label: string; tone: ProjectTone }) {
  return (
    <a
      href="#"
      onClick={(event) => event.preventDefault()}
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
      <ProjectDot tone={tone} />
      <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{label}</span>
    </a>
  )
}

function SidebarSectionHeader({ children }: { children: string }) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '10px 8px 4px',
      }}
    >
      <span style={{ fontSize: 12, fontWeight: 500, color: 'var(--static-text-subtle)' }}>{children}</span>
      <IconAdd style={{ fontSize: 16, color: 'var(--static-text-subtle)' }} />
    </div>
  )
}

function SidebarContent() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '14px 16px' }}>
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
        <div style={{ display: 'flex', flexDirection: 'column', minWidth: 0, flex: 1 }}>
          <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--static-text-base)' }}>Wideset</span>
          <span style={{ fontSize: 12, color: 'var(--static-text-subtle)' }}>Team Plan</span>
        </div>
        <IconButton icon={IconChevronRight} variant="secondary" preset="ghost" size="sm" />
      </div>

      <div style={{ padding: '0 12px 8px' }}>
        <Search size="sm" placeholder="Search" />
      </div>

      <nav style={{ display: 'flex', flexDirection: 'column', gap: 2, padding: '0 8px' }}>
        <NavRow icon={IconMailLine} label="Inbox" shortcut="⌘1" />
        <NavRow icon={IconNotification3Line} label="Activity" shortcut="⌘2" />
        <NavRow icon={IconCalendar} label="Schedule" shortcut="⌘3" />
      </nav>

      <div style={{ padding: '0 8px' }}>
        <SidebarSectionHeader>Shared</SidebarSectionHeader>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <NavRow icon={IconFlashlightFill} label="Boosts" />
          <NavRow icon={IconFileCopyLine} label="Documents" active />
        </div>
      </div>

      <div style={{ padding: '0 8px' }}>
        <SidebarSectionHeader>Projects</SidebarSectionHeader>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <ProjectRow tone="blue" label="Design" />
          <ProjectRow tone="purple" label="Development Handoff" />
          <ProjectRow tone="teal" label="Feedback & Iteration" />
          <NavRow icon={IconAdd} label="Add new project" />
        </div>
      </div>

      <div style={{ flex: 1 }} />

      <nav style={{ display: 'flex', flexDirection: 'column', gap: 2, padding: '0 8px 8px' }}>
        <NavRow icon={IconSettings4Line} label="Settings" />
        <NavRow icon={IconQuestionLine} label="Help" />
      </nav>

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
        <div style={{ display: 'flex', flexDirection: 'column', minWidth: 0, flex: 1 }}>
          <span style={{ fontSize: 13, fontWeight: 500, color: 'var(--static-text-base)' }}>Adam Smith</span>
          <span
            style={{
              fontSize: 12,
              color: 'var(--static-text-subtle)',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
            }}
          >
            hello@wideset.co
          </span>
        </div>
        <IconButton icon={IconChevronRight} variant="secondary" preset="ghost" size="sm" />
      </div>
    </div>
  )
}

function TextButton({
  icon: Icon,
  label,
  active,
}: {
  icon: IconComponent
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
        border: 0,
        borderRadius: 8,
        cursor: 'pointer',
        fontSize: 14,
        fontWeight: 500,
        letterSpacing: -0.1,
        color: 'var(--static-text-strong)',
        background: active ? 'var(--static-fill-alpha-subtle)' : 'transparent',
      }}
    >
      <Icon style={{ fontSize: 16, flexShrink: 0 }} />
      <span style={{ padding: '0 2px', whiteSpace: 'nowrap' }}>{label}</span>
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
        boxSizing: 'border-box',
      }}
    >
      <span
        style={{
          fontSize: 18,
          fontWeight: 500,
          letterSpacing: -0.2,
          color: 'var(--static-text-base)',
          whiteSpace: 'nowrap',
        }}
      >
        Product Design
      </span>
      <span aria-hidden style={{ width: 1, height: 20, background: 'var(--static-stroke-base)' }} />
      <div style={{ display: 'flex', alignItems: 'center', gap: 2 }}>
        <TextButton icon={IconListView} label="List" />
        <TextButton icon={IconCalendar} label="Calendar" active />
        <TextButton icon={IconLayoutBoard} label="Board" />
        <TextButton icon={IconLayoutTimeline} label="Timeline" />
        <TextButton icon={IconTableLine} label="Table" />
        <TextButton icon={IconAdd} label="View" />
      </div>
      <div style={{ flex: 1 }} />
      <Avatar.Group maxCount={3} size="sm">
        <Avatar initials="AW" />
        <Avatar initials="ES" />
        <Avatar initials="KH" />
      </Avatar.Group>
      <Button variant="secondary" preset="border" size="sm">
        Share
      </Button>
    </div>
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
        boxSizing: 'border-box',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          <IconButton icon={IconChevronLeft} variant="secondary" preset="ghost" size="sm" />
          <IconButton icon={IconChevronRight} variant="secondary" preset="ghost" size="sm" />
        </div>
        <span
          style={{
            fontSize: 18,
            fontWeight: 500,
            letterSpacing: -0.2,
            color: 'var(--static-text-base)',
            whiteSpace: 'nowrap',
          }}
        >
          May 2024
        </span>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 2 }}>
        <TextButton icon={IconFilter3Fill} label="1 filter" active />
        <TextButton icon={IconSortDesc} label="Sort" />
        <TextButton icon={IconCalendarWeek} label="Week" />
        <TextButton icon={IconSearch} label="Search" />
        <IconButton icon={IconMore2Fill} variant="secondary" preset="ghost" size="sm" />
      </div>
    </div>
  )
}

function EventChip({ event }: { event: Extract<CalendarEvent, { kind: 'chip' }> }) {
  const tone = CHIP_TONES[event.tone]
  const style: CSSProperties = {
    width: event.span ? event.span * 184 - 13 : '100%',
    borderRadius: '6px 8px 8px 6px',
    padding: '6px 8px',
    background: tone.background,
    display: 'flex',
    flexDirection: 'column',
    gap: 4,
    boxSizing: 'border-box',
    overflow: 'hidden',
    position: 'relative',
    zIndex: 5,
  }

  return (
    <div className="ws-chip" style={style}>
      <span
        style={{
          fontSize: 12,
          lineHeight: '16px',
          fontWeight: 500,
          color: tone.color,
          whiteSpace: 'nowrap',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
        }}
      >
        {event.title}
      </span>
      {event.time && (
        <span
          style={{
            fontSize: 12,
            lineHeight: '16px',
            color: tone.color,
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          }}
        >
          {event.time}
        </span>
      )}
    </div>
  )
}

function ShiftEvent({ event }: { event: Extract<CalendarEvent, { kind: 'shift' }> }) {
  return (
    <div style={{ paddingTop: event.offset ?? 0 }}>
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
          whiteSpace: 'nowrap',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
        }}
      >
        {event.title}
      </div>
    </div>
  )
}

function DateMarker({ day }: { day: CalendarDay }) {
  if (day.today) {
    return (
      <span
        style={{
          position: 'absolute',
          right: 6,
          bottom: 6,
          width: 20,
          height: 20,
          borderRadius: 6,
          background: 'var(--static-fill-alpha-subtle)',
          color: 'var(--static-text-base)',
          fontSize: 14,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {day.date}
      </span>
    )
  }

  return (
    <span
      style={{
        position: 'absolute',
        right: 7,
        bottom: 7,
        fontSize: 14,
        color: 'var(--static-text-subtle)',
        opacity: day.muted ? 0.55 : 1,
      }}
    >
      {day.date}
    </span>
  )
}

function CalendarCell({
  day,
  columnIndex,
  showWeekday,
}: {
  day: CalendarDay
  columnIndex: number
  showWeekday: boolean
}) {
  const width = COLUMN_WIDTHS[columnIndex]

  return (
    <div
      className="ws-cell"
      style={{
        width,
        minWidth: width,
        height: ROW_HEIGHT,
        position: 'relative',
        borderBottom: '1px solid var(--static-stroke-subtle)',
        borderRight: '1px solid var(--static-stroke-subtle)',
        background: 'transparent',
        boxSizing: 'border-box',
        overflow: 'visible',
      }}
    >
      {showWeekday && (
        <span
          style={{
            position: 'absolute',
            top: 8,
            left: 8,
            fontSize: 14,
            fontWeight: 500,
            color: 'var(--static-text-strong)',
            letterSpacing: -0.1,
          }}
        >
          {WEEKDAYS[columnIndex]}
        </span>
      )}
      <div
        style={{
          position: 'absolute',
          top: showWeekday ? 32 : 6,
          left: 6,
          right: 7,
          display: 'flex',
          flexDirection: 'column',
          gap: 4,
          zIndex: 3,
        }}
      >
        {day.events?.map((event, index) =>
          event.kind === 'chip' ? (
            <EventChip key={`${event.title}-${index}`} event={event} />
          ) : (
            <ShiftEvent key={`${event.title}-${index}`} event={event} />
          ),
        )}
      </div>
      <DateMarker day={day} />
    </div>
  )
}

function CalendarGrid() {
  return (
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
        {WEEKS.map((week, weekIndex) => (
          <div key={weekIndex} style={{ display: 'flex' }}>
            {week.map((day, columnIndex) => (
              <CalendarCell
                key={`${weekIndex}-${columnIndex}-${day.date}`}
                day={day}
                columnIndex={columnIndex}
                showWeekday={weekIndex === 0}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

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
        zIndex: 20,
        boxShadow:
          '0px 1px 0px 0px rgba(0,0,0,0.08), 0px 0px 0px 1px rgba(0,0,0,0.08), 0px 20px 26px 0px rgba(0,0,0,0.09), 0px 5px 7px 0px rgba(0,0,0,0.06), 0px 2px 3px 0px rgba(0,0,0,0.05), 0px 1px 2px 0px rgba(0,0,0,0.03)',
        boxSizing: 'border-box',
      }}
    >
      <div style={{ position: 'absolute', top: 16, right: 16 }}>
        <IconButton icon={IconClose} variant="secondary" preset="ghost" size="sm" />
      </div>
      <div style={{ display: 'flex', justifyContent: 'center', padding: '0 32px' }}>
        <img src={`${import.meta.env.BASE_URL}illustration-computer.svg`} alt="" width={140} height={140} />
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <h3
            style={{
              margin: 0,
              fontSize: 20,
              fontWeight: 500,
              lineHeight: '28px',
              letterSpacing: -0.4,
              color: 'var(--static-text-base)',
            }}
          >
            There are 3 new features!
          </h3>
          <p
            style={{
              margin: 0,
              fontSize: 14,
              lineHeight: '20px',
              color: 'var(--static-text-subtle)',
            }}
          >
            You can review and try them for free right now. This will be available for 2 weeks.
          </p>
        </div>
        <Button variant="secondary" preset="border" size="sm">
          Take me there
        </Button>
      </div>
    </div>
  )
}

function CalendarCodex() {
  return (
    <div style={{ display: 'flex', height: '100%', background: 'var(--static-fill-foreground)' }}>
      <div style={{ borderRight: '1px solid var(--static-stroke-subtle)' }}>
        <Sidebar.Root defaultCollapsed={false}>
          <Sidebar.Section expandedContent={<SidebarContent />} collapsedContent={<div />} />
        </Sidebar.Root>
      </div>

      <div style={{ position: 'relative', flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        <TopNavRow1 />
        <TopNavRow2 />
        <CalendarGrid />
        <InfoCard />
      </div>
    </div>
  )
}

export default CalendarCodex
