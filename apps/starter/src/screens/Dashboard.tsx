import type { ComponentType, ReactNode, SVGProps } from 'react'
import {
  Avatar,
  Badge,
  Button,
  IconButton,
  Search,
  Sidebar,
  IconAdd,
  IconArrowDown,
  IconArrowLeftRightLine,
  IconBarChartLine,
  IconBox3Line,
  IconCalendar,
  IconChat3Line,
  IconChevronRight,
  IconClose,
  IconCodeLine,
  IconEditLine,
  IconFileCopyLine,
  IconFlashlightFill,
  IconHome,
  IconLayoutBoard,
  IconMore2Fill,
  IconNotification3Line,
  IconSecurePaymentLine,
  IconSettings4Line,
  IconUser3Line,
  IconWalletLine,
} from '@widelab-development/design-system'

/* ------------------------------------------------------------------ *
 *  Dashboard — a "vibe design" of a creator-business analytics screen.
 *  Composition reinterpreted with Wideset DS components + tokens:
 *  DS for Sidebar / Search / Button / IconButton / Avatar / Badge,
 *  primitives for the bespoke charts, metric blocks and stat cards.
 * ------------------------------------------------------------------ */

type IconCmp = ComponentType<SVGProps<SVGSVGElement>>

const BLUE = 'var(--non-semantic-fill-blue-strong)'

// ---------- Brand mark ----------

function WLogo({ size = 28 }: { size?: number }) {
  return (
    <span
      aria-hidden
      style={{
        width: size,
        height: size,
        borderRadius: size * 0.28,
        background: 'var(--dynamic-primary-default)',
        color: 'var(--dynamic-on-primary-default)',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: size * 0.5,
        fontWeight: 700,
        flexShrink: 0,
      }}
    >
      W
    </span>
  )
}

// ---------- Top bar ----------

function WorkspaceSwitcher() {
  return (
    <button
      type="button"
      className="ws-ghost ws-focus"
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        height: 36,
        padding: '0 8px',
        border: 'none',
        borderRadius: 8,
        background: 'transparent',
        cursor: 'pointer',
      }}
    >
      <span
        aria-hidden
        style={{
          width: 22,
          height: 22,
          borderRadius: 6,
          background: 'var(--static-fill-inverse-foreground)',
          color: 'var(--static-text-inverse-base, #fff)',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 11,
          fontWeight: 700,
        }}
      >
        M
      </span>
      <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--static-text-base)' }}>
        Mob Design Courses
      </span>
      <span style={{ display: 'inline-flex', flexDirection: 'column', color: 'var(--static-text-subtle)' }}>
        <IconArrowDown style={{ fontSize: 12, transform: 'rotate(180deg)', marginBottom: -3 }} />
        <IconArrowDown style={{ fontSize: 12 }} />
      </span>
    </button>
  )
}

function TopIcon({ icon: Icon, badge }: { icon: IconCmp; badge?: string }) {
  return (
    <span style={{ position: 'relative', display: 'inline-flex' }}>
      <IconButton icon={Icon} variant="secondary" preset="ghost" size="md" />
      {badge && (
        <span style={{ position: 'absolute', top: -2, right: -2, pointerEvents: 'none' }}>
          <Badge color="negative" size="sm">{badge}</Badge>
        </span>
      )}
    </span>
  )
}

function AppTopBar() {
  return (
    <header
      style={{
        height: 56,
        flexShrink: 0,
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        padding: '0 16px',
        borderBottom: '1px solid var(--static-stroke-base)',
        background: 'var(--static-fill-foreground)',
      }}
    >
      <WLogo size={26} />
      <span aria-hidden style={{ width: 1, height: 22, background: 'var(--static-stroke-base)' }} />
      <WorkspaceSwitcher />

      <div style={{ width: 380, marginLeft: 8 }}>
        <Search size="sm" placeholder="Search Mob Design Courses" />
      </div>

      <div style={{ flex: 1 }} />

      <div style={{ display: 'flex', alignItems: 'center', gap: 2 }}>
        <TopIcon icon={IconChat3Line} badge="5" />
        <TopIcon icon={IconFlashlightFill} />
        <TopIcon icon={IconNotification3Line} />
      </div>

      <button
        type="button"
        className="ws-ghost ws-focus"
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 6,
          height: 36,
          padding: '0 12px',
          borderRadius: 8,
          border: '1px solid var(--static-stroke-base)',
          background: 'transparent',
          cursor: 'pointer',
          fontSize: 14,
          fontWeight: 600,
          color: 'var(--static-text-base)',
        }}
      >
        <IconWalletLine style={{ fontSize: 16, color: 'var(--static-text-subtle)' }} />
        $2.11
      </button>

      <button
        type="button"
        className="ws-ghost ws-focus"
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 4,
          height: 36,
          padding: '2px 4px 2px 2px',
          borderRadius: 999,
          border: 'none',
          background: 'transparent',
          cursor: 'pointer',
        }}
      >
        <Avatar size="sm" initials="AS" />
        <IconArrowDown style={{ fontSize: 14, color: 'var(--static-text-subtle)' }} />
      </button>
    </header>
  )
}

// ---------- Sidebar ----------

function NavRow({
  icon: Icon,
  appIcon,
  label,
  active,
  trailing,
}: {
  icon?: IconCmp
  appIcon?: ReactNode
  label: string
  active?: boolean
  trailing?: ReactNode
}) {
  return (
    <a
      href="#"
      onClick={(e) => e.preventDefault()}
      className={`ws-ghost ws-focus${active ? ' is-selected' : ''}`}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        padding: '7px 8px',
        borderRadius: 8,
        fontSize: 14,
        textDecoration: 'none',
        color: active ? 'var(--static-text-strong)' : 'var(--static-text-base)',
        fontWeight: active ? 600 : 400,
        background: active ? 'var(--static-fill-alpha-subtle)' : 'transparent',
      }}
    >
      {Icon && <Icon style={{ fontSize: 18, color: 'var(--static-text-subtle)', flexShrink: 0 }} />}
      {appIcon}
      <span style={{ flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
        {label}
      </span>
      {trailing}
    </a>
  )
}

function NavSectionLabel({ children }: { children: ReactNode }) {
  return (
    <div style={{ padding: '14px 8px 4px', fontSize: 11, fontWeight: 600, letterSpacing: '0.04em', textTransform: 'uppercase', color: 'var(--static-text-subtle)' }}>
      {children}
    </div>
  )
}

function AppIconSquare({ icon: Icon, color }: { icon: IconCmp; color: string }) {
  return (
    <span
      aria-hidden
      style={{
        width: 18,
        height: 18,
        borderRadius: 5,
        background: color,
        color: '#fff',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
      }}
    >
      <Icon style={{ fontSize: 11 }} />
    </span>
  )
}

const expandChevron = (
  <IconChevronRight style={{ fontSize: 16, color: 'var(--static-text-subtle)' }} />
)

function SidebarContent() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', padding: '8px 8px 0' }}>
      <NavRow icon={IconHome} label="Business home" />

      <NavSectionLabel>Dashboard</NavSectionLabel>
      <NavRow icon={IconBarChartLine} label="Analytics" active />
      <NavRow icon={IconSecurePaymentLine} label="Payments" />
      <NavRow icon={IconUser3Line} label="Users" />
      <NavRow icon={IconWalletLine} label="Balances" />
      <NavRow icon={IconChat3Line} label="Support chats" />

      <NavSectionLabel>Pinned</NavSectionLabel>
      <NavRow icon={IconBox3Line} label="Products" />
      <NavRow icon={IconArrowLeftRightLine} label="Checkout links" />
      <NavRow icon={IconFileCopyLine} label="Invoices" />

      <NavSectionLabel>All tools</NavSectionLabel>
      <NavRow icon={IconFlashlightFill} label="Marketing" trailing={expandChevron} />
      <NavRow icon={IconMore2Fill} label="More" trailing={expandChevron} />

      <NavSectionLabel>Apps</NavSectionLabel>
      <NavRow
        appIcon={<AppIconSquare icon={IconFlashlightFill} color="var(--non-semantic-fill-purple-strong)" />}
        label="Automations"
      />
      <NavRow icon={IconAdd} label="Add" />

      <div style={{ flex: 1, minHeight: 16 }} />

      <div style={{ borderTop: '1px solid var(--static-stroke-subtle)', padding: '8px 0', display: 'flex', flexDirection: 'column', gap: 2 }}>
        <NavRow icon={IconCodeLine} label="Developer" />
        <NavRow icon={IconSettings4Line} label="Settings" />
      </div>
    </div>
  )
}

// ---------- Charts ----------

function gridLines(count: number, w: number, h: number) {
  const lines = []
  for (let i = 1; i < count; i++) {
    const x = (w / count) * i
    lines.push(
      <line key={i} x1={x} y1={0} x2={x} y2={h} stroke="var(--static-stroke-subtle)" strokeWidth={1} vectorEffect="non-scaling-stroke" />,
    )
  }
  return lines
}

/** Big "Today" revenue chart — flat overnight, sharp climb, plateau. */
function TodayChart() {
  const W = 1000
  const H = 200
  // flat low → steep rise around 42% → plateau
  const pts = `0,188 380,188 410,184 470,46 1000,46`
  return (
    <div style={{ position: 'relative', width: '100%' }}>
      <svg width="100%" height={H} viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" style={{ display: 'block' }}>
        {gridLines(24, W, H)}
        <line x1={0} y1={H - 1} x2={W} y2={H - 1} stroke="var(--static-stroke-base)" strokeWidth={1} vectorEffect="non-scaling-stroke" />
        <polyline
          points={pts}
          fill="none"
          stroke={BLUE}
          strokeWidth={2}
          strokeLinejoin="round"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      {/* end-of-line marker (positioned in CSS so it stays circular) */}
      <span
        style={{
          position: 'absolute',
          left: '47%',
          top: `${(46 / H) * 100}%`,
          width: 11,
          height: 11,
          marginLeft: -5.5,
          marginTop: -5.5,
          borderRadius: '50%',
          background: 'var(--static-fill-foreground)',
          border: `2px solid ${BLUE}`,
          boxSizing: 'border-box',
        }}
      />
      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8, fontSize: 12, color: 'var(--static-text-subtle)' }}>
        <span>12:00 AM</span>
        <span>12:00 AM</span>
      </div>
    </div>
  )
}

/** Compact card chart with right-aligned y ticks + 2 x labels. */
function MiniChart({ points, yLabels, xLabels }: { points: string; yLabels: string[]; xLabels: [string, string] }) {
  const W = 300
  const H = 96
  return (
    <div>
      <div style={{ display: 'flex', gap: 8 }}>
        <svg width="100%" height={H} viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" style={{ display: 'block', flex: 1 }}>
          {yLabels.map((_, i) => {
            const y = (H / (yLabels.length - 1)) * i
            return <line key={i} x1={0} y1={y} x2={W} y2={y} stroke="var(--static-stroke-subtle)" strokeWidth={1} vectorEffect="non-scaling-stroke" />
          })}
          <polyline
            points={points}
            fill="none"
            stroke={BLUE}
            strokeWidth={2}
            strokeLinejoin="round"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', fontSize: 10, color: 'var(--static-text-subtle)', textAlign: 'right', minWidth: 22 }}>
          {yLabels.map((l, i) => (
            <span key={i}>{l}</span>
          ))}
        </div>
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 4, marginRight: 30, fontSize: 11, color: 'var(--static-text-subtle)' }}>
        <span>{xLabels[0]}</span>
        <span>{xLabels[1]}</span>
      </div>
    </div>
  )
}

// ---------- Main content blocks ----------

function Metric({ label, value, delta, muted }: { label: string; value: string; delta?: string; muted?: boolean }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <span style={{ fontSize: 13, color: 'var(--static-text-subtle)' }}>{label}</span>
        {delta && <Badge color="positive" emphasis="low" size="sm">{delta}</Badge>}
      </div>
      <span
        style={{
          fontSize: 32,
          fontWeight: 600,
          letterSpacing: '-0.02em',
          color: muted ? 'var(--static-text-subtle)' : 'var(--static-text-base)',
        }}
      >
        {value}
      </span>
    </div>
  )
}

function TodayPanel() {
  return (
    <section>
      <div style={{ display: 'flex', alignItems: 'center', marginBottom: 16 }}>
        <h1 style={{ margin: 0, fontSize: 24, fontWeight: 600, letterSpacing: '-0.02em', color: 'var(--static-text-base)' }}>
          Today
        </h1>
        <div style={{ flex: 1 }} />
        <Button variant="secondary" preset="border" size="sm">
          <Button.Icon Icon={IconLayoutBoard} />
          Add apps
        </Button>
        <span style={{ marginLeft: 4 }}>
          <IconButton icon={IconNotification3Line} variant="secondary" preset="ghost" size="sm" />
        </span>
      </div>

      <div style={{ borderTop: '1px solid var(--static-stroke-base)', paddingTop: 20, display: 'flex', gap: 40 }}>
        {/* Metrics + chart */}
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', gap: 56 }}>
            <Metric label="Gross revenue" value="$1.40" delta="+100%" />
            <Metric label="Yesterday" value="$0.00" muted />
          </div>
          <div style={{ fontSize: 12, color: 'var(--static-text-subtle)', margin: '6px 0 20px' }}>10:37 AM</div>
          <TodayChart />
        </div>

        {/* Balance panel */}
        <div style={{ width: 280, flexShrink: 0 }}>
          <BalanceBlock title="Total balance" value="$2.11" sub="$0.00 available" />
          <div style={{ borderTop: '1px solid var(--static-stroke-subtle)', margin: '20px 0' }} />
          <BalanceBlock title="Payouts" value="—" />
        </div>
      </div>
    </section>
  )
}

function BalanceBlock({ title, value, sub }: { title: string; value: string; sub?: string }) {
  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', marginBottom: 8 }}>
        <span style={{ fontSize: 13, color: 'var(--static-text-subtle)' }}>{title}</span>
        <div style={{ flex: 1 }} />
        <a href="#" onClick={(e) => e.preventDefault()} style={{ fontSize: 13, fontWeight: 500, color: BLUE, textDecoration: 'none' }}>
          View
        </a>
      </div>
      <div style={{ fontSize: 26, fontWeight: 600, letterSpacing: '-0.02em', color: 'var(--static-text-base)' }}>
        {value}
      </div>
      {sub && <div style={{ fontSize: 13, color: 'var(--static-text-subtle)', marginTop: 2 }}>{sub}</div>}
    </div>
  )
}

function PromoBanner() {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        padding: '12px 14px',
        margin: '24px 0',
        border: '1px solid var(--static-stroke-base)',
        borderRadius: 10,
        background: 'var(--static-fill-foreground)',
      }}
    >
      <span
        aria-hidden
        style={{
          width: 28,
          height: 28,
          borderRadius: 8,
          flexShrink: 0,
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'var(--non-semantic-fill-blue-subtle)',
          color: BLUE,
        }}
      >
        <IconFlashlightFill style={{ fontSize: 16 }} />
      </span>
      <p style={{ margin: 0, flex: 1, fontSize: 14, color: 'var(--static-text-base)' }}>
        <a href="#" onClick={(e) => e.preventDefault()} style={{ color: BLUE, fontWeight: 600, textDecoration: 'none' }}>
          Join Whop University
        </a>{' '}
        and start your path to your first $10K.
      </p>
      <IconButton icon={IconClose} variant="secondary" preset="ghost" size="sm" />
    </div>
  )
}

function FilterChip({ icon: Icon, label }: { icon?: IconCmp; label: string }) {
  return (
    <button
      type="button"
      className="ws-ghost ws-focus"
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 6,
        height: 32,
        padding: '0 10px',
        borderRadius: 8,
        border: '1px solid var(--static-stroke-base)',
        background: 'var(--static-fill-foreground)',
        cursor: 'pointer',
        fontSize: 13,
        fontWeight: 500,
        color: 'var(--static-text-base)',
        whiteSpace: 'nowrap',
      }}
    >
      {Icon && <Icon style={{ fontSize: 15, color: 'var(--static-text-subtle)' }} />}
      {label}
      <IconArrowDown style={{ fontSize: 14, color: 'var(--static-text-subtle)' }} />
    </button>
  )
}

function StatCard({
  title,
  value,
  delta,
  chart,
}: {
  title: string
  value: string
  delta: string
  chart: ReactNode
}) {
  return (
    <div
      className="ws-card"
      style={{
        flex: 1,
        minWidth: 0,
        border: '1px solid var(--static-stroke-base)',
        borderRadius: 12,
        background: 'var(--static-fill-foreground)',
        padding: 16,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', marginBottom: 10 }}>
        <span style={{ fontSize: 14, fontWeight: 500, color: 'var(--static-text-base)' }}>{title}</span>
        <div style={{ flex: 1 }} />
        <WLogo size={18} />
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
        <span style={{ fontSize: 24, fontWeight: 600, letterSpacing: '-0.02em', color: 'var(--static-text-base)' }}>
          {value}
        </span>
        <Badge color="positive" emphasis="low" size="sm">{delta}</Badge>
      </div>
      {chart}
    </div>
  )
}

function StatsSection() {
  return (
    <section>
      <h2 style={{ margin: '0 0 14px', fontSize: 19, fontWeight: 600, letterSpacing: '-0.01em', color: 'var(--static-text-base)' }}>
        Stats
      </h2>

      <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', marginBottom: 16 }}>
        <FilterChip label="Last 7 days" />
        <FilterChip icon={IconCalendar} label="Feb 28 - Mar 6, 2026" />
        <span style={{ fontSize: 13, color: 'var(--static-text-subtle)' }}>compared to</span>
        <FilterChip label="Previous period" />
        <FilterChip label="Daily" />
        <span style={{ fontSize: 13, color: 'var(--static-text-subtle)' }}>on</span>
        <FilterChip label="All products" />
        <div style={{ flex: 1 }} />
        <Button variant="secondary" preset="border" size="sm">
          <Button.Icon Icon={IconAdd} />
          Add
        </Button>
        <Button variant="secondary" preset="border" size="sm">
          <Button.Icon Icon={IconEditLine} />
          Edit
        </Button>
      </div>

      <div style={{ display: 'flex', gap: 16 }}>
        <StatCard
          title="Gross revenue"
          value="$1.40"
          delta="+$1.40"
          chart={
            <MiniChart
              points="0,86 175,86 230,78 300,8"
              yLabels={['1.4', '1', '0.7', '0.4', '0']}
              xLabels={['Feb 28', 'Today']}
            />
          }
        />
        <StatCard
          title="Net revenue"
          value="$0.58"
          delta="+$0.58"
          chart={
            <MiniChart
              points="0,86 175,86 235,80 300,10"
              yLabels={['0.6', '0.4', '0.3', '0.1', '0']}
              xLabels={['Feb 28', 'Today']}
            />
          }
        />
        <StatCard
          title="New users"
          value="2"
          delta="+2"
          chart={
            <MiniChart
              points="0,86 150,8 300,86"
              yLabels={['2', '1.5', '1', '0.5', '0']}
              xLabels={['Feb 28', 'Today']}
            />
          }
        />
      </div>
    </section>
  )
}

// ---------- Screen ----------

function Dashboard() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: 'var(--static-fill-foreground)' }}>
      <AppTopBar />

      <div style={{ flex: 1, minHeight: 0, display: 'flex' }}>
        <div style={{ borderRight: '1px solid var(--static-stroke-base)', flexShrink: 0 }}>
          <Sidebar.Root defaultCollapsed={false}>
            <Sidebar.Section expandedContent={<SidebarContent />} collapsedContent={<div />} />
          </Sidebar.Root>
        </div>

        <main style={{ flex: 1, minWidth: 0, overflow: 'auto', background: 'var(--static-fill-background)' }}>
          <div style={{ maxWidth: 1080, margin: '0 auto', padding: '28px 32px 48px' }}>
            <TodayPanel />
            <PromoBanner />
            <StatsSection />
          </div>
        </main>
      </div>
    </div>
  )
}

export default Dashboard
