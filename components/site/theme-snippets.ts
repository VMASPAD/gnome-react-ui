export const DOC_STYLE_SNIPPETS = [
  {
    id: "button",
    title: "Button",
    description: "Primary/secondary action styles with tokenized states",
    code: [
      'const styleButton = "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors duration-150 hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50"',
      'const styleButtonGhost = "inline-flex items-center justify-center rounded-md px-4 py-2 text-sm font-medium text-foreground transition-colors duration-150 hover:bg-accent hover:text-accent-foreground focus-visible:outline-2 focus-visible:outline-ring"'
    ].join("\n")
  },
  {
    id: "badge",
    title: "Badge",
    description: "Compact status chips using semantic surface tokens",
    code: [
      'const styleBadge = "inline-flex items-center rounded-full border border-border bg-muted px-2.5 py-0.5 text-xs font-medium text-foreground"',
      'const styleBadgeAccent = "inline-flex items-center rounded-full border border-primary/20 bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary"'
    ].join("\n")
  },
  {
    id: "input",
    title: "Input",
    description: "Form input base with focus ring and muted placeholder",
    code: [
      'const styleInput = "w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground transition-colors focus-visible:outline-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50"'
    ].join("\n")
  },
  {
    id: "card",
    title: "Card",
    description: "Container surfaces for content previews",
    code: [
      'const styleCard = "rounded-2xl border border-border bg-card text-card-foreground shadow-sm"',
      'const styleCardHeader = "border-b border-border/70 px-5 py-4"',
      'const styleCardContent = "px-5 py-4"'
    ].join("\n")
  },
  {
    id: "slider",
    title: "Slider",
    description: "Track/range/thumb styles with smooth motion",
    code: [
      'const styleSliderRoot = "relative flex w-full touch-none select-none items-center"',
      'const styleSliderTrack = "relative h-1.5 w-full rounded-full bg-muted"',
      'const styleSliderRange = "absolute h-full rounded-full bg-primary transition-[width] duration-150 ease-out"',
      'const styleSliderThumb = "block h-4 w-4 rounded-full border border-primary/30 bg-background shadow-sm transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-ring"'
    ].join("\n")
  },
  {
    id: "progress",
    title: "Progress",
    description: "Progress bar primitives with tokenized indicator",
    code: [
      'const styleProgressRoot = "h-2 w-full overflow-hidden rounded-full bg-muted"',
      'const styleProgressIndicator = "h-full bg-primary transition-[transform,width] duration-300 ease-out"'
    ].join("\n")
  },
  {
    id: "checkbox",
    title: "Checkbox",
    description: "Checkbox control + checked state tokens",
    code: [
      'const styleCheckbox = "peer h-4 w-4 shrink-0 rounded-[4px] border border-input bg-background text-primary transition-colors duration-150 data-checked:bg-primary data-checked:text-primary-foreground focus-visible:outline-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50"',
      'const styleCheckboxLabel = "text-sm text-foreground peer-disabled:opacity-70"'
    ].join("\n")
  },
  {
    id: "switch",
    title: "Switch",
    description: "Track + thumb motion with checked color transitions",
    code: [
      'const styleSwitch = "relative inline-flex h-6 w-11 items-center rounded-full border border-transparent bg-muted transition-colors duration-200 data-checked:bg-primary focus-visible:outline-2 focus-visible:outline-ring"',
      'const styleSwitchThumb = "pointer-events-none block h-5 w-5 rounded-full bg-background shadow-sm transition-transform duration-200 data-checked:translate-x-5"'
    ].join("\n")
  },
  {
    id: "select",
    title: "Select",
    description: "Trigger, popup and item state classes",
    code: [
      'const styleSelectTrigger = "inline-flex w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground transition-colors focus-visible:outline-2 focus-visible:outline-ring"',
      'const styleSelectPopup = "rounded-xl border border-border bg-popover text-popover-foreground shadow-md transition-[opacity,transform] duration-150 ease-out data-starting-style:opacity-0 data-starting-style:translate-y-1 data-ending-style:opacity-0 data-ending-style:translate-y-1"',
      'const styleSelectItem = "relative flex cursor-default select-none items-center rounded-md px-2 py-1.5 text-sm outline-none transition-colors data-highlighted:bg-accent data-highlighted:text-accent-foreground"'
    ].join("\n")
  },
  {
    id: "radio-group",
    title: "Radio Group",
    description: "Radio item + indicator semantic styles",
    code: [
      'const styleRadioItem = "h-4 w-4 rounded-full border border-input bg-background text-primary transition-colors data-checked:border-primary focus-visible:outline-2 focus-visible:outline-ring"',
      'const styleRadioIndicator = "flex items-center justify-center text-primary"',
      'const styleRadioLabel = "text-sm text-foreground"'
    ].join("\n")
  },
  {
    id: "tabs",
    title: "Tabs",
    description: "Pill tabs with selected state tokens",
    code: [
      'const styleTabsList = "inline-flex h-10 items-center rounded-lg border border-border bg-muted/40 p-1"',
      'const styleTabsTrigger = "inline-flex items-center justify-center rounded-md px-3 py-1.5 text-sm text-muted-foreground transition-colors duration-150 data-selected:bg-background data-selected:text-foreground data-selected:shadow-sm focus-visible:outline-2 focus-visible:outline-ring"',
      'const styleTabsPanel = "rounded-xl border border-border bg-card p-4 text-foreground"'
    ].join("\n")
  },
  {
    id: "toggle-group",
    title: "Toggle Group",
    description: "Single/multiple toggle buttons with selected tokens",
    code: [
      'const styleToggle = "inline-flex h-9 items-center justify-center rounded-md border border-border bg-background px-3 text-sm text-foreground transition-colors hover:bg-accent hover:text-accent-foreground data-selected:bg-primary data-selected:text-primary-foreground focus-visible:outline-2 focus-visible:outline-ring"'
    ].join("\n")
  },
  {
    id: "alert-dialog",
    title: "Alert Dialog",
    description: "Dialog surface + title/description token pair",
    code: [
      'const styleAlertDialogContent = "rounded-xl border border-border bg-card p-4 text-foreground shadow-sm"',
      'const styleAlertDialogTitle = "text-base font-semibold text-foreground"',
      'const styleAlertDialogDescription = "text-sm text-muted-foreground"'
    ].join("\n")
  },
  {
    id: "breadcrumb",
    title: "Breadcrumb",
    description: "Navigation trail typography and hover states",
    code: [
      'const styleBreadcrumbList = "flex flex-wrap items-center gap-1.5 text-sm text-muted-foreground"',
      'const styleBreadcrumbLink = "transition-colors hover:text-foreground"',
      'const styleBreadcrumbCurrent = "font-medium text-foreground"'
    ].join("\n")
  },
  {
    id: "pagination",
    title: "Pagination",
    description: "Pagination controls with active/hover token states",
    code: [
      'const stylePaginationItem = "inline-flex h-9 min-w-9 items-center justify-center rounded-md border border-border bg-background px-3 text-sm text-foreground transition-colors hover:bg-accent hover:text-accent-foreground"',
      'const stylePaginationActive = "border-primary/30 bg-primary/10 text-primary"'
    ].join("\n")
  },
  {
    id: "accordion",
    title: "Accordion",
    description: "Core accordion classes with panel height animation",
    code: [
      'const styleAccordion = "rounded-xl border border-border bg-card text-foreground shadow-sm"',
      'const styleAccordionTrigger = "group flex w-full items-center gap-3 px-4 py-3 text-left transition-colors duration-150 hover:bg-accent/60 focus-visible:outline-2 focus-visible:outline-ring data-panel-open:bg-primary/8"',
      'const styleAccordionPanel = "h-(--accordion-panel-height) overflow-hidden transition-[height] duration-200 ease-out data-starting-style:h-0 data-ending-style:h-0"'
    ].join("\n")
  },
  {
    id: "token-colors",
    title: "Tokenized colors",
    description: "Shared semantic tokens used in all component styles",
    code: [
      'const styleTokensSurface = "bg-background bg-card bg-popover border-border"',
      'const styleTokensText = "text-foreground text-muted-foreground text-primary text-destructive"',
      'const styleTokensState = "bg-accent text-accent-foreground bg-primary text-primary-foreground"',
      'const styleFocusRing = "focus-visible:outline-2 focus-visible:outline-ring focus-visible:rounded"'
    ].join("\n")
  }
] as const
