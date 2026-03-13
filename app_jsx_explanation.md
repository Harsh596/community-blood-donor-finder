# Explanation of App.jsx

This document breaks down every variable, state, and function inside `src/App.jsx` to explain how the core logic of the Community Blood Donor Finder application works.

---

## 1. Global Constants (Outside the Component)

### `API_DATA`
This is a hardcoded array of JSON objects representing the raw user data. It simulates what we would typically get from fetching an external API endpoint like JSONPlaceholder.

### `BLOOD_GROUPS`
An array of standard blood groups (`'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'`). We use this to randomly assign a blood group to each user since the placeholder JSON data doesn't include one natively.

---

## 2. State Variables (Inside `function App()`)
These variables use React's `useState` hook. When their values change, React automatically re-renders the component to reflect the new data on the screen.

### `donors` / `setDonors`
- **Purpose:** Stores the final array of donor objects that power the application.
- **Initial Value:** `[]` (an empty array).
- **Usage:** Populated once the data finishes loading and parsing.

### `loading` / `setLoading`
 - **Initial Value:** `true`.
- **Usage:** Used to conditionally render the `<Loading />` spinner component instead of the grid until the simulated network request finishes.

### `selectedBloodGroup` / `setSelectedBloodGroup`
- **Purpose:** Keeps track of the currently selected option in the blood group dropdown menu.
- **Initial Value:** `'All'`.

### `searchCity` / `setSearchCity`
- **Purpose:** Stores the exact text typed into the "Search donors by city" input box.
- **Initial Value:** `''` (an empty string).

### `sortByAvailability` / `setSortByAvailability`
- **Purpose:** A true/false toggle that dictates whether "Available" donors should be forced to the top of the list.
- **Initial Value:** `false`.

### `requestStatuses` / `setRequestStatuses`
- **Purpose:** An object acting as a dictionary to track which specific donors the user has clicked "Request Help" on.
- **Initial Value:** `{}` (an empty object).
- **Example:** If you click on the donor with ID `5`, it updates to `{ 5: 'requested' }`.

---

## 3. Functions & Side Effects

### `useEffect(..., [])`
- **Purpose:** This hook runs special logic exactly ONCE when the `App` component first loads on the screen (because of the empty dependency array `[]`).
- **Internal Function - `fetchDonors()`:** 
  1. **Simulate Delay:** It runs `await new Promise(resolve => setTimeout(resolve, 800))` to pretend it's waiting for a network request, allowing the loading spinner to be visible.
  2. **Data Transformation:** It loops over `API_DATA` using `.map()`.
     - `bloodGroup`: Uses math (`user.id % BLOOD_GROUPS.length`) to pick a static blood group for the user based on their ID.
     - `isAvailable`: Uses math (`index % 3 !== 0`) to randomly decide if the user is available (roughly giving 66% a true value).
  3. **Update State:** It saves this cleaned-up data list into the `donors` state and turns `loading` off (`false`).

### `handleRequestHelp(donorId)`
- **Purpose:** The function triggered when a user clicks the "Request Help" button on a specific `<DonorCard />`.
- **Logic:** It takes the ID of the clicked donor and adds it to the `requestStatuses` state dictionary, marking it as `'requested'`. 

---

## 4. Derived Data (Reacting to State Changes)
These variables are not stored in state. Instead, they are recalculated from scratch instantly every time a state (like a search query or a filter) changes. This is a common and powerful React pattern.

### `filteredDonors`
- **Purpose:** The subset of `donors` that matches both the active blood group filter and the city search box.
- **Logic:** It runs the native `.filter()` array method, keeping only donors that matches *both* criteria. (If `selectedBloodGroup` is `'All'`, it bypasses the blood group check).

### `sortedDonors`
- **Purpose:** The final array used to actually render the cards on the screen.
- **Logic:** It looks at `filteredDonors`. If `sortByAvailability` is `true`, it sorts the array, pushing everyone with `isAvailable === true` to the top. If `false`, it just passes the `filteredDonors` list straight through unaffected.

### `availableCount`
- **Purpose:** A single number passed to the `<Header />` to show how many people are available to donate.
- **Logic:** It filters the `sortedDonors` list to count only the items where `d.isAvailable` is `true`, returning the length of that resulting array.
