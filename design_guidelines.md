# Design Guidelines: Marketing Intelligence Dashboard

## Design Approach

**Selected System**: Hybrid approach drawing from Linear's clean dashboard aesthetics + Stripe's data clarity + Notion's accessibility principles

**Core Philosophy**: Prioritize scanability and comprehension over visual complexity. Every metric must have a plain-English translation immediately adjacent to it.

## Typography System

**Font Stack**:
- Primary: Inter (Google Fonts) - Clean, highly readable at all sizes
- Monospace: JetBrains Mono - For numerical data and metrics

**Hierarchy**:
- Dashboard Title: text-2xl font-semibold
- Section Headers: text-lg font-medium
- Metric Labels: text-sm font-medium uppercase tracking-wide
- Metric Values: text-3xl font-bold (for primary metrics), text-xl font-semibold (for secondary)
- Plain English Insights: text-base leading-relaxed (generous line height for readability)
- Supporting Text: text-sm
- Channel Names in Sidebar: text-sm font-medium

## Layout System

**Spacing Primitives**: Use Tailwind units of 3, 4, 6, and 8 exclusively
- Component padding: p-4 or p-6
- Section gaps: gap-6 or gap-8
- Card spacing: space-y-6
- Tight groupings: gap-3

**Grid Structure**:
```
Main Layout: Two-column grid
- Right Sidebar: w-64 (fixed width, sticky positioning)
- Main Content Area: flex-1 (remaining space)

Main Content Grid:
- 2-column layout for metric cards (grid-cols-2 gap-6)
- Single column for insight panels (max-w-4xl)
- 3-column for customer segment breakdowns (grid-cols-3 gap-4)
```

## Component Library

**Sidebar Navigation** (Right Side):
- Sticky positioned (top-0)
- List of marketing channels with icons
- Active state indicator (border-l-4)
- Channel status badges (connected/disconnected)
- Quick metrics preview per channel

**Metric Cards**:
- White background with subtle border
- Rounded corners (rounded-lg)
- Padding: p-6
- Structure: Metric label → Large number → Trend indicator → Plain English takeaway (italic, muted)
- Include small sparkline charts where relevant

**Insight Panels**:
- Larger cards (p-8) with distinct treatment
- Title + Icon combination
- Bulleted action items with checkmark icons
- "Why This Matters" subsection in each panel

**Alert Banners**:
- Prominent placement at top of dashboard
- Icon + Message + Action button
- Dismissible functionality
- Types: Opportunity alerts, Warning trends, Celebration moments

**Data Tables**:
- Clean, minimal borders
- Alternating row backgrounds for scanability
- Sortable headers
- "So What?" column for every data row explaining significance

**Channel Comparison Cards**:
- Side-by-side metric comparison
- Visual indicator bars for quick scanning
- Recommendation badges ("Invest More", "Reduce Spend", "Maintain")

**Customer Segment Visualizer**:
- Horizontal bar charts showing segment sizes
- Value indicators (High/Medium/Low)
- Expandable details on click
- Suggested actions per segment

## Navigation & Controls

**Top Bar**:
- Dashboard title (left)
- Date range selector (center-right)
- User profile + settings (far right)
- Height: h-16 with border-b

**Quick Actions Bar** (below top bar):
- Filter controls (All Channels, Date ranges)
- View toggles (Overview / Deep Dive / Comparison)
- Export/Share buttons

## Interaction Patterns

**Minimal Animations**:
- Smooth transitions on card hover (subtle lift effect)
- Number counter animations when metrics update
- Gentle fade-in for insight panels

**Data Refreshes**:
- Loading skeleton states that match card structure
- Subtle pulse animation on refresh
- Clear timestamp for "Last Updated"

## Dashboard Sections (Top to Bottom)

1. **Alert Banner Area** - Urgent insights requiring immediate attention
2. **Key Metrics Overview** - 4-6 primary metrics in 2-column grid
3. **Net New Customer Growth** - Large visualization with trend analysis + plain English summary
4. **White Space Opportunities** - Cards highlighting underutilized channels with specific recommendations
5. **Customer Segment Intelligence** - Breakdown of high-value vs low-value customers with targeting suggestions
6. **ROI Calculator** - Time/money savings visualization with projections
7. **Channel Performance Comparison** - Side-by-side view of all connected platforms

## Accessibility & Usability

- High contrast text (ensure WCAG AA compliance)
- Clear focus states on all interactive elements
- Keyboard navigation support throughout
- Generous click targets (min 44x44px)
- Descriptive labels for all metrics
- Avoid marketing jargon - use tooltips for technical terms when unavoidable

## Icons

**Library**: Heroicons (via CDN)
- Use outline style for navigation and secondary actions
- Use solid style for status indicators and primary actions
- Size: h-5 w-5 for most icons, h-6 w-6 for emphasis

## Key Design Differentiators

- **Plain English First**: Every metric must be immediately followed by a human-readable interpretation
- **Action-Oriented Layout**: Cards should suggest next steps, not just display data
- **Scanability Over Density**: Generous whitespace between sections, resist urge to cram information
- **Status Clarity**: Visual indicators (badges, icons, colored bars) for quick status assessment without reading numbers