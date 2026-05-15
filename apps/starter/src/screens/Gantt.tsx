import { useState } from 'react'
import type { ReactNode } from 'react'
import {
  Avatar,
  Badge,
  Button,
  Checkbox,
  IconButton,
  SegmentedControl,
  Switch,
  Tabs,
  IconAdd,
  IconArrowLeft,
  IconArrowDown,
  IconChat3Line,
  IconChevronRight,
  IconClose,
  IconDashboardFill,
  IconDashboardLine,
  IconFilter3Fill,
  IconMailLine,
  IconMore2Fill,
  IconNotification3Line,
  IconSettings4Line,
  IconUser3Line,
} from '@widelab-development/design-system'

/* ------------------------------------------------------------------ *
 *  Gantt + task Side Panel — Figma node 13501:8087
 *  "Marketing" project, Gantt view with a task-detail panel open.
 *
 *  Pixel values + token names sourced verbatim from get_design_context.
 *  The DS `Sidepanel` is a portal/fixed Radix Dialog — in this multi-
 *  screen preview harness a portal escapes the screen container, so the
 *  panel shell is bespoke; everything inside uses real DS components.
 * ------------------------------------------------------------------ */

// ---------- Gantt data ----------

type Bar = { start: number; span: number; tone: 'solid' | 'ghost'; label?: string }

type PersonRow = {
  name: string
  initials: string
  percent: number
  bar?: Bar
  children?: { label: string; bar?: Bar }[]
}

const WEEKS = 13
const WEEK_PX = 40

const MONTHS = [
  { label: "January '24", weeks: 5 },
  { label: "February '24", weeks: 4 },
  { label: "March '24", weeks: 4 },
]

const PEOPLE: PersonRow[] = [
  { name: 'Adam Smith', initials: 'AS', percent: 44, bar: { start: 0, span: 4, tone: 'solid' } },
  {
    name: 'Tom Ford',
    initials: 'TF',
    percent: 32,
    bar: { start: 2, span: 2, tone: 'solid' },
    children: [
      { label: 'Market Research',   bar: { start: 2.5, span: 1.5, tone: 'solid', label: 'Market Research' } },
      { label: 'Goals and KPIs' },
      { label: 'Content Strategy',  bar: { start: 4,   span: 2,   tone: 'ghost', label: 'Content Strategy' } },
      { label: 'Photo shoots',      bar: { start: 5.5, span: 1.5, tone: 'ghost', label: 'Photo shoots' } },
      { label: 'Optimization',      bar: { start: 4.5, span: 4,   tone: 'ghost', label: 'Optimization' } },
      { label: 'Approvals' },
      { label: 'Post launch posts' },
    ],
  },
  { name: 'Cameron Williamson', initials: 'CW', percent: 0,  bar: { start: 3, span: 4, tone: 'solid' } },
  { name: 'Albert Flores',      initials: 'AF', percent: 30, bar: { start: 2.5, span: 2, tone: 'solid' } },
  { name: 'Courtney Henry',     initials: 'CH', percent: 0,  bar: { start: 8, span: 2.5, tone: 'ghost' } },
  { name: 'Jacob Jones',        initials: 'JJ', percent: 0,  bar: { start: 6, span: 2, tone: 'ghost' } },
  { name: 'Guy Hawkins',        initials: 'GH', percent: 0 },
]

// ---------- Progress ring ----------

function ProgressRing({ percent, size = 18 }: { percent: number; size?: number }) {
  const stroke = 2.5
  const r = (size - stroke) / 2
  const c = 2 * Math.PI * r
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ flexShrink: 0 }}>
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--static-stroke-base)" strokeWidth={stroke} />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke="var(--dynamic-primary-default)"
        strokeWidth={stroke}
        strokeLinecap="round"
        strokeDasharray={c}
        strokeDashoffset={c * (1 - percent / 100)}
        transform={`rotate(-90 ${size / 2} ${size / 2})`}
      />
    </svg>
  )
}

// ---------- Gantt background ----------

const ROW_H = 44
const PERSON_COL_W = 280

function TopNav() {
  const [view, setView] = useState<'a' | 'b'>('a')
  return (
    <div
      style={{
        height: 64,
        flexShrink: 0,
        display: 'flex',
        alignItems: 'center',
        gap: 16,
        padding: '12px 20px',
        borderBottom: '1px solid var(--static-stroke-base)',
        background: 'var(--static-fill-foreground)',
      }}
    >
      <IconButton icon={IconArrowLeft} variant="secondary" preset="ghost" size="md" />
      <nav style={{ display: 'flex', alignItems: 'center', gap: 6, flex: 1, fontSize: 12, color: 'var(--static-text-subtle)' }}>
        <span>Projects</span>
        <IconChevronRight style={{ fontSize: 12 }} />
        <span style={{ color: 'var(--static-text-base)' }}>Marketing</span>
      </nav>
      <SegmentedControl value={view} onValueChange={(v) => setView(v as 'a' | 'b')} size="sm">
        <SegmentedControl.Item value="a" Icon={IconDashboardFill} />
        <SegmentedControl.Item value="b" Icon={IconDashboardLine} />
      </SegmentedControl>
      <div style={{ display: 'flex', gap: 4 }}>
        <IconButton icon={IconNotification3Line} variant="secondary" preset="ghost" size="md" />
        <IconButton icon={IconMailLine} variant="secondary" preset="ghost" size="md" />
        <IconButton icon={IconSettings4Line} variant="secondary" preset="ghost" size="md" />
      </div>
    </div>
  )
}

function TitleRow() {
  return (
    <div
      style={{
        flexShrink: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '16px 20px 8px',
        background: 'var(--static-fill-foreground)',
      }}
    >
      <h1 style={{ margin: 0, fontSize: 22, fontWeight: 600, color: 'var(--static-text-base)' }}>Marketing</h1>
      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        <Avatar.Group maxCount={4} size="sm">
          <Avatar initials="AW" />
          <Avatar initials="TF" />
          <Avatar initials="ES" />
          <Avatar initials="KH" />
        </Avatar.Group>
        <div style={{ display: 'flex', gap: 8 }}>
          <Button variant="secondary" preset="border" size="sm">Share</Button>
          <Button variant="secondary" preset="border" size="sm">Filters</Button>
        </div>
      </div>
    </div>
  )
}

function GanttBar({ bar }: { bar: Bar }) {
  // Figma: Progress Bar — h:28, radius:8, top:12. Solid = brand-strong + 1.5px
  // dark border; ghost = alpha-subtle with backdrop blur.
  const solid = bar.tone === 'solid'
  return (
    <div
      className="ws-chip"
      style={{
        position: 'absolute',
        left: bar.start * WEEK_PX,
        width: bar.span * WEEK_PX,
        top: (ROW_H - 28) / 2,
        height: 28,
        borderRadius: 8,
        background: solid ? 'var(--non-semantic-fill-brand-strong)' : 'var(--static-fill-alpha-subtle)',
        border: solid ? '1.5px solid rgba(0,0,0,0.1)' : '1px solid var(--static-stroke-base)',
        backdropFilter: solid ? undefined : 'blur(12.5px)',
        display: 'flex',
        alignItems: 'center',
        gap: 4,
        padding: '0 8px',
        boxSizing: 'border-box',
      }}
    >
      {bar.label && (
        <span
          style={{
            fontSize: 12,
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            color: solid ? 'var(--non-semantic-text-brand-on-strong)' : 'var(--static-text-base)',
          }}
        >
          {bar.label}
        </span>
      )}
    </div>
  )
}

function GanttScreen() {
  const [expanded, setExpanded] = useState<Set<string>>(new Set(['Tom Ford']))

  const rows: { kind: 'person' | 'child'; person?: PersonRow; childLabel?: string; bar?: Bar }[] = []
  for (const p of PEOPLE) {
    rows.push({ kind: 'person', person: p, bar: p.bar })
    if (p.children && expanded.has(p.name)) {
      for (const c of p.children) rows.push({ kind: 'child', childLabel: c.label, bar: c.bar })
    }
  }

  const toggle = (name: string) =>
    setExpanded((s) => {
      const n = new Set(s)
      if (n.has(name)) n.delete(name)
      else n.add(name)
      return n
    })

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: 'var(--static-fill-foreground)' }}>
      <TopNav />
      <TitleRow />

      <div style={{ flex: 1, minHeight: 0, display: 'flex', overflow: 'auto' }}>
        <div style={{ width: PERSON_COL_W, minWidth: PERSON_COL_W, borderRight: '1px solid var(--static-stroke-base)' }}>
          {/* Header row A — "Person" label (48px) */}
          <div
            style={{
              height: 48,
              display: 'flex',
              alignItems: 'center',
              padding: '0 16px',
              fontSize: 14,
              fontWeight: 500,
              color: 'var(--static-text-strong)',
              borderBottom: '1px solid var(--static-stroke-subtle)',
            }}
          >
            Person
          </div>
          {/* Header row B — Filters button (48px) */}
          <div
            style={{
              height: 48,
              display: 'flex',
              alignItems: 'center',
              padding: '0 16px',
              borderBottom: '1px solid var(--static-stroke-base)',
            }}
          >
            <Button variant="secondary" preset="border" size="sm">
              <Button.Icon Icon={IconFilter3Fill} />
              Filters
            </Button>
          </div>
          {rows.map((r, i) =>
            r.kind === 'person' ? (
              <div
                key={i}
                style={{
                  height: ROW_H,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: '0 16px',
                  borderBottom: '1px solid var(--static-stroke-subtle)',
                }}
              >
                <button
                  type="button"
                  onClick={() => r.person!.children && toggle(r.person!.name)}
                  style={{
                    border: 'none',
                    background: 'transparent',
                    cursor: r.person!.children ? 'pointer' : 'default',
                    padding: 0,
                    display: 'flex',
                    width: 16,
                  }}
                >
                  {r.person!.children && (
                    <IconArrowDown
                      style={{
                        fontSize: 16,
                        color: 'var(--static-text-subtle)',
                        transform: expanded.has(r.person!.name) ? 'none' : 'rotate(-90deg)',
                      }}
                    />
                  )}
                </button>
                <Avatar size="sm" initials={r.person!.initials} />
                <span style={{ flex: 1, fontSize: 14, color: 'var(--static-text-base)' }}>{r.person!.name}</span>
                <span style={{ fontSize: 12, color: 'var(--static-text-subtle)' }}>{r.person!.percent}%</span>
                <ProgressRing percent={r.person!.percent} />
              </div>
            ) : (
              <div
                key={i}
                style={{
                  height: ROW_H,
                  display: 'flex',
                  alignItems: 'center',
                  padding: '0 16px 0 56px',
                  fontSize: 13,
                  color: 'var(--static-text-subtle)',
                  borderBottom: '1px solid var(--static-stroke-subtle)',
                }}
              >
                {r.childLabel}
              </div>
            ),
          )}
          <div
            style={{
              height: ROW_H,
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              padding: '0 16px',
              fontSize: 13,
              color: 'var(--static-text-subtle)',
            }}
          >
            <IconAdd style={{ fontSize: 16 }} />
            New project
          </div>
        </div>

        <div style={{ minWidth: WEEKS * WEEK_PX }}>
          {/* Header row A — month names (48px) */}
          <div style={{ height: 48, display: 'flex', borderBottom: '1px solid var(--static-stroke-subtle)' }}>
            {MONTHS.map((m) => (
              <div
                key={m.label}
                style={{
                  width: m.weeks * WEEK_PX,
                  borderRight: '1px solid var(--static-stroke-subtle)',
                  display: 'flex',
                  alignItems: 'center',
                  padding: '0 16px',
                }}
              >
                <span style={{ fontSize: 14, fontWeight: 500, color: 'var(--static-text-strong)' }}>{m.label}</span>
              </div>
            ))}
          </div>
          {/* Header row B — week numbers (48px) */}
          <div style={{ height: 48, display: 'flex', borderBottom: '1px solid var(--static-stroke-base)' }}>
            {MONTHS.map((m) => (
              <div
                key={m.label}
                style={{
                  width: m.weeks * WEEK_PX,
                  borderRight: '1px solid var(--static-stroke-subtle)',
                  display: 'flex',
                  paddingTop: 12,
                }}
              >
                {['1', '8', '15', '22', '29'].map((wk) => (
                  <span
                    key={wk}
                    style={{
                      flex: 1,
                      textAlign: 'center',
                      fontSize: 12,
                      lineHeight: '16px',
                      color: 'var(--static-text-subtle)',
                    }}
                  >
                    {wk}
                  </span>
                ))}
              </div>
            ))}
          </div>

          {rows.map((r, i) => (
            <div
              key={i}
              style={{
                height: ROW_H,
                position: 'relative',
                borderBottom: '1px solid var(--static-stroke-subtle)',
                backgroundImage:
                  'repeating-linear-gradient(to right, transparent, transparent ' +
                  (WEEK_PX - 1) +
                  'px, var(--static-stroke-subtle) ' +
                  (WEEK_PX - 1) +
                  'px, var(--static-stroke-subtle) ' +
                  WEEK_PX +
                  'px)',
              }}
            >
              {r.bar && <GanttBar bar={r.bar} />}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// ---------- Side panel ----------

function FieldRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start', minHeight: 24 }}>
      <span style={{ width: 96, flexShrink: 0, fontSize: 14, lineHeight: '20px', color: 'var(--static-text-subtle)' }}>
        {label}
      </span>
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 8, minHeight: 20 }}>{children}</div>
    </div>
  )
}

function SubtaskRow({
  checked,
  label,
  trailing,
}: {
  checked: boolean
  label: string
  trailing?: ReactNode
}) {
  return (
    <div className="ws-row" style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '8px 12px' }}>
      <Checkbox checked={checked} />
      <span
        style={{
          flex: 1,
          fontSize: 14,
          lineHeight: '20px',
          color: 'var(--static-text-base)',
          textDecoration: checked ? 'line-through' : 'none',
          opacity: checked ? 0.55 : 1,
        }}
      >
        {label}
      </span>
      {trailing}
    </div>
  )
}

function ActivityCard() {
  return (
    <div
      style={{
        background: 'var(--static-fill-foreground)',
        borderRadius: 8,
        padding: '8px 8px 12px',
        marginTop: 8,
        display: 'flex',
        flexDirection: 'column',
        gap: 4,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: 4 }}>
        <span style={{ flex: 1, fontSize: 14, lineHeight: '20px', color: 'var(--static-text-strong)' }}>
          Create campaign content plan
        </span>
        <IconButton icon={IconMore2Fill} variant="secondary" preset="ghost" size="xs" />
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '0 4px' }}>
        <Badge color="neutral" emphasis="low" size="sm">
          <Badge.Icon Icon={IconUser3Line} />
          2 reviewers
        </Badge>
        <Badge color="neutral" emphasis="low" size="sm">Done by Esther</Badge>
        <div style={{ flex: 1 }} />
        <Badge color="neutral" emphasis="low" size="sm">
          <Badge.Icon Icon={IconChat3Line} />
          3
        </Badge>
      </div>
    </div>
  )
}

function ActivityItem({
  title,
  date,
  last,
  children,
}: {
  title: ReactNode
  date: string
  last?: boolean
  children?: ReactNode
}) {
  return (
    <div style={{ display: 'flex', gap: 14 }}>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: 8 }}>
        <span
          style={{
            width: 7.5,
            height: 7.5,
            borderRadius: '50%',
            background: 'var(--static-stroke-base)',
            marginTop: 6,
            flexShrink: 0,
          }}
        />
        {!last && <span style={{ flex: 1, width: 1, background: 'var(--static-stroke-base)' }} />}
      </div>
      <div style={{ flex: 1, paddingBottom: last ? 0 : 24 }}>
        <div style={{ fontSize: 14, lineHeight: '20px', color: 'var(--static-text-base)', fontWeight: 500 }}>{title}</div>
        <div style={{ fontSize: 14, lineHeight: '20px', color: 'var(--static-text-subtle)' }}>{date}</div>
        {children}
      </div>
    </div>
  )
}

function SidePanel() {
  const [tab, setTab] = useState('overview')

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        background: 'rgba(15, 15, 15, 0.2)',
        display: 'flex',
        justifyContent: 'flex-end',
        padding: 8,
        boxSizing: 'border-box',
        zIndex: 10,
      }}
    >
      <div
        style={{
          width: 560,
          background: 'var(--static-fill-foreground)',
          borderRadius: 16,
          boxShadow:
            '0px 1px 0px 0px rgba(0,0,0,0.08), 0px 0px 0px 1px rgba(0,0,0,0.08), 0px 20px 26px 0px rgba(0,0,0,0.09), 0px 5px 7px 0px rgba(0,0,0,0.06), 0px 2px 3px 0px rgba(0,0,0,0.05), 0px 1px 2px 0px rgba(0,0,0,0.03)',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
        }}
      >
        {/* Header — 16px/24px padding */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '16px 24px',
            gap: 12,
            borderBottom: '1px solid var(--static-stroke-subtle)',
          }}
        >
          <Switch label="Private" labelPosition="right" />
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <Avatar.Group maxCount={5} size="sm">
              <Avatar initials="AW" />
              <Avatar initials="ES" />
              <Avatar initials="KH" />
              <Avatar initials="TF" />
              <Avatar initials="JD" />
            </Avatar.Group>
            <div style={{ display: 'flex', gap: 4 }}>
              <IconButton icon={IconMore2Fill} variant="secondary" preset="border" size="sm" />
              <IconButton icon={IconClose} variant="secondary" preset="border" size="sm" />
            </div>
          </div>
        </div>

        {/* Scrollable body */}
        <div style={{ flex: 1, minHeight: 0, overflowY: 'auto', display: 'flex', flexDirection: 'column' }}>
          {/* Title block — 24px padding */}
          <div style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 8 }}>
            <h2
              style={{
                margin: 0,
                fontSize: 24,
                fontWeight: 500,
                lineHeight: '32px',
                letterSpacing: '-0.4px',
                color: 'var(--static-text-strong)',
              }}
            >
              Launch social media campaign
            </h2>
            <p style={{ margin: 0, fontSize: 16, lineHeight: '24px', color: 'var(--static-text-subtle)' }}>
              Due date 14/04/2025
            </p>
          </div>

          {/* Fields — 0 24 24 padding */}
          <div style={{ padding: '0 24px 24px', display: 'flex', flexDirection: 'column', gap: 12 }}>
            <FieldRow label="Status">
              <Badge color="positive" emphasis="low" size="sm">Completed</Badge>
            </FieldRow>
            <FieldRow label="Labels">
              <Badge color="purple" emphasis="low" size="sm">Discover</Badge>
            </FieldRow>
            <FieldRow label="Assigned to">
              <Avatar size="sm" initials="AW" />
              <span style={{ fontSize: 14, color: 'var(--static-text-strong)' }}>Alexandar Wright</span>
            </FieldRow>
            <FieldRow label="Due Date">
              <span style={{ fontSize: 14, color: 'var(--static-text-strong)' }}>December 5, 2023</span>
            </FieldRow>
          </div>

          {/* Complete button — 0 24 24 */}
          <div style={{ padding: '0 24px 24px' }}>
            <Button variant="primary" preset="border" size="sm">
              <Button.Icon Icon={IconAdd} />
              Complete
            </Button>
          </div>

          {/* Subtask card — 0 24 24 */}
          <div style={{ padding: '0 24px 24px' }}>
            <div
              style={{
                border: '1px solid var(--static-stroke-base)',
                borderRadius: 8,
                padding: '6px 0 4px',
              }}
            >
              <SubtaskRow checked label="Create campaign content plan" />
              <SubtaskRow
                checked={false}
                label="Design promotional graphics"
                trailing={
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span style={{ fontSize: 14, color: 'var(--static-text-base)' }}>44%</span>
                    <ProgressRing percent={44} size={20} />
                  </div>
                }
              />
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  padding: '8px 14px',
                  fontSize: 14,
                  color: 'var(--static-text-subtle)',
                }}
              >
                <IconAdd style={{ fontSize: 16 }} />
                Add subtask
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div style={{ padding: '0 24px', borderBottom: '1px solid var(--static-stroke-subtle)' }}>
            <Tabs value={tab} onValueChange={setTab}>
              <Tabs.List>
                <Tabs.Item value="overview"><Tabs.Label>Overview</Tabs.Label></Tabs.Item>
                <Tabs.Item value="activity"><Tabs.Label>Activity Log</Tabs.Label></Tabs.Item>
                <Tabs.Item value="backlog"><Tabs.Label>Backlog</Tabs.Label></Tabs.Item>
                <Tabs.Item value="label"><Tabs.Label>Label</Tabs.Label></Tabs.Item>
              </Tabs.List>
            </Tabs>
          </div>

          {/* Activity feed — subtle-grey region, 25/24 padding */}
          <div style={{ flex: 1, background: 'var(--static-fill-alpha-subtle)', padding: '25px 24px' }}>
            <ActivityItem title="Subtask has been completed" date="15/09/2024">
              <ActivityCard />
            </ActivityItem>
            <ActivityItem
              title={
                <span>
                  Subtasks added by <span style={{ fontWeight: 600 }}>Esther</span>
                </span>
              }
              date="13/09/2024"
            />
            <ActivityItem
              title={
                <span>
                  Task created by <span style={{ fontWeight: 600 }}>Kathryn</span>
                </span>
              }
              date="13/09/2024"
              last
            />
          </div>
        </div>

        {/* Footer — 16/24 padding */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 24,
            padding: '16px 24px',
            borderTop: '1px solid var(--static-stroke-subtle)',
            background: 'var(--static-fill-foreground)',
            fontSize: 14,
            color: 'var(--static-text-subtle)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{ display: 'flex', gap: 4 }}>
              <span style={kbdStyle}>↑</span>
              <span style={kbdStyle}>↓</span>
            </div>
            <span>Navigate</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={kbdStyle}>←</span>
            <span>Return to parent</span>
          </div>
          <div style={{ flex: 1 }} />
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ ...kbdStyle, width: 'auto', padding: '0 6px' }}>esc</span>
            <span>Close</span>
          </div>
        </div>
      </div>
    </div>
  )
}

const kbdStyle = {
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: 24,
  height: 24,
  borderRadius: 6,
  background: 'var(--static-fill-foreground)',
  border: '1px solid var(--static-stroke-base)',
  boxShadow: '0px 1px 1px 0px rgba(20,21,26,0.03)',
  fontSize: 12,
  color: 'var(--static-text-base)',
} as const

// ---------- Main ----------

function Gantt() {
  return (
    <div style={{ position: 'relative', height: '100%' }}>
      <GanttScreen />
      <SidePanel />
    </div>
  )
}

export default Gantt
