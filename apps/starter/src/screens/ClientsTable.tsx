import { useState } from 'react'
import type { ReactNode, CSSProperties } from 'react'
import {
  Avatar,
  Badge,
  Button,
  Checkbox,
  IconButton,
  SegmentedControl,
  Search,
  Tag,
  IconAdd,
  IconArrowDown,
  IconDownload,
  IconFilter3Fill,
  IconFolderLine,
  IconMore2Fill,
  IconNotification3Line,
  IconPaletteLine,
  IconSortDesc,
} from '@widelab-development/design-system'

/* ------------------------------------------------------------------ *
 *  Clients management table — Figma node 13501:3173
 *  Wideset Core 1.0
 *
 *  Layout breakdown (matches Figma frame widths):
 *  - 56 px top header   (title + nav + search + avatar + icon)
 *  - 56 px toolbar      (segmented + 5 ghost buttons + share/export)
 *  - flex content       (sticky 32 + 80 col header, then data rows)
 *  - 40 px stats footer
 * ------------------------------------------------------------------ */

// ---------- Column widths (from Figma, sum = 1389) ----------

const COLS = {
  rowNum:    45,
  name:     152,
  customers:152,
  country:  152,
  date:     151,
  employees:152,
  market:   152,
  website:  152,
  address:  151,
  add:      317,
} as const

// ---------- Data ----------

type Status = 'No issues' | '2 issues' | '4 issues' | 'Risk found' | 'Unchecked' | ''

type CountryColor =
  | 'green' | 'lime' | 'red' | 'pink' | 'orange' | 'yellow'
  | 'violet' | 'purple' | 'indigo' | 'blue' | 'cyan' | 'teal' | 'brand'

type Row = {
  id: number
  name: string
  customers: number | null
  country: { label: string; color: CountryColor } | null
  date: string
  employees: number | null
  market: Status
  website: string
  address: string
}

const rows: Row[] = [
  { id: 0,  name: 'Tech Nova',          customers: 23, country: { label: 'Brazil',      color: 'green'   }, date: '03/15/2023', employees: 58,  market: 'No issues',  website: 'https://www.technova...',     address: '123 Elm St, Springfiel...' },
  { id: 1,  name: 'Eco Solutions',      customers: 37, country: { label: 'Japan',       color: 'red'     }, date: '07/22/2023', employees: 72,  market: 'No issues',  website: 'https://www.ecosoluti...',    address: '456 Maple Ave, Denv...' },
  { id: 2,  name: 'Skyline Innovations',customers: 15, country: { label: 'Nigeria',     color: 'lime'    }, date: '11/05/2023', employees: 14,  market: 'No issues',  website: 'https://www.skyline.c...',    address: '789 Oak Dr, Austin, ...' },
  { id: 3,  name: 'Terra Firma',        customers: 42, country: { label: 'Canada',      color: 'pink'    }, date: '01/30/2023', employees: 49,  market: 'No issues',  website: 'https://www.terrafirm...',    address: '321 Pine Rd, Seattle,...' },
  { id: 4,  name: 'Quantum Leap',       customers: 29, country: { label: 'Australia',   color: 'yellow'  }, date: '09/12/2023', employees: 27,  market: 'No issues',  website: 'https://www.quantum...',      address: '654 Cedar Blvd, Mia...' },
  { id: 5,  name: 'Pinnacle Tech',      customers: 8,  country: { label: 'India',       color: 'orange'  }, date: '04/18/2023', employees: 9,   market: '2 issues',   website: 'https://www.pinnaclet...',    address: '987 Birch Ln, Portla...' },
  { id: 6,  name: 'Future Vision',      customers: 34, country: { label: 'Germany',     color: 'yellow'  }, date: '06/25/2023', employees: 100, market: '4 issues',   website: 'https://www.futurevis...',    address: '135 Spruce Ct, Bost...' },
  { id: 7,  name: 'Aqua Vista',         customers: 11, country: { label: 'Mexico',      color: 'green'   }, date: '10/09/2023', employees: 18,  market: 'No issues',  website: 'https://www.aquavista...',    address: '' },
  { id: 8,  name: 'Summit Solutions',   customers: 27, country: { label: 'France',      color: 'blue'    }, date: '02/14/2023', employees: 25,  market: 'No issues',  website: 'https://www.summits....',     address: '' },
  { id: 9,  name: 'Metro Dynamics',     customers: 40, country: { label: 'Italy',       color: 'green'   }, date: '08/01/2023', employees: 46,  market: 'No issues',  website: 'https://www.metrody....',     address: '' },
  { id: 10, name: 'Pure Air Tech',      customers: 5,  country: { label: 'South Korea', color: 'orange'  }, date: '05/27/2023', employees: 9,   market: 'Risk found', website: 'https://www.pureairte...',    address: '' },
  { id: 11, name: 'Sunny Tech',         customers: 21, country: { label: 'Argentina',   color: 'cyan'    }, date: '12/03/2023', employees: 22,  market: 'Unchecked',  website: 'https://www.sunnytec...',     address: '852 Palm Blvd, Atla...' },
  { id: 12, name: 'New Horizons',       customers: 44, country: { label: 'Spain',       color: 'red'     }, date: '03/29/2023', employees: 50,  market: 'No issues',  website: 'https://www.newhoriz...',     address: '951 Cypress Dr, Dal...' },
  { id: 13, name: 'Vivid Life',         customers: 19, country: { label: 'Egypt',       color: 'red'     }, date: '11/11/2023', employees: 20,  market: 'No issues',  website: '',                            address: '258 Walnut St, Phil...' },
  { id: 14, name: 'Synergy Works',      customers: 32, country: null,                                       date: '',           employees: 35,  market: 'No issues',  website: '',                            address: '369 Chestnut Pl, Ph...' },
  { id: 15, name: 'Innovate Now',       customers: 3,  country: null,                                       date: '09/21/2023', employees: 4,   market: '',           website: 'https://www.innovate...',     address: '147 Dogwood Ln, Or...' },
  { id: 16, name: 'Spark Creative',     customers: null,country:{ label: 'Turkey',      color: 'pink'    }, date: '10/30/2023', employees: null,market: 'Unchecked',  website: 'https://www.sparkcre...',     address: '' },
  { id: 17, name: 'Unity Group',        customers: 36, country: null,                                       date: '02/05/2023', employees: 39,  market: 'Unchecked',  website: 'https://www.unitygro...',     address: '369 Larch St, Minn...' },
  { id: 18, name: 'Inspire Ideas',      customers: null,country:{ label: 'Netherlands', color: 'green'   }, date: '',           employees: null,market: '',           website: '',                            address: '' },
]

// ---------- Mini-chart decoration (column-header sparklines) ----------

// Pre-baked heights so the screen renders deterministically.
const H_CUSTOMERS = [1,2,4,2,7,18,12,19,24,11,21,19,11,13,17,21,11,7,18,9,6,2,4,2]
const H_COUNTRY   = [3,6,9,12,15,18,22,12,15,9,6,4,3,18,21,8,6,12,15,18,21,9,6,3]
const H_DATE      = [4,8,12,16,20,18,14,10,8,6,12,18,22,14,10,8,12,18,16,14,10,6,4,2]
const H_EMPLOYEES = [2,4,6,8,12,18,22,18,14,10,8,6,4,18,22,16,12,8,6,4,2,8,12,4]

function MiniHistogram({ heights }: { heights: number[] }) {
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 1, height: 24, width: 136 }}>
      {heights.map((h, i) => (
        <div
          key={i}
          style={{
            width: 4,
            height: Math.max(2, h),
            background: 'var(--non-semantic-fill-brand-subtle)',
            borderRadius: 1,
          }}
        />
      ))}
    </div>
  )
}

function MiniBars() {
  // Looks like a single solid bar
  return (
    <div
      style={{
        height: 24,
        width: 136,
        background: 'var(--non-semantic-fill-brand-subtle)',
        borderRadius: 2,
      }}
    />
  )
}

function MiniStatusStrip() {
  // Three segments showing the status mix (No issues / 2 issues / Risk)
  return (
    <div style={{ display: 'flex', gap: 2, height: 24, width: 136 }}>
      <div
        style={{
          flex: 14,
          background: 'var(--non-semantic-fill-green-subtle)',
          borderRadius: 2,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 11,
          color: 'var(--non-semantic-text-green-strong)',
        }}
      >
        106
      </div>
      <div
        style={{
          flex: 4,
          background: 'var(--non-semantic-fill-orange-subtle)',
          borderRadius: 2,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 11,
          color: 'var(--non-semantic-text-orange-strong)',
        }}
      >
        25
      </div>
      <div
        style={{
          flex: 1,
          background: 'var(--non-semantic-fill-red-subtle)',
          borderRadius: 2,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 11,
          color: 'var(--non-semantic-text-red-strong)',
        }}
      >
        6
      </div>
    </div>
  )
}

// ---------- Column header primitives ----------

function ColumnTypeChip({ type }: { type: 'string' | 'number' | 'status' }) {
  const marker =
    type === 'string' ? <span style={{ fontFamily: 'serif' }}>A</span> :
    type === 'number' ? <span>#</span> :
    <span style={{ fontSize: 6, lineHeight: 1 }}>●</span>

  const label =
    type === 'string' ? 'string' :
    type === 'number' ? 'number' :
    'status'

  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 4,
        fontSize: 10,
        lineHeight: '16px',
        color: 'var(--static-text-subtle)',
      }}
    >
      <span
        style={{
          width: 14,
          minWidth: 14,
          height: 14,
          borderRadius: 3,
          background: 'var(--static-fill-background)',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 10,
          color: 'var(--static-text-subtle)',
        }}
      >
        {marker}
      </span>
      {label}
    </span>
  )
}

function ColumnHeader({
  width,
  name,
  type,
  chart,
  footer,
}: {
  width: number
  name: string
  type: 'string' | 'number' | 'status'
  chart: ReactNode
  footer: string
}) {
  return (
    <div
      style={{
        width,
        minWidth: width,
        borderRight: '1px solid var(--static-stroke-subtle)',
        display: 'flex',
        flexDirection: 'column',
        background: 'var(--static-fill-alpha-subtle)',
      }}
    >
      {/* Name row — 32px */}
      <div
        style={{
          height: 32,
          padding: '0 8px',
          display: 'flex',
          alignItems: 'center',
          gap: 4,
          borderBottom: '1px solid var(--static-stroke-subtle)',
          fontSize: 13,
          color: 'var(--static-text-base)',
        }}
      >
        <span style={{ flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{name}</span>
        <IconArrowDown style={{ fontSize: 16, color: 'var(--static-text-subtle)' }} />
      </div>

      {/* Meta block — 80px — white background, caption/sm text */}
      <div
        style={{
          height: 80,
          padding: '8px',
          display: 'flex',
          flexDirection: 'column',
          gap: 4,
          background: 'var(--static-fill-foreground)',
        }}
      >
        <ColumnTypeChip type={type} />
        <div style={{ marginTop: 4 }}>{chart}</div>
        <div
          style={{
            marginTop: 4,
            display: 'flex',
            justifyContent: 'space-between',
            fontSize: 10,
            lineHeight: '16px',
            color: 'var(--static-text-subtle)',
          }}
        >
          <span>{footer}</span>
        </div>
      </div>
    </div>
  )
}

function ColumnHeaderRowNum() {
  return (
    <div
      style={{
        width: COLS.rowNum,
        minWidth: COLS.rowNum,
        borderRight: '1px solid var(--static-stroke-subtle)',
        display: 'flex',
        flexDirection: 'column',
        background: 'var(--static-fill-foreground)',
      }}
    >
      <div
        style={{
          height: 32,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          borderBottom: '1px solid var(--static-stroke-subtle)',
          background: 'var(--static-fill-alpha-subtle)',
        }}
      >
        <Checkbox checked={false} />
      </div>
      <div style={{ height: 80 }} />
    </div>
  )
}

function ColumnHeaderAdd() {
  return (
    <div
      style={{
        flex: 1,
        minWidth: COLS.add,
        display: 'flex',
        flexDirection: 'column',
        background: 'var(--static-fill-foreground)',
      }}
    >
      <div
        style={{
          height: 32,
          display: 'flex',
          alignItems: 'center',
          padding: '0 8px',
          borderBottom: '1px solid var(--static-stroke-subtle)',
          background: 'var(--static-fill-alpha-subtle)',
        }}
      >
        <IconAdd style={{ fontSize: 16, color: 'var(--static-text-subtle)' }} />
      </div>
      <div style={{ height: 80 }} />
    </div>
  )
}

// ---------- Data row primitives ----------

function Cell({
  width,
  children,
  align = 'left',
  center,
  grow,
  style,
}: {
  width: number
  children?: ReactNode
  align?: 'left' | 'right'
  center?: boolean
  grow?: boolean
  style?: CSSProperties
}) {
  return (
    <div
      style={{
        width: grow ? undefined : width,
        minWidth: width,
        flex: grow ? 1 : undefined,
        height: '100%',
        padding: '0 8px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: center ? 'center' : align === 'right' ? 'flex-end' : 'flex-start',
        borderRight: grow ? 'none' : '1px solid var(--static-stroke-subtle)',
        fontSize: 13,
        color: 'var(--static-text-base)',
        whiteSpace: 'nowrap',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        ...style,
      }}
    >
      {children}
    </div>
  )
}

function StatusBadge({ status }: { status: Status }) {
  if (status === '') return null

  // Badge takes `color` (not `variant`) + `emphasis` (low = soft tint, high = inverse).
  // Figma shows soft tints for issue/risk states and a dark chip for "Unchecked".
  const config: Record<
    Exclude<Status, ''>,
    { color: 'positive' | 'notice' | 'negative' | 'neutral'; emphasis: 'low' | 'high' }
  > = {
    'No issues':  { color: 'positive', emphasis: 'low' },
    '2 issues':   { color: 'notice',   emphasis: 'low' },
    '4 issues':   { color: 'notice',   emphasis: 'low' },
    'Risk found': { color: 'negative', emphasis: 'low' },
    'Unchecked':  { color: 'neutral',  emphasis: 'low' },
  }
  const { color, emphasis } = config[status]

  return (
    <Badge color={color} emphasis={emphasis} size="sm">
      {status}
    </Badge>
  )
}

function DataRow({
  row,
  index,
  selected,
  onToggle,
}: {
  row: Row
  index: number
  selected: boolean
  onToggle: () => void
}) {
  return (
    <div
      className="ws-row"
      style={{
        display: 'flex',
        height: 32,
        width: '100%',
        minWidth: 'max-content',
        borderBottom: '1px solid var(--static-stroke-subtle)',
        background: selected ? 'var(--static-fill-background)' : 'var(--static-fill-foreground)',
      }}
    >
      {/* Row number — checkbox shows on hover; we always show index */}
      <Cell width={COLS.rowNum} center>
        {selected ? (
          <Checkbox checked onCheckedChange={onToggle} />
        ) : (
          <span style={{ fontSize: 12, color: 'var(--static-text-subtle)' }} onClick={onToggle}>
            {index}
          </span>
        )}
      </Cell>

      <Cell width={COLS.name}>{row.name}</Cell>

      <Cell width={COLS.customers} align="right">
        {row.customers != null ? row.customers : ''}
      </Cell>

      <Cell width={COLS.country}>
        {row.country && (
          <Tag size="sm" color={row.country.color}>
            {row.country.label}
          </Tag>
        )}
      </Cell>

      <Cell width={COLS.date} style={{ color: 'var(--static-text-base)' }}>
        {row.date}
      </Cell>

      <Cell width={COLS.employees} align="right">
        {row.employees != null ? row.employees : ''}
      </Cell>

      <Cell width={COLS.market}>
        <StatusBadge status={row.market} />
      </Cell>

      <Cell width={COLS.website}>
        {row.website && (
          <span
            style={{
              color: 'var(--static-text-base)',
              textDecoration: 'underline',
              textUnderlineOffset: 2,
            }}
          >
            {row.website}
          </span>
        )}
      </Cell>

      <Cell width={COLS.address}>{row.address}</Cell>

      <Cell width={COLS.add} grow />
    </div>
  )
}

// ---------- Top header (56px) ----------

function TopHeader() {
  return (
    <div
      style={{
        height: 56,
        flexShrink: 0,
        display: 'flex',
        alignItems: 'center',
        padding: '12px 20px',
        gap: 24,
        borderBottom: '1px solid var(--static-stroke-base)',
        background: 'var(--static-fill-foreground)',
      }}
    >
      {/* Title + Nav */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ fontSize: 18, fontWeight: 600, color: 'var(--static-text-base)' }}>Clients</span>
          <IconButton icon={IconArrowDown} variant="secondary" preset="ghost" size="sm" />
        </div>
        <nav style={{ display: 'flex', gap: 4 }}>
          {['Data', 'Forms', 'Activity Log'].map((label, i) => (
            <button
              key={label}
              type="button"
              className={`ws-ghost ws-focus${i === 0 ? ' is-selected' : ''}`}
              style={{
                border: 'none',
                background: 'transparent',
                padding: '6px 12px',
                borderRadius: 6,
                fontSize: 14,
                color: i === 0 ? 'var(--static-text-base)' : 'var(--static-text-subtle)',
                fontWeight: i === 0 ? 600 : 400,
                cursor: 'pointer',
              }}
            >
              {label}
            </button>
          ))}
        </nav>
      </div>

      {/* Spacer */}
      <div style={{ flex: 1 }} />

      {/* Search + Avatar + IconButton */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ width: 256 }}>
          <Search size="sm" placeholder="Search" />
        </div>
        <Avatar size="md" src={`${import.meta.env.BASE_URL}avatar-mw.png`} status="online" />
        <IconButton icon={IconNotification3Line} variant="secondary" preset="ghost" size="sm" />
      </div>
    </div>
  )
}

// ---------- Toolbar (56px) ----------

function ToolbarRow() {
  const [view, setView] = useState<'table' | 'list'>('table')

  return (
    <div
      style={{
        height: 56,
        flexShrink: 0,
        display: 'flex',
        alignItems: 'center',
        padding: '12px 20px',
        gap: 8,
        borderBottom: '1px solid var(--static-stroke-base)',
        background: 'var(--static-fill-foreground)',
      }}
    >
      <SegmentedControl
        value={view}
        onValueChange={(v) => setView(v as 'table' | 'list')}
        size="sm"
      >
        <SegmentedControl.Item value="table">Table</SegmentedControl.Item>
        <SegmentedControl.Item value="list">List</SegmentedControl.Item>
      </SegmentedControl>

      <div style={{ display: 'flex', gap: 0, marginLeft: 8 }}>
        <Button variant="secondary" preset="ghost" size="sm">
          <Button.Icon Icon={IconFilter3Fill} />
          Filter
        </Button>
        <Button variant="secondary" preset="ghost" size="sm">
          <Button.Icon Icon={IconFolderLine} />
          Group
        </Button>
        <Button variant="secondary" preset="ghost" size="sm">
          <Button.Icon Icon={IconSortDesc} />
          Sorted by 1 field
        </Button>
        <Button variant="secondary" preset="ghost" size="sm">
          <Button.Icon Icon={IconPaletteLine} />
          Color
        </Button>
        <Button variant="secondary" preset="ghost" size="sm">
          <Button.Icon Icon={IconMore2Fill} />
          More
        </Button>
      </div>

      <div style={{ flex: 1 }} />

      <Button variant="secondary" preset="ghost" size="sm">Share</Button>
      <Button variant="secondary" preset="border" size="sm">
        <Button.Icon Icon={IconDownload} />
        Export
      </Button>
      <IconButton icon={IconMore2Fill} variant="secondary" preset="ghost" size="sm" />
    </div>
  )
}

// ---------- Footer stats (40px) ----------

function FooterRow() {
  return (
    <div
      style={{
        height: 40,
        flexShrink: 0,
        display: 'flex',
        alignItems: 'center',
        padding: '4px 20px',
        gap: 24,
        borderTop: '1px solid var(--static-stroke-base)',
        background: 'var(--static-fill-foreground)',
        fontSize: 13,
      }}
    >
      <Stat label="Total clients"  value="18" />
      <Stat label="Total clients"  value="1,534" />
      <Stat label="Size"           value="831.3MB" />
      <Stat label="Rows"           value="32.3K" />
      <Stat label="Columns"        value="21" />

      <div style={{ flex: 1 }} />

      <Stat label="Latest Data" value="September 30, Saturday, 18:00 AM PST" />
    </div>
  )
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div style={{ display: 'flex', gap: 6 }}>
      <span style={{ color: 'var(--static-text-subtle)' }}>{label}</span>
      <span style={{ color: 'var(--static-text-base)' }}>{value}</span>
    </div>
  )
}

// ---------- Main ----------

function ClientsTable() {
  const [selected, setSelected] = useState<Set<number>>(new Set())
  const toggle = (id: number) => {
    setSelected((s) => {
      const n = new Set(s)
      if (n.has(id)) n.delete(id)
      else n.add(id)
      return n
    })
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: 'var(--static-fill-foreground)' }}>
      <TopHeader />
      <ToolbarRow />

      <div style={{ flex: 1, minHeight: 0, overflow: 'auto', background: 'var(--static-fill-foreground)' }}>
        {/* Sticky column header (112px = 32 + 80) */}
        <div
          style={{
            display: 'flex',
            alignItems: 'stretch',
            width: '100%',
            minWidth: 'max-content',
            borderBottom: '1px solid var(--static-stroke-base)',
            position: 'sticky',
            top: 0,
            zIndex: 1,
            background: 'var(--static-fill-foreground)',
          }}
        >
          <ColumnHeaderRowNum />
          <ColumnHeader width={COLS.name}      name="Client name"  type="string" chart={<MiniBars />}                              footer="Unique" />
          <ColumnHeader width={COLS.customers} name="# Customers"  type="number" chart={<MiniHistogram heights={H_CUSTOMERS} />}    footer="0 — 45" />
          <ColumnHeader width={COLS.country}   name="Country"      type="string" chart={<MiniHistogram heights={H_COUNTRY} />}      footer="6 unique values" />
          <ColumnHeader width={COLS.date}      name="Date added"   type="string" chart={<MiniHistogram heights={H_DATE} />}         footer="137 values" />
          <ColumnHeader width={COLS.employees} name="# Employees"  type="number" chart={<MiniHistogram heights={H_EMPLOYEES} />}    footer="0 — 101" />
          <ColumnHeader width={COLS.market}    name="Market"       type="status" chart={<MiniStatusStrip />}                        footer="2 unique values" />
          <ColumnHeader width={COLS.website}   name="Website"      type="string" chart={<MiniBars />}                              footer="76 values" />
          <ColumnHeader width={COLS.address}   name="Address"      type="string" chart={<MiniBars />}                              footer="123 values" />
          <ColumnHeaderAdd />
        </div>

        {/* Data rows */}
        {rows.map((row, i) => (
          <DataRow
            key={row.id}
            row={row}
            index={i}
            selected={selected.has(row.id)}
            onToggle={() => toggle(row.id)}
          />
        ))}

        {/* Add-row anchor */}
        <div style={{ display: 'flex', height: 32, width: '100%', minWidth: 'max-content', borderBottom: '1px solid var(--static-stroke-subtle)', background: 'var(--static-fill-foreground)' }}>
          <Cell width={COLS.rowNum} center>
            <span style={{ fontSize: 14, color: 'var(--static-text-subtle)' }}>+</span>
          </Cell>
          <Cell width={COLS.name} />
          <Cell width={COLS.customers} />
          <Cell width={COLS.country} />
          <Cell width={COLS.date} />
          <Cell width={COLS.employees} />
          <Cell width={COLS.market} />
          <Cell width={COLS.website} />
          <Cell width={COLS.address} />
          <Cell width={COLS.add} grow />
        </div>
      </div>

      <FooterRow />
    </div>
  )
}

export default ClientsTable
