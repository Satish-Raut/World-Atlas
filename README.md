# 🌍 LearnAtlas

A React-based project demonstrating routing, dynamic data rendering, and UI components.

🔗 **Live Demo:** [learnatlas.netlify.app](https://learnatlas.netlify.app/)

---

## ⚙️ Tech Stack

- **React 18**
- **React Router DOM v6**
- **JavaScript (ES6+)**
- **TailwindCSS**
- **Netlify (Deployment)**

---

## 🚀 Step-01: Project Setup

```bash
# Create a new Vite project
npm create vite@latest learnatlas

# Navigate to project folder
cd learnatlas

# Install dependencies
npm install

# Start the dev server
npm run dev


## Step-02

    (- Configure the routes using router-dom)

- What is React Router DOM?

  > `react-router-dom` is a routing library for React applications.
  > It allows you to create `single-page` applications (SPA) with multiple views without reloading the page.

- How It Works Internally

  1. Router Creation
     I. `createBrowserRouter()` creates a router instance.
     II. This object contains route configs, loaders, actions, and error boundaries.

  2. Route Matching
     I. When the URL changes, React Router looks through this object array.
     II. It finds the matching route (path comparison).
     III. If a match is found, it renders that `element`.

  3. Nested Routes
     I. Routes can be nested by defining `children`.

- 🛠 What is <Outlet />?

  I. <Outlet /> is a placeholder component.
  II. It tells React Router where to render the child route inside a parent route.
  III.Without it, child routes won’t appear.

  Key Idea

# <Outlet /> = placeholder for nested routes.

- It uses React Context to know which child route is the "next match."
- It ensures React Router can compose layouts:
  Parent layout stays visible.
   Only the child portion changes when navigating.

  `Let’s say URL = /dashboard/profile.`

  1. React Router builds a match array:
     [ { route: Dashboard }, { route: Profile } ]

  2. Render cycle:
     Render Dashboard.
     See <Outlet />.
     Replace <Outlet /> with next route in match array → Profile.
     If Profile had children, and its element had an <Outlet />, the process continues.

# What is formData?

```

const handelFormSubmit = (formData) => {
console.log(formData.entries())
}

```

- formData is usually an instance of the FormData API.
- The FormData object is used to capture form field values (input, textarea, select, etc.) when a form is submitted.
- It stores the form data as key-value pairs (where the key is the input’s name attribute and the value is the input’s value).

- `formData.entries()` returns an iterator of all the `[key, value]` pairs.
- But logging `formData.entries()` directly won’t show the data clearly — it just shows an object like FormData Iterator.

  > This prints the actual data that we have entered in the form
  >  `console.log(Object.fromEntries(formData.entries()))`

# useTransition Hook in React

The `useTransition` hook is a custom React hook (not built-in) used to manage entering and exiting transitions of a component. It is useful for animations, fade-ins, slide-ins, or controlling component mount/unmount with smooth transitions.

- To control component visibility based on a boolean state (show or visible).
- To track transition states like entering, entered, exiting, and exited.
```
