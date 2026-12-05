# Task: Design Vexa Admin Dashboard

## 1. Objective

Design a complete and production-ready Admin Dashboard for **Vexa**, an e-commerce and phone store management platform.

The Dashboard should provide a clear overview of business performance, sales activities, order management, inventory status, and recent system activities.

**This is a design extension task, NOT a redesign task.**

Use the currently selected designs in Figma as the primary design references. Study and follow their existing visual language, design patterns, components, and conventions to create a consistent Dashboard experience.

## 2. Critical Constraints – Must Follow

### Preserve Existing Designs

- DO NOT modify, edit, delete, rename, move, or rearrange any existing selected designs.
- DO NOT change existing pages, frames, components, styles, variables, or design assets.
- DO NOT apply new styling to existing designs.
- Treat all selected designs as read-only references.
- Do not duplicate or recreate existing designs unnecessarily.

### Organize Dashboard Separately

- Create a new, independent section named **Vexa – Dashboard**.
- Place this section alongside the existing selected design sections, at the same organizational level.
- Keep all newly created Dashboard frames, components, and related designs inside this section.
- Do not place Dashboard designs inside existing sections.
- Do not mix new Dashboard components with existing reference components unless creating a separate instance is necessary.
- Maintain a clean and understandable Figma structure.

### Design Consistency

Before designing, inspect the selected designs and identify:

- Color palette and semantic colors.
- Typography, font sizes, font weights, and hierarchy.
- Spacing system and layout grid.
- Border radius and border styles.
- Shadows and elevation.
- Button styles and interaction states.
- Input fields, dropdowns, date pickers, and other form controls.
- Cards, tables, badges, tabs, and navigation patterns.
- Icon style and icon sizing.
- Existing component variants and reusable patterns.

Follow these conventions throughout the Dashboard.

**Do not introduce a new visual style or an unrelated Design System.**

When an existing component or pattern can be reused, prefer it over creating a new one. When a new component is necessary, make it visually consistent with the existing design references.

If something is not defined in the references, make a reasonable design decision that best fits the existing visual language.

## 3. Product Context

Vexa is a phone retail management platform.

The Admin Dashboard is primarily designed for the store owner or administrator to monitor daily business operations.

The product manages:

- Products and product variants.
- Brands and categories.
- Inventory and stock quantities.
- Customer orders.
- Sales and revenue.
- Product performance.
- Administrative activities.

The Dashboard should prioritize information clarity, operational efficiency, and quick access to important business information.

Target users are administrators and store owners, not end customers.

## 4. Dashboard Layout

Create a complete Dashboard page with the following sections.

### A. Page Header

Include:

- Page title: Dashboard.
- Short contextual description.
- Date range selector.
- Quick date filters: Today, Last 7 Days, Last 30 Days, This Month, This Year.
- Optional custom date range selection.

Follow the existing page header and filter conventions.

### B. Business Summary Cards

Create summary cards for:

1. Total Revenue
   - Total revenue within the selected period.
   - Percentage change compared to the previous equivalent period.
   - Positive or negative trend indicator.

2. Total Orders
   - Total number of orders.
   - Comparison with the previous period.

3. Average Order Value
   - Average value per order.
   - Comparison with the previous period.

4. Gross Profit
   - Total gross profit.
   - Comparison with the previous period.

5. Pending Orders
   - Number of orders waiting for processing.
   - Clear visual indication when action is required.

Use appropriate icons, typography, visual hierarchy, and semantic colors.

Do not make all cards visually identical if the existing design language supports meaningful variation.

### C. Revenue Analytics

Create a revenue analytics section containing:

- Revenue trend chart.
- Daily, weekly, and monthly views where appropriate.
- Revenue comparison with the previous period.
- Clear chart legends and tooltips.
- Appropriate currency formatting (VND).

The chart should be easy to read and should not dominate the entire Dashboard.

### D. Order Overview

Create an order status overview with the following statuses:

- Pending.
- Confirmed.
- Processing.
- Shipping.
- Completed.
- Cancelled.
- Returned.

Requirements:

- Present order counts for each status.
- Use consistent semantic badges or status indicators.
- Make pending and actionable statuses easy to identify.
- Include a link or action to navigate to the order management page.

### E. Inventory Overview

Create an inventory monitoring section with:

- Total stock quantity.
- Low-stock products.
- Out-of-stock products.
- Inventory value.
- Inactive products.

Include an inventory alert list showing:

- Product name.
- Product variant (color, RAM, storage, etc.).
- Available quantity.
- Stock status.
- Quick action to view or manage the product.

Important: Vexa supports product variants. Inventory information must distinguish between variants rather than displaying only aggregated product-level quantities.

For example:

- iPhone 16 – 128GB – Black: 2 units.
- iPhone 16 – 128GB – Pink: 0 units.

### F. Top Selling Products

Create a section displaying top-performing products.

Include:

- Product thumbnail.
- Product name.
- Brand.
- Product variant when relevant.
- Units sold.
- Revenue.
- Optional percentage contribution.

Use a compact table or list consistent with the existing design references.

The section should help administrators quickly identify best-selling products.

### G. Recent Orders

Create a recent orders table containing:

- Order ID.
- Customer name.
- Order date.
- Total amount.
- Payment status.
- Order status.
- Quick action to view order details.

Include a clear View All action.

Follow the existing table design conventions.

### H. Recent Activities

Create an activity timeline or activity list showing recent administrative events.

Example activities:

- A new order was created.
- An order was cancelled.
- Product information was updated.
- Inventory quantity was adjusted.
- A brand was deactivated.
- A category was created.

Each activity should include:

- Activity icon.
- Short description.
- Related entity where applicable.
- Timestamp.

Keep this section compact and secondary to business performance information.

## 5. Suggested Page Hierarchy

Use the following information hierarchy as a starting point:

1. Page Header and Date Filters.
2. Business Summary Cards.
3. Revenue Analytics.
4. Order Overview.
5. Inventory Overview.
6. Top Selling Products.
7. Recent Orders.
8. Recent Activities.

You may adjust the exact layout, column proportions, and section arrangement to achieve the best visual balance, provided that all requested information is included.

Prioritize important information above the fold.

Avoid unnecessary whitespace, excessive card nesting, oversized charts, and overly decorative elements.

## 6. Component and Design Quality

- Reuse existing components and styles whenever possible.
- Maintain consistent spacing and alignment.
- Use clear visual hierarchy.
- Use appropriate loading, empty, and error states where relevant.
- Use realistic sample data rather than placeholder text.
- Use Vietnamese currency formatting (VND).
- Keep text concise and readable.
- Avoid unnecessary gradients, excessive shadows, and decorative effects unless they already exist in the reference designs.
- Ensure the layout is practical for daily administrative use.

## 7. Responsive Considerations

Prioritize the desktop Admin experience.

Use the same desktop layout conventions and dimensions as the existing selected Admin designs.

Do not introduce a new responsive strategy or mobile-specific design system unless the existing references already define one.

## 8. Final Figma Organization

The final Figma structure should look conceptually like this:

Existing Figma structure:

- Existing Design Section A (UNCHANGED)
- Existing Design Section B (UNCHANGED)
- Existing Design Section C (UNCHANGED)

New section:

- **Vexa – Dashboard**
  - Dashboard – Main Overview
  - Dashboard – Revenue Analytics (only if a separate detailed view is useful)
  - Dashboard – Components (only for newly created reusable components)

Keep the new Dashboard section visually and structurally separate from all existing reference designs.

## 9. Execution Instructions

Follow this workflow:

1. Inspect all currently selected design references.
2. Analyze their visual language and reusable components.
3. Establish the Dashboard layout based on the existing design conventions.
4. Create the new Vexa – Dashboard section alongside the selected designs.
5. Design all requested Dashboard sections.
6. Review visual consistency against the original references.
7. Verify that no existing design, component, page, or style has been modified.

Do not stop after creating a basic wireframe. Produce a polished, high-fidelity Admin Dashboard design.

## 10. Final Acceptance Criteria

The task is complete only when:

- A complete, high-fidelity Vexa Admin Dashboard has been created.
- All requested Dashboard information sections are represented.
- The Dashboard follows the visual language of the selected references.
- Existing components and styles are reused where appropriate.
- All new Dashboard designs are grouped inside one independent section.
- The new section is placed alongside the selected design sections.
- All original selected designs remain completely untouched.

**Highest priority: Preserve existing designs and achieve visual consistency. Never sacrifice these requirements to make the Dashboard look more visually impressive.**
