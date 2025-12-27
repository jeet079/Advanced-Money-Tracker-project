# Advanced Money Tracker Refactor

## Project Overview
This project is a modern, responsive refactor of a legacy money tracking application. It has been converted from a monolithic HTML file into a structured modular environment using semantic HTML5, CSS Variables, and separate JavaScript logic.

## File Structure
- **index.html**: The structural skeleton using semantic tags (`<header>`, `<main>`, `<section>`). Clean of inline styles and logic.
- **style.css**: Contains all styling logic. Includes CSS Reset, CSS Variables (for easy theming), and responsive Flexbox/Grid layouts.
- **script.js**: Handles application state, DOM manipulation, event listeners, and data fetching.

## Key Improvements

### 1. Responsiveness & Layout
- **Fixed Width Removal**: Scanned for any implicit or explicit fixed widths (e.g., `800px` containers) and replaced them with fluid widths (e.g., `width: 95%; max-width: 1200px`).
- **CSS Grid Integration**: The form inputs and filter controls now use `grid-template-columns: repeat(auto-fit, minmax(200px, 1fr))`. This allows elements to automatically stack on mobile devices and span multiple columns on desktops without complex media queries.
- **Inline Style Extraction**: All inline styles (e.g., `style="display: none"`, `style="grid-column: span 2"`) were extracted into utility classes like `.hidden` and `.full-width`.

### 2. New Feature: Financial News
A dynamic news fetching capability has been added.

**How to use:**
1. Locate the **"Financial Insight"** card at the top of the application.
2. Click the **"Get Latest Update"** button.
3. The application will fetch data asynchronously from a placeholder API (`jsonplaceholder.typicode.com`) and update the UI without reloading the page.

### 3. Code Quality
- **Semantic HTML**: Usage of `<nav>`, `<article>`, and `<header>` improves accessibility and SEO.
- **Error Handling**: The fetch logic includes `try/catch` blocks to gracefully handle network errors.
- **Modern CSS**: Usage of `:root` variables makes color updates trivial.
