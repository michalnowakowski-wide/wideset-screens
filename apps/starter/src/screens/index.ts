import type { ComponentType } from 'react'
import Calendar from './Calendar'
import CalendarCodex from './CalendarCodex'
import ClientsTable from './ClientsTable'
import Dashboard from './Dashboard'
import Gantt from './Gantt'
import Kanban from './Kanban'

export type Screen = {
  id: string
  label: string
  component: ComponentType
  /** Which Claude model this screen was built with — shown as a tag in the switcher. */
  model: string
}

// Register screens here. The first one is the default.
export const screens: Screen[] = [
  { id: 'clients-table', label: 'Clients table', component: ClientsTable, model: 'Sonnet 4.6' },
  { id: 'kanban',        label: 'Kanban',        component: Kanban,       model: 'Opus 4.7' },
  { id: 'gantt',         label: 'Gantt',         component: Gantt,        model: 'Opus 4.7' },
  { id: 'calendar',      label: 'Calendar',      component: Calendar,     model: 'Opus 4.7' },
  { id: 'calendar-codex', label: 'Calendar (Codex)', component: CalendarCodex, model: 'Codex GPT-5.5' },
  { id: 'dashboard',     label: 'Dashboard',     component: Dashboard,    model: 'Opus 4.7' },
]
