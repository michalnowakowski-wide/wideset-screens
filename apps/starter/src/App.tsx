import { useState } from 'react'
import {
  Button,
  Badge,
  TextInput,
  Switch,
  Tabs,
  TabsList,
  TabsItem,
  TabsLabel,
  TabsContent,
  InlineAlert,
  Tooltip,
} from '@widelab-development/design-system'

function App() {
  const [inputValue, setInputValue] = useState('')
  const [switchOn, setSwitchOn] = useState(false)
  const [showAlert, setShowAlert] = useState(false)

  return (
    <div className="min-h-screen bg-background-color-primary p-8">
      <div className="max-w-2xl mx-auto flex flex-col gap-8">

        <div>
          <h1 className="text-2xl font-semibold text-text-color-primary mb-1">
            Widelab DS — Starter
          </h1>
          <p className="text-text-color-secondary text-sm">
            Component sandbox for testing the design system
          </p>
        </div>

        {/* Buttons */}
        <section className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-text-color-secondary uppercase tracking-wide">Buttons</h2>
          <div className="flex flex-wrap gap-2">
            <Button variant="primary">Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="primary" preset="ghost">Ghost</Button>
            <Button variant="danger">Danger</Button>
            <Button variant="primary" disabled>Disabled</Button>
          </div>
        </section>

        {/* Badges */}
        <section className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-text-color-secondary uppercase tracking-wide">Badges</h2>
          <div className="flex flex-wrap gap-2">
            <Badge color="neutral">Neutral</Badge>
            <Badge color="info">Info</Badge>
            <Badge color="positive">Positive</Badge>
            <Badge color="notice">Notice</Badge>
            <Badge color="negative">Negative</Badge>
          </div>
        </section>

        {/* Text Input */}
        <section className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-text-color-secondary uppercase tracking-wide">Text Input</h2>
          <div className="flex gap-2 items-end">
            <TextInput
              placeholder="Enter your name"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
            />
            <Button variant="primary" onClick={() => setShowAlert(!!inputValue)}>
              Submit
            </Button>
          </div>
          {showAlert && (
            <InlineAlert variant="success">
              <InlineAlert.Message>Hello, {inputValue}!</InlineAlert.Message>
            </InlineAlert>
          )}
        </section>

        {/* Switch + Tooltip */}
        <section className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-text-color-secondary uppercase tracking-wide">Switch</h2>
          <div className="flex items-center gap-3">
            <Tooltip>
              <Tooltip.Trigger asChild>
                <Switch checked={switchOn} onCheckedChange={setSwitchOn} />
              </Tooltip.Trigger>
              <Tooltip.Content>
                <Tooltip.Label>Toggle feature</Tooltip.Label>
              </Tooltip.Content>
            </Tooltip>
            <span className="text-text-color-primary text-sm">
              {switchOn ? 'On' : 'Off'}
            </span>
          </div>
        </section>

        {/* Tabs */}
        <section className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-text-color-secondary uppercase tracking-wide">Tabs</h2>
          <Tabs defaultValue="overview">
            <TabsList>
              <TabsItem value="overview">
                <TabsLabel>Overview</TabsLabel>
              </TabsItem>
              <TabsItem value="details">
                <TabsLabel>Details</TabsLabel>
              </TabsItem>
              <TabsItem value="settings">
                <TabsLabel>Settings</TabsLabel>
              </TabsItem>
            </TabsList>
            <TabsContent value="overview">
              <p className="text-text-color-primary text-sm pt-3">Overview content goes here.</p>
            </TabsContent>
            <TabsContent value="details">
              <p className="text-text-color-primary text-sm pt-3">Details content goes here.</p>
            </TabsContent>
            <TabsContent value="settings">
              <p className="text-text-color-primary text-sm pt-3">Settings content goes here.</p>
            </TabsContent>
          </Tabs>
        </section>

      </div>
    </div>
  )
}

export default App
