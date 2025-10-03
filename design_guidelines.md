# Design Guidelines: ProspettoMetro Consigli di Classe Romagnosi

## Design Approach
**Selected Approach**: Design System - Material Design-inspired with institutional professionalism
**Justification**: This is a utility-focused educational administrative tool requiring clarity, trust, and efficient data entry. The design prioritizes usability and readability over visual flair, appropriate for an academic institution context.

## Core Design Elements

### A. Color Palette

**Light Mode**:
- Primary: 220 70% 45% (Deep institutional blue - trust and professionalism)
- Surface: 0 0% 100% (Clean white)
- Background: 220 15% 97% (Soft blue-grey)
- Text Primary: 220 20% 20% (Dark blue-grey)
- Text Secondary: 220 15% 45%
- Border: 220 15% 85%
- Success (calculation result): 145 65% 42%

**Dark Mode**:
- Primary: 220 75% 55%
- Surface: 220 20% 15%
- Background: 220 18% 10%
- Text Primary: 220 15% 92%
- Text Secondary: 220 12% 65%
- Border: 220 15% 25%

### B. Typography
- **Primary Font**: 'Inter' via Google Fonts - exceptional readability for forms and data
- **Headings**: Font weights 600-700, sizes from text-2xl to text-4xl
- **Body Text**: Font weight 400-500, text-base to text-lg for optimal form legibility
- **Labels**: Font weight 500, text-sm with subtle tracking
- **Calculations/Results**: Font weight 600-700, larger sizes (text-xl to text-3xl) for emphasis

### C. Layout System
**Spacing Primitives**: Use Tailwind units of 2, 4, 6, 8, 12, and 16
- Form spacing: gap-6 between form sections, gap-4 within groups
- Container padding: p-6 mobile, p-8 desktop
- Section margins: mb-8 to mb-12 for visual separation

**Container Strategy**:
- Max-width: max-w-2xl for forms (optimal reading and input width)
- Centered: mx-auto for focused single-column layout
- Print view: max-w-4xl for professional report formatting

### D. Component Library

**Form Components**:
- Input Fields: Rounded borders (rounded-md), clear labels above inputs, helper text below for validation
- Number Inputs: Large touch targets (min-h-12), clear increment/decrement controls
- Submit Button: Primary color, rounded-lg, px-8 py-3, prominent placement
- Validation Messages: Inline error states with red accent color, clear messaging in Italian

**Calculation Display**:
- Result Card: Elevated surface with subtle shadow (shadow-lg), rounded-xl corners
- Breakdown Section: Grid layout showing calculation formula with visual separators
- Total Hours: Hero number display (text-5xl font-bold) with descriptive label

**Report/Print View**:
- Header: Institution branding area, document title
- Data Table: Clean rows with alternating subtle backgrounds, clear column headers
- Summary Section: Boxed calculation breakdown with formula explanation
- Footer: Print date, page numbers if needed

**Navigation**:
- Single-page application flow: Form → Results → Print
- Clear "Calculate" and "Print Report" CTAs
- "Reset" or "New Calculation" option to start fresh

### E. Page Structure

**Main Calculator View**:
1. **Header Section**: Application title "ProspettoMetro Consigli di Classe Romagnosi" with institutional styling
2. **Form Card**: Contained white/dark surface with all input fields:
   - Teacher name (text input)
   - Total classes (number input)
   - First-year classes (number input)
   - Fifth-year classes (number input)
   - Calculate button (primary, full-width on mobile)
3. **Results Display** (appears after calculation):
   - Calculation breakdown showing: (classes × 5) + (first-year × 3) + (fifth-year × 1)
   - Large total hours display
   - Print Report button

**Print Report Layout**:
- Clean, professional document design
- School letterhead area
- Teacher information table
- Detailed calculation breakdown
- Signature lines if needed
- Print-optimized: remove backgrounds, use black text, minimal borders

## Accessibility & Usability
- High contrast ratios (WCAG AAA where possible)
- Clear focus states on all interactive elements (ring-2 ring-primary)
- Logical tab order through form
- Input validation with helpful Italian error messages
- Print media queries for optimized report printing
- Responsive breakpoints: mobile-first, tablet (md:), desktop (lg:)

## Distinctive Design Choices
- **Institutional Credibility**: Professional blue palette avoids playful colors, establishes trust
- **Form Clarity**: Generous spacing, clear labels, and validation create error-free data entry
- **Calculation Transparency**: Visual formula breakdown helps users understand the workload calculation
- **Print-First Report**: Designed specifically for physical documentation needs in educational administration
- **Italian Language**: All UI text, labels, and validation messages in Italian for native user experience

This design creates a professional, trustworthy tool that teachers and administrators will confidently use for accurate workload calculations and official documentation.