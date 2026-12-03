# Figma source file

- Name: Design system - Prueba código
- URL: https://www.figma.com/design/cmAforCayDD9PWLJGyaxUr/Design-system---Prueba-c%C3%B3digo
- fileKey: `cmAforCayDD9PWLJGyaxUr`

## Pages (node ids)

Foundations: Color 13:2 · Neutral ramp 13:3 · Typography 13:4 · Spacing 13:5 · Radius 13:6 · Elevation 21:2 · Motion 21:3 · Layout 21:4 · Sizes 21:5 · Icons 1:2 · Changelog 31:386 · Content guidelines 31:387

Components (alphabetical): Accordion 24:2 · Alert 11:15 · Avatar 11:11 · Badge 11:10 · Banner 74:2 · Bottom navigation 161:124 · Bottom Sheet 11:14 · Breadcrumb 11:18 · Button 1:3 · Calendar 26:174 · Card 11:19 · Checkbox 11:7 · Chip 24:106 · Divider 23:130 · Drawer 76:2 · Dropdown menu 23:53 · Empty state 23:180 · File uploader 77:2 · Form field 23:2 · Icon Button 11:2 · Input 11:4 · List item 162:2 · Loader 11:22 · Modal 11:13 · Navbar 26:37 · Pagination 11:21 · Popover 75:2 · Progress bar 26:2 · Radio 11:8 · Search 73:2 · Segmented control 24:159 · Select 11:6 · Sidebar 26:92 · Skeleton 23:153 · Slider 24:191 · Stepper 24:60 · Table 11:20 · Tabs 11:17 · Text Link 11:3 · Textarea 11:5 · Toast 11:16 · Toggle 11:9 · Tooltip 11:12 · Top app bar 161:2

Every component has a `Mode` property (Light / Dark).

Variables: `Primitives` holds raw values (hidden from pickers); `Color` is the semantic layer (Light / Dark) and only contains aliases to Primitives. Layout grid styles: Grid/Mobile (360), Grid/Tablet (768), Grid/Desktop (1280), bound to the Layout variables.

Touch area: every clickable component is at least 48 px tall. Small controls (Button, Icon Button, Text Link, Checkbox, Radio, Toggle, Chip, Segmented control, Breadcrumb, Calendar Day, Pagination Item) keep their look in a `Container` frame centred inside a transparent 48 px variant, so `get_design_context` reports the outer 48 px box: build the visual from `Container` and give the touch area with the hit-area rule in code. When you move layers inside a component, re-set `componentPropertyReferences`: Figma drops them on reparent.

Widths (mobile first): block components (Input, Select, Textarea, Search, Form field, Alert, Accordion, Progress bar, Toast, File uploader, Slider, Segmented control, Card, Empty state, Modal, Skeleton Card) are 328 px by default with a 328 px minimum and Fill content; full-bleed bars (Top app bar, Bottom navigation, Banner, Tabs, List item, Bottom Sheet) are 360 px and stretch to the screen.

## Extracting tokens

`get_variable_defs` needs a layer selected in the Figma desktop app, so it fails in headless sessions. Use `use_figma` with read-only scripts (`figma.variables.getLocalVariableCollectionsAsync()`, `getLocalTextStylesAsync()`, `getLocalEffectStylesAsync()`), save the result to `figma/tokens.raw.json`, then run `pnpm tokens`.
