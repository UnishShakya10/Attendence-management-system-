import { useState } from "react";
import {
  ArrowUpRight,
  Bell,
  Building2,
  CalendarDays,
  Clock3,
  LayoutDashboard,
  LogOut,
  Menu,
  Settings,
  Users,
  X,
} from "lucide-react";
import {
  BrowserRouter,
  Link,
  Navigate,
  NavLink,
  Outlet,
  Route,
  Routes,
  useLocation,
  useNavigate,
} from "react-router-dom";
import {
  AttendancePage,
  DashboardPage,
  DepartmentsPage,
  EmployeesPage,
  LeavePage,
  ProfilePage,
  ReportsPage,
  SettingsPage,
  TeamPage,
} from "./pages.jsx";
import "./App.css";

const navigation = {
  admin: [
    { label: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
    { label: "Employees", path: "/employees", icon: Users },
    { label: "Departments", path: "/departments", icon: Building2 },
    { label: "Attendance", path: "/attendance", icon: Clock3 },
    { label: "Leave requests", path: "/leave", icon: CalendarDays, badge: "4" },
    { label: "Reports", path: "/reports", icon: ArrowUpRight },
  ],
  manager: [
    { label: "Dashboard", path: "/manager-dashboard", icon: LayoutDashboard },
    { label: "Team members", path: "/team", icon: Users },
    { label: "Team attendance", path: "/attendance", icon: Clock3 },
    {
      label: "Leave approvals",
      path: "/leave",
      icon: CalendarDays,
      badge: "3",
    },
    { label: "Reports", path: "/reports", icon: ArrowUpRight },
  ],
  employee: [
    { label: "Dashboard", path: "/employee-dashboard", icon: LayoutDashboard },
    { label: "My attendance", path: "/attendance", icon: Clock3 },
    { label: "Leave requests", path: "/leave", icon: CalendarDays },
    { label: "My profile", path: "/profile", icon: Users },
  ],
};

const roleHome = {
  admin: "/dashboard",
  manager: "/manager-dashboard",
  employee: "/employee-dashboard",
};

const roleLabels = {
  admin: "Admin / HR",
  manager: "Manager",
  employee: "Employee",
};

function LoginPage() {
  const [role, setRole] = useState(() => {
    const savedRole = window.localStorage.getItem("attendance-role");
    return navigation[savedRole] ? savedRole : "admin";
  });
  const navigate = useNavigate();

  function signIn(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const email = String(formData.get("email") || "").trim();
    const savedEmail = window.localStorage.getItem("attendance-profile-email");
    const savedName = window.localStorage.getItem("attendance-profile-name");
    if (savedEmail?.toLowerCase() === email.toLowerCase() && savedName) {
      window.localStorage.setItem("attendance-name", savedName);
    } else {
      window.localStorage.removeItem("attendance-name");
    }
    window.localStorage.setItem("attendance-role", role);
    navigate(roleHome[role]);
  }

  return (
    <main className="login-screen">
      <section className="login-card">
        <BrandMark />
        <div className="login-heading">
          <span className="eyebrow">WELCOME BACK</span>
          <h1>Sign in to your workspace</h1>
          <p>Use demo mode to explore the attendance dashboard.</p>
        </div>
        <form className="stack-form" onSubmit={signIn}>
          <label>
            Work email
            <input
              name="email"
              type="email"
              placeholder="you@company.com"
              required
            />
          </label>
          <label>
            Password
            <input type="password" placeholder="Enter your password" required />
          </label>
          <fieldset className="demo-role-picker">
            <legend>Preview a role (demo only)</legend>
            <div className="demo-role-options">
              {[
                ["admin", "Admin / HR"],
                ["manager", "Manager"],
                ["employee", "Employee"],
              ].map(([value, label]) => (
                <button
                  aria-pressed={role === value}
                  className={`demo-role-option ${role === value ? "demo-role-option-active" : ""}`}
                  key={value}
                  onClick={() => setRole(value)}
                  type="button"
                >
                  {label}
                </button>
              ))}
            </div>
            <small>
              Choose a sample view to explore. This does not change account
              permissions; a live system loads your role from your account.
            </small>
          </fieldset>
          <button className="button button-primary button-wide" type="submit">
            Continue to demo
          </button>
        </form>
        <p className="demo-disclaimer">
          Demo sign-in only. Authentication is not connected yet.
        </p>
        <p className="auth-switch">
          New here? <Link to="/signup">Create an account</Link>
        </p>
      </section>
      <div className="login-aside">
        <div className="login-aside-copy">
          <span className="pill pill-light">PEOPLE FIRST, ALWAYS</span>
          <h2>Make every workday count.</h2>
          <p>
            A clearer view of your team&apos;s time, attendance, and wellbeing.
          </p>
        </div>
        <div className="login-orbit orbit-one" />
        <div className="login-orbit orbit-two" />
      </div>
    </main>
  );
}

function SignupPage() {
  const [error, setError] = useState("");
  const navigate = useNavigate();

  function signUp(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const password = String(formData.get("password") || "");
    const confirmPassword = String(formData.get("confirmPassword") || "");

    if (password !== confirmPassword) {
      setError("Those passwords do not match. Please check and try again.");
      return;
    }

    window.localStorage.setItem("attendance-profile-name", name);
    window.localStorage.setItem("attendance-profile-email", email);
    window.localStorage.setItem("attendance-name", name);
    window.localStorage.setItem("attendance-role", "employee");
    navigate(roleHome.employee);
  }

  return (
    <main className="login-screen">
      <section className="login-card">
        <BrandMark />
        <div className="login-heading">
          <span className="eyebrow">GET STARTED</span>
          <h1>Create your account</h1>
          <p>Set up a demo profile and explore your workspace.</p>
        </div>
        <form className="stack-form" onSubmit={signUp}>
          <label>
            Full name
            <input
              name="name"
              autoComplete="name"
              placeholder="Your name"
              required
              maxLength={100}
            />
          </label>
          <label>
            Work email
            <input
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@company.com"
              required
            />
          </label>
          <label>
            Password
            <input
              name="password"
              type="password"
              autoComplete="new-password"
              placeholder="At least 8 characters"
              required
              minLength={8}
            />
          </label>
          <label>
            Confirm password
            <input
              name="confirmPassword"
              type="password"
              autoComplete="new-password"
              placeholder="Re-enter your password"
              required
              minLength={8}
            />
          </label>
          {error && (
            <p className="auth-error" role="alert">
              {error}
            </p>
          )}
          <button className="button button-primary button-wide" type="submit">
            Create demo account
          </button>
        </form>
        <p className="demo-disclaimer">
          Demo only. Passwords are not stored. New accounts use the Employee
          view; Admin and Manager access must be assigned by an administrator.
        </p>
        <p className="auth-switch">
          Already have an account? <Link to="/login">Sign in</Link>
        </p>
      </section>
      <div className="login-aside">
        <div className="login-aside-copy">
          <span className="pill pill-light">A BETTER WAY TO WORK</span>
          <h2>Time well spent starts here.</h2>
          <p>
            Create a demo profile to explore the right workspace for your role.
          </p>
        </div>
        <div className="login-orbit orbit-one" />
        <div className="login-orbit orbit-two" />
      </div>
    </main>
  );
}

function BrandMark() {
  return (
    <div className="brand">
      <div className="brand-symbol">A</div>
      <span>Attendance</span>
    </div>
  );
}

function AppShell() {
  const savedRole = window.localStorage.getItem("attendance-role");
  const [role, setRole] = useState(
    savedRole && navigation[savedRole] ? savedRole : "admin",
  );
  const [profileName] = useState(
    window.localStorage.getItem("attendance-name") || "Demo User",
  );
  const initials = profileName
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const pageTitle =
    navigation[role].find((item) => item.path === location.pathname)?.label ??
    (location.pathname === "/settings" ? "Settings" : "Your workspace");

  if (!navigation[savedRole]) {
    return <Navigate to="/login" replace />;
  }

  function signOut() {
    window.localStorage.removeItem("attendance-role");
    window.localStorage.removeItem("attendance-name");
    navigate("/login");
  }

  function changeDemoRole(event) {
    const nextRole = event.target.value;
    if (!navigation[nextRole]) return;

    setRole(nextRole);
    window.localStorage.setItem("attendance-role", nextRole);
    navigate(roleHome[nextRole]);
  }

  return (
    <div className="app-shell">
      {mobileOpen && (
        <button
          aria-label="Close navigation"
          className="mobile-backdrop"
          onClick={() => setMobileOpen(false)}
        />
      )}
      <aside className={`sidebar ${mobileOpen ? "sidebar-open" : ""}`}>
        <div className="sidebar-brand">
          <BrandMark />
          <button
            aria-label="Close navigation"
            className="icon-button mobile-close"
            onClick={() => setMobileOpen(false)}
          >
            <X size={18} />
          </button>
        </div>
        <div className="workspace-switcher">
          <div className="workspace-avatar">C</div>
          <div className="workspace-text">
            <strong>Cevora Labs</strong>
            <span>Workspace</span>
          </div>
        </div>
        <span className="nav-caption">WORKSPACE</span>
        <nav className="side-nav" aria-label="Main navigation">
          {navigation[role].map(({ label, path, icon: Icon, badge }) => (
            <NavLink
              key={path}
              to={path}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `nav-link ${isActive ? "nav-link-active" : ""}`
              }
            >
              <Icon size={18} strokeWidth={1.8} />
              <span>{label}</span>
              {badge && <span className="nav-badge">{badge}</span>}
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-bottom">
          {role !== "employee" && (
            <NavLink
              className={({ isActive }) =>
                `nav-link ${isActive ? "nav-link-active" : ""}`
              }
              to="/settings"
            >
              <Settings size={18} strokeWidth={1.8} />
              <span>Settings</span>
            </NavLink>
          )}
          <div className="sidebar-help">
            <div className="help-dot">?</div>
            <div>
              <strong>Need a hand?</strong>
              <span>Visit the help center</span>
            </div>
            <ArrowUpRight size={15} />
          </div>
          <button className="sign-out-link" onClick={signOut}>
            <LogOut size={17} />
            Sign out
          </button>
        </div>
      </aside>

      <div className="main-column">
        <header className="topbar">
          <div className="topbar-left">
            <button
              aria-label="Open navigation"
              className="icon-button mobile-menu"
              onClick={() => setMobileOpen(true)}
            >
              <Menu size={20} />
            </button>
            <div className="breadcrumb">
              <span>Workspace</span>
              <span className="breadcrumb-slash">/</span>
              <strong>{pageTitle}</strong>
            </div>
          </div>
          <div className="topbar-actions">
            <span className="demo-mode-label">DEMO MODE</span>
            <label
              className="demo-role-switcher"
              title="Switching this changes only the demo view, not account permissions."
            >
              <span>Demo role</span>
              <select
                aria-label="Switch demo role"
                onChange={changeDemoRole}
                value={role}
              >
                <option value="admin">Admin / HR</option>
                <option value="manager">Manager</option>
                <option value="employee">Employee</option>
              </select>
            </label>
            <button
              aria-label="Notifications"
              className="icon-button notification-button"
            >
              <Bell size={18} />
              <i />
            </button>
            <div className="topbar-divider" />
            <button className="user-menu" onClick={() => navigate("/profile")}>
              <div className="user-avatar">{initials}</div>
              <span>
                <strong>{profileName}</strong>
                <small>{roleLabels[role]}</small>
              </span>
            </button>
          </div>
        </header>
        <div className="demo-notice">
          <span className="demo-notice-dot" />
          <span>
            Preview workspace — most records are sample data. Departments
            connect to the backend API.
          </span>
        </div>
        <main className="page-content">
          <Outlet context={{ role, profileName }} />
        </main>
        <footer className="app-footer">
          <span>© 2026 Attendance Management</span>
          <span>Attendance, made more human.</span>
        </footer>
      </div>
    </div>
  );
}

function RoutedApp() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/signup" element={<SignupPage />} />
      <Route element={<AppShell />}>
        <Route index element={<RoleRedirect />} />
        <Route path="dashboard" element={<DashboardPage />} />
        <Route path="manager-dashboard" element={<DashboardPage />} />
        <Route path="employee-dashboard" element={<DashboardPage />} />
        <Route path="employees" element={<EmployeesPage />} />
        <Route path="departments" element={<DepartmentsPage />} />
        <Route path="attendance" element={<AttendancePage />} />
        <Route path="leave" element={<LeavePage />} />
        <Route path="reports" element={<ReportsPage />} />
        <Route path="team" element={<TeamPage />} />
        <Route path="profile" element={<ProfilePage />} />
        <Route path="settings" element={<SettingsPage />} />
        <Route path="*" element={<RoleRedirect />} />
      </Route>
    </Routes>
  );
}

function RoleRedirect() {
  const savedRole = window.localStorage.getItem("attendance-role");
  const role = navigation[savedRole] ? savedRole : "admin";
  return <Navigate to={roleHome[role]} replace />;
}

export default function App() {
  return (
    <BrowserRouter>
      <RoutedApp />
    </BrowserRouter>
  );
}
