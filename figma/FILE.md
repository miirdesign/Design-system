# Figma source file

- Name: Design system - Prueba código
- URL: https://www.figma.com/design/cmAforCayDD9PWLJGyaxUr/Design-system---Prueba-c%C3%B3digo
- fileKey: `cmAforCayDD9PWLJGyaxUr`

## Pages (node ids)

Foundations: Color 13:2 · Neutral ramp 13:3 · Typography 13:4 · Spacing 13:5 · Radius 13:6 · Elevation 21:2 · Motion 21:3 · Layout 21:4 · Sizes 21:5 · Icons 1:2 · Changelog 31:386 · Content guidelines 31:387

Components: Button 1:3 · Icon Button 11:2 · Text Link 11:3 · Input 11:4 · Textarea 11:5 · Select 11:6 · Checkbox 11:7 · Radio 11:8 · Toggle 11:9 · Badge 11:10 · Avatar 11:11 · Tooltip 11:12 · Modal 11:13 · Bottom Sheet 11:14 · Alert 11:15 · Toast 11:16 · Tabs 11:17 · Breadcrumb 11:18 · Card 11:19 · Table 11:20 · Pagination 11:21 · Loader 11:22 · Form field 23:2 · Dropdown menu 23:53 · Divider 23:130 · Skeleton 23:153 · Empty state 23:180 · Accordion 24:2 · Stepper 24:60 · Chip 24:106 · Segmented control 24:159 · Slider 24:191 · Progress bar 26:2 · Navbar 26:37 · Sidebar 26:92 · Calendar 26:174

Every component has a `Mode` property (Light / Dark).

## Extracting tokens

`get_variable_defs` needs a layer selected in the Figma desktop app, so it fails in headless sessions. Use `use_figma` with read-only scripts (`figma.variables.getLocalVariableCollectionsAsync()`, `getLocalTextStylesAsync()`, `getLocalEffectStylesAsync()`), save the result to `figma/tokens.raw.json`, then run `pnpm tokens`.
