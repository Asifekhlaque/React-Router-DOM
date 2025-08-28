# 🚀 React Router DOM
## 1. **Installation & Setup**

React Router DOM is a library to handle navigation in React apps.

```bash
npm install react-router-dom
```

### Setup

Wrap your app with `<BrowserRouter>`:

```jsx
import React from "react";
import { BrowserRouter } from "react-router-dom";
import App from "./App";

export default function Root() {
  return (
    <BrowserRouter>
      <App />
    </BrowserRouter>
  );
}
```

👉 **Why?**
This enables routing in your React app using the browser’s history API.

---

## 2. **Basic Routing**

Use `<Routes>` and `<Route>` to define pages.

```jsx
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
    </Routes>
  );
}
```

👉 **Key Points:**

* `path="/"` → URL
* `element={<Component />}` → Which component to render

---

## 3. **Navigation**

### Using `<Link>`

```jsx
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <>
      <Link to="/">Home</Link>
      <Link to="/about">About</Link>
    </>
  );
}
```

### Using `<NavLink>` (for active style)

```jsx
<NavLink to="/about" style={({ isActive }) => ({ color: isActive ? "red" : "blue" })}>
  About
</NavLink>
```

### Programmatic Navigation (`useNavigate`)

```jsx
import { useNavigate } from "react-router-dom";

function GoBack() {
  const navigate = useNavigate();
  return <button onClick={() => navigate("/")}>Go Home</button>;
}
```

---

## 4. **Dynamic Routes (Params)**

```jsx
<Route path="/user/:id" element={<User />} />

// Access param
import { useParams } from "react-router-dom";
function User() {
  const { id } = useParams();
  return <h1>User ID: {id}</h1>;
}
```

---

## 5. **Search Params (Query Params)**

```jsx
import { useSearchParams } from "react-router-dom";

function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const filter = searchParams.get("filter");

  return (
    <>
      <button onClick={() => setSearchParams({ filter: "active" })}>Active</button>
      <h2>Filter: {filter}</h2>
    </>
  );
}
```

👉 URL looks like: `/products?filter=active`

---

## 6. **Nested Routes**

```jsx
<Routes>
  <Route path="/dashboard" element={<Dashboard />}>
    <Route path="profile" element={<Profile />} />
    <Route path="settings" element={<Settings />} />
  </Route>
</Routes>

// Dashboard.js
import { Outlet } from "react-router-dom";
export default function Dashboard() {
  return (
    <>
      <h1>Dashboard</h1>
      <Outlet /> {/* Nested content appears here */}
    </>
  );
}
```

---

## 7. **Layouts (Shared UI)**

```jsx
<Route path="/" element={<Layout />}>
  <Route index element={<Home />} />
  <Route path="about" element={<About />} />
</Route>

// Layout.js
function Layout() {
  return (
    <>
      <Navbar />
      <Outlet />
      <Footer />
    </>
  );
}
```

---

## 8. **Navigation State**

Pass state while navigating:

```jsx
navigate("/profile", { state: { username: "Asif" } });

// Receiving
import { useLocation } from "react-router-dom";
const location = useLocation();
console.log(location.state.username); // Asif
```

---

## 9. **Index Route**

```jsx
<Route path="/dashboard" element={<Dashboard />}>
  <Route index element={<Overview />} /> {/* Default */}
  <Route path="stats" element={<Stats />} />
</Route>
```

👉 `/dashboard` → loads `Overview`

---

## 10. **Not Found (404 Page)**

```jsx
<Route path="*" element={<h1>404 Not Found</h1>} />
```

---

## 11. **Protected / Private Routes**

```jsx
function PrivateRoute({ children }) {
  const isAuth = false; // replace with auth logic
  return isAuth ? children : <Navigate to="/login" />;
}

// Usage
<Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
```

---

## 12. **Data APIs (v6.4+)**

### Loader

```jsx
<Route
  path="/users"
  element={<Users />}
  loader={() => fetch("/api/users")}
/>
```

Access loader data:

```jsx
import { useLoaderData } from "react-router-dom";
function Users() {
  const users = useLoaderData();
  return <pre>{JSON.stringify(users)}</pre>;
}
```

### Action (Form handling)

```jsx
<Route
  path="/contact"
  element={<Contact />}
  action={({ request }) => {
    const formData = await request.formData();
    console.log(formData.get("name"));
  }}
/>
```

---

## 13. **Error Handling**

```jsx
<Route
  path="/users"
  element={<Users />}
  loader={() => { throw new Error("Failed to load"); }}
  errorElement={<h2>Error loading data</h2>}
/>
```

---

## 14. **`useMatch` & `matchPath`**

```jsx
import { useMatch } from "react-router-dom";

function CheckRoute() {
  const match = useMatch("/about");
  return match ? <p>You are on About page</p> : null;
}
```

---

## 15. **Scroll Restoration**

```jsx
import { useEffect } from "react";
import { useLocation } from "react-router-dom";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}
```

---

## 16. **Routers**

* **BrowserRouter** → Default, uses history API
* **HashRouter** → URL has `#`, good for static hosting
* **MemoryRouter** → Stores history in memory (used in tests)

---

## 17. **Code Splitting (Lazy Loading)**

```jsx
import React, { Suspense, lazy } from "react";
const About = lazy(() => import("./About"));

<Route path="/about" element={
  <Suspense fallback={<h2>Loading...</h2>}>
    <About />
  </Suspense>
} />
```

