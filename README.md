# FinDash - Interactive Personal Finance Dashboard

## 🚀 Quick Start / Setup Instructions
To run this project locally on your machine, execute the following commands in your terminal:
1. `npm install` (to install all required dependencies)
2. `npm run dev` (to start the Vite development server)
3. Open the provided `localhost` link (typically `http://localhost:5173/`) in your web browser.

---

## 🏗️ How I Approached the Project
My approach focused on creating a highly performant, native-feeling web application without relying on heavy external state management libraries (like Redux). I utilized **React** for the UI, **Tailwind CSS v4** for modular, utility-first styling, and the native **React Context API** to manage global state. I prioritized smooth UI synchronization, hardware-accelerated animations, and defensive CSS to ensure the app feels professional, responsive, and polished across all devices.

## 📂 Structure of the Project
The project follows a clean, modular, and scalable architecture:
* **/components**: Reusable, stateless UI elements (`Card.jsx`, `Button.jsx`, `Toast.jsx`) and structural layouts (`PageLayout.jsx`, `Sidebar.jsx`).
* **/pages**: Isolated feature views (`Dashboard`, `Transactions`, `Insights`) that handle their own local rendering logic and UI state.
* **/context**: Global state management (`AppContext.jsx`) handling the transaction data array, themes, UI toast triggers, and user roles.
* **/utils**: Pure helper functions for formatting (currency, dates) and hashing stable colors for charts.

---

## ✨ Features Added
* **Interactive Dashboard:** Displays calculated financial metrics (Total Balance, Income, Expenses) alongside responsive Recharts (Line and Pie charts) with dynamically assigned, stable category colors.
* **Transaction Management:** A paginated data table with full CRUD capabilities (Create, Read, Update, Delete).
* **Smart Insights:** An analytics engine that dynamically calculates top spending categories, average transaction sizes, savings rates, and month-over-month comparisons.

## 🌟 Optional Features Added
* **Data Export:** Users can instantly download their entire transaction history into formatted `.CSV` or `.JSON` files with a single click.
* **Theme Switching:** A fully integrated Dark/Light mode toggle that dynamically alters UI components, backgrounds, and chart outlines for optimal contrast.

---

## 🔐 How I Implemented RBAC (Role-Based Access Control)
I implemented simulated frontend roles managed globally via the Context API:
* **Viewer Mode:** Provides read-only access to the dashboard, transactions table, and insights.
* **Admin Mode:** Unlocks action buttons within the UI, granting full CRUD capabilities to Add, Edit, and Delete transactions.

## 💾 Data Persistence
The application utilizes browser `localStorage` as a lightweight database. Every addition, edit, or deletion of a transaction, as well as changes to the Theme or User Role, triggers a `useEffect` hook that instantly writes the updated data to local storage. This ensures the user's exact environment, preferences, and data are restored perfectly upon refreshing or reopening the browser.

---

## 🎨 Animations Added
To elevate the user experience, I built custom, GPU-accelerated animations:
* **Progressive Toast Notifications:** Global notifications for CRUD actions. The toast slides in from the right edge and features a green background that smoothly fills from left to right over exactly 850ms (using `transform: scaleX`) before gracefully auto-dismissing.
* **Asymptotic Loading Line:** Emulating platforms like YouTube, navigating between tabs or refreshing triggers a top-anchored blue progress bar that shoots across the screen using hardware-accelerated transitions.

## ⏱️ Synchronization of the Project
The page routing is intentionally delayed and synchronized with the blue loading bar animation. When a user clicks a navigation tab, the React state (`currentView`) waits to update until the blue line physically reaches 100%. This simulates a real network request, prevents jarring instant page swaps, and creates a seamless, native app feel.

---

## 🐛 Bugs Resolved & Technical Implementation

During development, I identified and resolved several complex rendering issues. Here is exactly how I solved them:

**1. Theme Flickering (FOUC) on Refresh**
* **The Bug:** Refreshing the page in Dark Mode caused a brief, jarring flash of a white screen before React could mount and apply the theme.
* **How I Fixed It:** I bypassed React's lifecycle entirely for the initial load by injecting a blocking, synchronous `<script>` directly into the `<head>` of `index.html`. This script reads `localStorage` and applies the `.dark` class *before* the browser's initial paint cycle.

**2. Tab State Resetting on Refresh**
* **The Bug:** Refreshing the browser while on the "Insights" tab would wipe the React state and default the user back to "Overview".
* **How I Fixed It:** Instead of initializing the `currentView` state with a hardcoded string, I passed a callback function to `useState(() => localStorage.getItem('finDash_view'))`. This tells React to check local storage during its very first render, perfectly preserving the active route.

**3. Chart Re-animation Fails**
* **The Bug:** Clicking the FinDash logo while already on the Overview page wouldn't trigger the Recharts animations, making the UI feel unresponsive.
* **How I Fixed It:** I utilized React's component lifecycle mechanisms by attaching a dynamic `key={dashboardKey}` to the `<Dashboard />` component. When the logo is clicked, I update the key to `Date.now()`. React sees a new key, destroys the old component, and mounts a fresh one, forcing the charts to cleanly replay their animations.

**4. Data Squishing on Smaller Screens**
* **The Bug:** On medium tablet screens, large currency numbers broke out of their container boxes because Flexbox was trying to distribute space evenly.
* **How I Fixed It:** I implemented defensive CSS using Tailwind. By adding `min-w-0 flex-1 truncate` to the text containers, I forced the browser to respect the boundaries of the parent card and truncate the text with an ellipsis (...) instead of expanding outward. I also adjusted the grid breakpoints (`lg:grid-cols-3`) to stack cards intelligently.

**5. Toast Notification Positioning & Layering**
* **The Bug:** The toast was overlapping the 'Add Transaction' button, wasn't flush with the screen edge, and the text was hidden behind the green loading bar.
* **How I Fixed It:** I anchored the container flush to the right edge (`right-0`), shifted it up the Y-axis (`top-20`), and applied `rounded-l-lg` so it looked like a drawer. To fix the layering, I explicitly separated the absolute background fill and the text container using `z-0` and `z-10` to guarantee the text always remains readable.