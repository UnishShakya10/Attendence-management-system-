import { useEffect, useMemo, useState } from "react";
import {
  ArrowDownToLine,
  ArrowRight,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronDown,
  CircleHelp,
  Clock3,
  Download,
  Ellipsis,
  FileText,
  Filter,
  MapPin,
  Plus,
  Search,
  SlidersHorizontal,
  Sparkles,
  TrendingDown,
  TrendingUp,
  Users,
  X,
} from "lucide-react";
import { Link, useOutletContext } from "react-router-dom";
import api from "./api.js";

const people = [
  {
    name: "Olivia Rhye",
    role: "Product Designer",
    department: "Design",
    initials: "OR",
    color: "lavender",
    status: "Present",
    time: "08:42 AM",
  },
  {
    name: "Phoenix Baker",
    role: "Engineering Lead",
    department: "Engineering",
    initials: "PB",
    color: "peach",
    status: "Present",
    time: "08:51 AM",
  },
  {
    name: "Lana Steiner",
    role: "Marketing Manager",
    department: "Marketing",
    initials: "LS",
    color: "blue",
    status: "Late",
    time: "09:18 AM",
  },
  {
    name: "Demi Wilkinson",
    role: "Product Manager",
    department: "Product",
    initials: "DW",
    color: "green",
    status: "Present",
    time: "08:36 AM",
  },
  {
    name: "Candice Wu",
    role: "UX Researcher",
    department: "Design",
    initials: "CW",
    color: "rose",
    status: "On leave",
    time: "—",
  },
  {
    name: "Natali Craig",
    role: "Frontend Developer",
    department: "Engineering",
    initials: "NC",
    color: "yellow",
    status: "Absent",
    time: "—",
  },
];

const leaveSeed = [
  {
    name: "Olivia Rhye",
    initials: "OR",
    color: "lavender",
    type: "Annual leave",
    dates: "Dec 08 – Dec 10, 2026",
    days: 3,
    status: "Pending",
  },
  {
    name: "Phoenix Baker",
    initials: "PB",
    color: "peach",
    type: "Sick leave",
    dates: "Dec 09, 2026",
    days: 1,
    status: "Pending",
  },
  {
    name: "Lana Steiner",
    initials: "LS",
    color: "blue",
    type: "Personal leave",
    dates: "Dec 12 – Dec 13, 2026",
    days: 2,
    status: "Approved",
  },
  {
    name: "Demi Wilkinson",
    initials: "DW",
    color: "green",
    type: "Annual leave",
    dates: "Dec 16 – Dec 18, 2026",
    days: 3,
    status: "Pending",
  },
];

const weekDays = [
  { day: "Mon", value: 76 },
  { day: "Tue", value: 88 },
  { day: "Wed", value: 68 },
  { day: "Thu", value: 94 },
  { day: "Fri", value: 82 },
  { day: "Sat", value: 26 },
  { day: "Sun", value: 18 },
];

function PageHeading({ eyebrow, title, description, actions }) {
  return (
    <div className="page-heading">
      <div>
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h1>{title}</h1>
        {description && <p>{description}</p>}
      </div>
      {actions && <div className="heading-actions">{actions}</div>}
    </div>
  );
}

function Button({ children, variant = "secondary", className = "", ...props }) {
  return (
    <button className={`button button-${variant} ${className}`} {...props}>
      {children}
    </button>
  );
}

function StatusBadge({ children }) {
  const statusClass = String(children).toLowerCase().replaceAll(" ", "-");
  return (
    <span className={`status-badge status-${statusClass}`}>{children}</span>
  );
}

function Avatar({ initials, color = "lavender", size = "normal" }) {
  return (
    <span
      className={`avatar avatar-${color} avatar-${size}`}
      aria-hidden="true"
    >
      {initials}
    </span>
  );
}

function StatCard({ label, value, change, tone, icon: Icon }) {
  return (
    <article className="stat-card">
      <div className="stat-card-top">
        <span>{label}</span>
        <span className={`stat-icon stat-icon-${tone}`}>
          <Icon size={17} />
        </span>
      </div>
      <strong className="stat-value">{value}</strong>
      <div className="stat-foot">
        <span className="trend-positive">
          <TrendingUp size={14} /> {change}
        </span>
        <span>vs last month</span>
      </div>
    </article>
  );
}

function AttendanceTable({ rows = people.slice(0, 5), compact = false }) {
  return (
    <div className="table-scroll">
      <table className={compact ? "compact-table" : ""}>
        <thead>
          <tr>
            <th>Employee</th>
            <th>Department</th>
            <th>Check in</th>
            <th>Status</th>
            <th aria-label="Actions" />
          </tr>
        </thead>
        <tbody>
          {rows.map((person) => (
            <tr key={person.name}>
              <td>
                <div className="person-cell">
                  <Avatar initials={person.initials} color={person.color} />
                  <span>
                    <strong>{person.name}</strong>
                    <small>{person.role}</small>
                  </span>
                </div>
              </td>
              <td>{person.department}</td>
              <td>{person.time}</td>
              <td>
                <StatusBadge>{person.status}</StatusBadge>
              </td>
              <td>
                <button
                  className="icon-button table-more"
                  aria-label={`More actions for ${person.name}`}
                >
                  <Ellipsis size={18} />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {rows.length === 0 && (
        <div className="empty-state">No records match your search.</div>
      )}
    </div>
  );
}

export function DashboardPage() {
  const { role, profileName } = useOutletContext();
  const firstName = profileName.split(/\s+/)[0] || "Jordan";
  const greeting = `Good morning, ${firstName}`;
  const statCards =
    role === "employee"
      ? [
          {
            label: "Hours this week",
            value: "32.5 hrs",
            change: "+8.2%",
            tone: "purple",
            icon: Users,
          },
          {
            label: "Attendance rate",
            value: "96.4%",
            change: "+4.3%",
            tone: "green",
            icon: CheckCircle2,
          },
          {
            label: "Leave balance",
            value: "12 days",
            change: "Available",
            tone: "orange",
            icon: Clock3,
          },
          {
            label: "Requests pending",
            value: "02",
            change: "+1 this week",
            tone: "blue",
            icon: CalendarDays,
          },
        ]
      : role === "manager"
        ? [
            {
              label: "Team members",
              value: "12",
              change: "Across 3 functions",
              tone: "purple",
              icon: Users,
            },
            {
              label: "Present today",
              value: "09",
              change: "75% of your team",
              tone: "green",
              icon: CheckCircle2,
            },
            {
              label: "Late arrivals",
              value: "01",
              change: "On your team",
              tone: "orange",
              icon: Clock3,
            },
            {
              label: "Pending approvals",
              value: "03",
              change: "Needs your review",
              tone: "blue",
              icon: CalendarDays,
            },
          ]
        : [
            {
              label: "Total employees",
              value: "128",
              change: "+8.2%",
              tone: "purple",
              icon: Users,
            },
            {
              label: "Present today",
              value: "96",
              change: "+4.3%",
              tone: "green",
              icon: CheckCircle2,
            },
            {
              label: "Late arrivals",
              value: "08",
              change: "-2.1%",
              tone: "orange",
              icon: Clock3,
            },
            {
              label: "Pending requests",
              value: "04",
              change: "+1 this week",
              tone: "blue",
              icon: CalendarDays,
            },
          ];

  return (
    <>
      <PageHeading
        eyebrow="THURSDAY, DECEMBER 4, 2026"
        title={greeting}
        description="Here’s what’s happening with your team today."
        actions={
          <Button>
            <CalendarDays size={16} /> This week <ChevronDown size={15} />
          </Button>
        }
      />
      {role === "employee" && (
        <section className="checkin-banner">
          <div className="checkin-copy">
            <span className="eyebrow">YOUR DAY AT A GLANCE</span>
            <h2>Ready to make today count?</h2>
            <p>
              Remember to check in when you start and check out at the end of
              your day.
            </p>
          </div>
          <Link className="button button-primary" to="/attendance">
            Go to my attendance <ArrowRight size={16} />
          </Link>
        </section>
      )}
      <section className="stats-grid" aria-label="Attendance summary">
        {statCards.map((card) => (
          <StatCard key={card.label} {...card} />
        ))}
      </section>
      <section className="dashboard-grid">
        <article className="panel attendance-overview">
          <div className="panel-heading">
            <div>
              <h2>Attendance overview</h2>
              <p>Team attendance across this week</p>
            </div>
            <button
              className="icon-button"
              aria-label="Attendance chart options"
            >
              <Ellipsis size={20} />
            </button>
          </div>
          <div className="chart-summary">
            <strong>92.8%</strong>
            <span className="trend-positive">
              <TrendingUp size={14} /> 4.3%
            </span>
            <small>average attendance</small>
          </div>
          <div className="bar-chart" aria-label="Weekly attendance bar chart">
            {weekDays.map((item, index) => (
              <div className="chart-column" key={item.day}>
                <div className="chart-track">
                  <span
                    className={`chart-bar ${index === 3 ? "chart-bar-highlight" : ""}`}
                    style={{ height: `${item.value}%` }}
                  />
                </div>
                <span
                  className={
                    index === 3 ? "chart-day chart-day-active" : "chart-day"
                  }
                >
                  {item.day}
                </span>
              </div>
            ))}
          </div>
          <div className="chart-legend">
            <span>
              <i className="legend-dot" /> Attendance
            </span>
            <span className="chart-hint">Updated just now</span>
          </div>
        </article>
        <article className="panel quick-summary">
          <div className="panel-heading">
            <div>
              <h2>Today&apos;s summary</h2>
              <p>Thursday, December 4</p>
            </div>
            <button className="icon-button" aria-label="Summary options">
              <Ellipsis size={20} />
            </button>
          </div>
          <div className="summary-row">
            <span className="summary-icon summary-present">
              <Check size={16} />
            </span>
            <span>
              <strong>Present</strong>
              <small>Checked in on time</small>
            </span>
            <b>84</b>
          </div>
          <div className="summary-row">
            <span className="summary-icon summary-late">
              <Clock3 size={16} />
            </span>
            <span>
              <strong>Late arrivals</strong>
              <small>Arrived after 9:00 AM</small>
            </span>
            <b>08</b>
          </div>
          <div className="summary-row">
            <span className="summary-icon summary-leave">
              <CalendarDays size={16} />
            </span>
            <span>
              <strong>On leave</strong>
              <small>Approved time off</small>
            </span>
            <b>12</b>
          </div>
          <div className="summary-row">
            <span className="summary-icon summary-absent">
              <X size={16} />
            </span>
            <span>
              <strong>Not checked in</strong>
              <small>Expected today</small>
            </span>
            <b>24</b>
          </div>
          <Link className="text-link" to="/attendance">
            View attendance report <ArrowRight size={15} />
          </Link>
        </article>
      </section>
      <section className="panel attendance-panel">
        <div className="panel-heading">
          <div>
            <h2>Recent attendance</h2>
            <p>Live status of your team members</p>
          </div>
          <Link
            className="button button-small button-secondary"
            to="/attendance"
          >
            View all <ArrowRight size={15} />
          </Link>
        </div>
        <AttendanceTable />
      </section>
      <section className="bottom-grid">
        <article className="panel insight-card">
          <div className="insight-icon">
            <Sparkles size={18} />
          </div>
          <div>
            <span className="eyebrow">TEAM INSIGHT</span>
            <h3>Attendance is up this week</h3>
            <p>
              Your team&apos;s punctuality improved by 4.3% compared with last
              week. Keep it up!
            </p>
          </div>
          <button className="icon-button" aria-label="Dismiss insight">
            <X size={17} />
          </button>
        </article>
        <article className="panel birthday-card">
          <div className="panel-heading">
            <div>
              <h2>Coming up</h2>
              <p>Team moments to celebrate</p>
            </div>
            <CalendarDays size={18} className="muted-icon" />
          </div>
          <div className="birthday-row">
            <Avatar initials="CW" color="rose" />
            <span>
              <strong>Candice Wu</strong>
              <small>Work anniversary · Dec 8</small>
            </span>
            <span className="gift-emoji">🎉</span>
          </div>
          <div className="birthday-row">
            <Avatar initials="JD" color="blue" />
            <span>
              <strong>Jordan Davis</strong>
              <small>Birthday · Dec 12</small>
            </span>
            <span className="gift-emoji">🎂</span>
          </div>
        </article>
      </section>
    </>
  );
}

export function DepartmentsPage() {
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [saving, setSaving] = useState(false);
  const [search, setSearch] = useState("");

  useEffect(() => {
    let active = true;
    api
      .get("/departments")
      .then(({ data }) => {
        if (active) setDepartments(data);
      })
      .catch((requestError) => {
        if (active)
          setError(
            requestError.response?.data?.message ||
              `Could not connect to the API at ${api.defaults.baseURL}.`,
          );
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const filtered = departments.filter((department) =>
    department.name.toLowerCase().includes(search.toLowerCase()),
  );
  const activeCount = departments.filter(
    (department) => department.is_active,
  ).length;

  async function saveDepartment(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const payload = {
      name: String(formData.get("name") || "").trim(),
      description: String(formData.get("description") || "").trim(),
    };
    setSaving(true);
    setError("");
    try {
      const { data } = editing
        ? await api.patch(`/departments/${editing.id}`, payload)
        : await api.post("/departments", payload);
      setDepartments((current) =>
        editing
          ? current.map((item) => (item.id === data.id ? data : item))
          : [...current, data].sort((a, b) => a.id - b.id),
      );
      setFormOpen(false);
      setEditing(null);
    } catch (requestError) {
      setError(requestError.response?.data?.message || requestError.message);
    } finally {
      setSaving(false);
    }
  }

  async function deactivateDepartment(department) {
    if (
      !window.confirm(
        `Deactivate ${department.name}? Its history will be preserved.`,
      )
    )
      return;
    setError("");
    try {
      const { data } = await api.delete(`/departments/${department.id}`);
      setDepartments((current) =>
        current.map((item) =>
          item.id === department.id ? data.department : item,
        ),
      );
    } catch (requestError) {
      setError(requestError.response?.data?.message || requestError.message);
    }
  }

  return (
    <>
      <PageHeading
        eyebrow="ORGANIZATION"
        title="Departments"
        description="Organize people and keep teams connected."
        actions={
          <Button
            variant="primary"
            onClick={() => {
              setEditing(null);
              setFormOpen(true);
            }}
          >
            <Plus size={16} /> Add department
          </Button>
        }
      />
      <section className="stats-grid stats-grid-three">
        <StatCard
          label="Total departments"
          value={departments.length}
          change="Across your workspace"
          tone="purple"
          icon={Users}
        />
        <StatCard
          label="Active departments"
          value={activeCount}
          change="Currently operating"
          tone="green"
          icon={CheckCircle2}
        />
        <StatCard
          label="Employees assigned"
          value="128"
          change="Across all teams"
          tone="blue"
          icon={Users}
        />
      </section>
      {error && (
        <div className="alert alert-error" role="alert">
          <CircleHelp size={17} />
          <span>{error}</span>
          <button
            className="text-button"
            onClick={() => window.location.reload()}
          >
            Retry
          </button>
        </div>
      )}
      {formOpen && (
        <form className="panel inline-form" onSubmit={saveDepartment}>
          <div className="panel-heading">
            <div>
              <h2>{editing ? "Edit department" : "New department"}</h2>
              <p>Changes are saved to the departments API.</p>
            </div>
            <button
              type="button"
              className="icon-button"
              aria-label="Close form"
              onClick={() => {
                setFormOpen(false);
                setEditing(null);
              }}
            >
              <X size={18} />
            </button>
          </div>
          <div className="form-grid">
            <label>
              Department name
              <input
                name="name"
                required
                maxLength="100"
                defaultValue={editing?.name || ""}
                placeholder="e.g. Customer Success"
              />
            </label>
            <label>
              Description
              <input
                name="description"
                maxLength="500"
                defaultValue={editing?.description || ""}
                placeholder="What this department does"
              />
            </label>
          </div>
          <div className="form-actions">
            <Button
              type="button"
              onClick={() => {
                setFormOpen(false);
                setEditing(null);
              }}
            >
              Cancel
            </Button>
            <Button variant="primary" type="submit" disabled={saving}>
              {saving
                ? "Saving…"
                : editing
                  ? "Save changes"
                  : "Create department"}
            </Button>
          </div>
        </form>
      )}
      <section className="panel data-panel">
        <div className="panel-heading panel-heading-wrap">
          <div>
            <h2>All departments</h2>
            <p>
              {loading
                ? "Loading departments…"
                : `${departments.length} departments in your workspace`}
            </p>
          </div>
          <div className="table-tools">
            <label className="search-field">
              <Search size={16} />
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search departments"
              />
            </label>
            <Button aria-label="Filter departments">
              <Filter size={16} /> Filter
            </Button>
          </div>
        </div>
        {loading ? (
          <div className="loading-state">Loading departments from the API…</div>
        ) : (
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Department</th>
                  <th>Description</th>
                  <th>Employees</th>
                  <th>Status</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {filtered.map((department, index) => (
                  <tr key={department.id}>
                    <td>
                      <div className="department-cell">
                        <span
                          className={`department-mark department-mark-${index % 5}`}
                        >
                          {department.name.slice(0, 1).toUpperCase()}
                        </span>
                        <strong>{department.name}</strong>
                      </div>
                    </td>
                    <td>{department.description || "—"}</td>
                    <td>{[24, 18, 12, 9, 7][index % 5]} people</td>
                    <td>
                      <StatusBadge>
                        {department.is_active ? "Active" : "Inactive"}
                      </StatusBadge>
                    </td>
                    <td>
                      <div className="row-actions">
                        <button
                          className="text-button"
                          onClick={() => {
                            setEditing(department);
                            setFormOpen(true);
                          }}
                        >
                          Edit
                        </button>
                        {department.is_active && (
                          <button
                            className="text-button text-danger"
                            onClick={() => deactivateDepartment(department)}
                          >
                            Deactivate
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filtered.length === 0 && (
              <div className="empty-state">No departments found.</div>
            )}
          </div>
        )}
      </section>
      <p className="page-footnote">
        <CheckCircle2 size={14} /> Connected to {api.defaults.baseURL}
        /departments
      </p>
    </>
  );
}

export function EmployeesPage() {
  const [items, setItems] = useState(people);
  const [query, setQuery] = useState("");
  const [formOpen, setFormOpen] = useState(false);
  const [notice, setNotice] = useState("");
  const filtered = useMemo(
    () =>
      items.filter((person) =>
        `${person.name} ${person.role} ${person.department}`
          .toLowerCase()
          .includes(query.toLowerCase()),
      ),
    [items, query],
  );

  function addEmployee(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name")).trim();
    const [first, ...rest] = name.split(" ");
    const newPerson = {
      name,
      role: String(form.get("role")),
      department: String(form.get("department")),
      initials: `${first?.[0] || ""}${rest.at(-1)?.[0] || ""}`.toUpperCase(),
      color: "blue",
      status: "Present",
      time: "—",
    };
    setItems((current) => [newPerson, ...current]);
    setFormOpen(false);
    setNotice(`${name} was added to this demo list.`);
  }

  return (
    <>
      <PageHeading
        eyebrow="PEOPLE"
        title="Employees"
        description="Manage your people, roles, and team details."
        actions={
          <Button
            variant="primary"
            onClick={() => setFormOpen((open) => !open)}
          >
            <Plus size={16} /> Add employee
          </Button>
        }
      />
      <div className="stats-grid stats-grid-three">
        <StatCard
          label="Total employees"
          value="128"
          change="+6 this month"
          tone="purple"
          icon={Users}
        />
        <StatCard
          label="Active today"
          value="96"
          change="75% of your team"
          tone="green"
          icon={CheckCircle2}
        />
        <StatCard
          label="Departments"
          value="08"
          change="Across your workspace"
          tone="blue"
          icon={SlidersHorizontal}
        />
      </div>
      {notice && (
        <div className="alert alert-success">
          <CheckCircle2 size={17} />
          {notice}
          <button
            className="icon-button"
            onClick={() => setNotice("")}
            aria-label="Dismiss"
          >
            <X size={16} />
          </button>
        </div>
      )}
      {formOpen && (
        <form className="panel inline-form" onSubmit={addEmployee}>
          <div className="panel-heading">
            <div>
              <h2>Add an employee</h2>
              <p>
                This form updates demo data only; employee APIs are not
                available yet.
              </p>
            </div>
            <button
              className="icon-button"
              type="button"
              onClick={() => setFormOpen(false)}
              aria-label="Close"
            >
              <X size={18} />
            </button>
          </div>
          <div className="form-grid">
            <label>
              Full name
              <input name="name" required placeholder="Full name" />
            </label>
            <label>
              Job title
              <input name="role" required placeholder="Job title" />
            </label>
            <label>
              Department
              <select name="department">
                <option>Engineering</option>
                <option>Design</option>
                <option>Marketing</option>
                <option>Product</option>
              </select>
            </label>
          </div>
          <div className="form-actions">
            <Button type="button" onClick={() => setFormOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" type="submit">
              Add to demo
            </Button>
          </div>
        </form>
      )}
      <section className="panel data-panel">
        <div className="panel-heading panel-heading-wrap">
          <div>
            <h2>
              All employees <span className="count-pill">{items.length}</span>
            </h2>
            <p>A quick view of your company directory.</p>
          </div>
          <div className="table-tools">
            <label className="search-field">
              <Search size={16} />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search employees"
              />
            </label>
            <Button>
              <Filter size={16} /> Filter
            </Button>
          </div>
        </div>
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>Employee</th>
                <th>Department</th>
                <th>Today</th>
                <th>Status</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {filtered.map((person) => (
                <tr key={`${person.name}-${person.role}`}>
                  <td>
                    <div className="person-cell">
                      <Avatar initials={person.initials} color={person.color} />
                      <span>
                        <strong>{person.name}</strong>
                        <small>{person.role}</small>
                      </span>
                    </div>
                  </td>
                  <td>{person.department}</td>
                  <td>{person.time}</td>
                  <td>
                    <StatusBadge>{person.status}</StatusBadge>
                  </td>
                  <td>
                    <button
                      className="icon-button table-more"
                      aria-label={`Options for ${person.name}`}
                    >
                      <Ellipsis size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <div className="empty-state">No employees match your search.</div>
          )}
        </div>
      </section>
    </>
  );
}

export function AttendancePage() {
  const { role } = useOutletContext();
  const [checkedInAt, setCheckedInAt] = useState(null);
  const [checkedOutAt, setCheckedOutAt] = useState(null);
  const [filter, setFilter] = useState("All status");
  const [query, setQuery] = useState("");
  const [notice, setNotice] = useState("");
  const now = new Date();
  const time = now.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
  const filtered = people.filter(
    (person) =>
      (filter === "All status" || person.status === filter) &&
      `${person.name} ${person.department}`
        .toLowerCase()
        .includes(query.toLowerCase()),
  );

  function toggleAttendance() {
    if (!checkedInAt) {
      setCheckedInAt(time);
      setNotice(`Checked in at ${time}. This is a local demo action.`);
    } else if (!checkedOutAt) {
      setCheckedOutAt(time);
      setNotice(`Checked out at ${time}. This is a local demo action.`);
    }
  }

  return (
    <>
      <PageHeading
        eyebrow="TIME & ATTENDANCE"
        title={role === "employee" ? "My attendance" : "Attendance"}
        description={
          role === "employee"
            ? "Track your workday and review your attendance history."
            : "Monitor check-ins and attendance across your organization."
        }
        actions={
          <Button>
            <Download size={16} /> Export
          </Button>
        }
      />
      {role === "employee" && (
        <section className="panel clock-panel">
          <div className="clock-info">
            <span className="eyebrow">THURSDAY, DECEMBER 4</span>
            <h2>
              {checkedOutAt
                ? "Your workday is complete"
                : checkedInAt
                  ? "You’re checked in"
                  : "Your workday starts here"}
            </h2>
            <p>
              {checkedInAt
                ? `Checked in at ${checkedInAt}${checkedOutAt ? ` · checked out at ${checkedOutAt}` : ""}`
                : "Check in to start tracking today’s hours."}
            </p>
            <div className="clock-meta">
              <span>
                <MapPin size={14} /> Office · San Francisco
              </span>
              <span>
                <Clock3 size={14} /> Target: 8 hours
              </span>
            </div>
          </div>
          <div className="clock-action">
            <strong>{time}</strong>
            <span>LOCAL TIME</span>
            <Button
              variant={checkedInAt && !checkedOutAt ? "danger" : "primary"}
              disabled={Boolean(checkedOutAt)}
              onClick={toggleAttendance}
            >
              {checkedOutAt ? <Check size={16} /> : <Clock3 size={16} />}
              {checkedOutAt
                ? "Day completed"
                : checkedInAt
                  ? "Check out"
                  : "Check in"}
            </Button>
          </div>
        </section>
      )}
      {notice && (
        <div className="alert alert-success">
          <CheckCircle2 size={17} />
          {notice}
          <button
            className="icon-button"
            onClick={() => setNotice("")}
            aria-label="Dismiss"
          >
            <X size={16} />
          </button>
        </div>
      )}
      <div className="stats-grid stats-grid-three">
        <StatCard
          label="Present today"
          value="96"
          change="+4.3% this week"
          tone="green"
          icon={CheckCircle2}
        />
        <StatCard
          label="Late arrivals"
          value="08"
          change="-2 since yesterday"
          tone="orange"
          icon={Clock3}
        />
        <StatCard
          label="Average hours"
          value="7h 42m"
          change="Within target"
          tone="purple"
          icon={Clock3}
        />
      </div>
      <section className="panel data-panel">
        <div className="panel-heading panel-heading-wrap">
          <div>
            <h2>Today&apos;s attendance</h2>
            <p>Thursday, December 4, 2026</p>
          </div>
          <div className="table-tools">
            <label className="search-field">
              <Search size={16} />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search people"
              />
            </label>
            <select
              className="filter-select"
              value={filter}
              onChange={(event) => setFilter(event.target.value)}
            >
              <option>All status</option>
              <option>Present</option>
              <option>Late</option>
              <option>On leave</option>
              <option>Absent</option>
            </select>
          </div>
        </div>
        <AttendanceTable rows={filtered} />
      </section>
      <p className="page-footnote">
        <CircleHelp size={14} /> Check-in data is a local preview; attendance
        APIs are not connected yet.
      </p>
    </>
  );
}

export function LeavePage() {
  const { role } = useOutletContext();
  const [requests, setRequests] = useState(leaveSeed);
  const [formOpen, setFormOpen] = useState(false);
  const [message, setMessage] = useState("");

  function createRequest(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const type = String(form.get("type"));
    const start = String(form.get("start"));
    const end = String(form.get("end"));
    setRequests((current) => [
      {
        name: "Jordan Davis",
        initials: "JD",
        color: "blue",
        type,
        dates: `${start} – ${end}`,
        days: 1,
        status: "Pending",
      },
      ...current,
    ]);
    setFormOpen(false);
    setMessage("Leave request submitted to demo data.");
  }

  function setRequestStatus(index, status) {
    setRequests((current) =>
      current.map((request, row) =>
        row === index ? { ...request, status } : request,
      ),
    );
    setMessage(`Request marked ${status.toLowerCase()} in demo data.`);
  }

  return (
    <>
      <PageHeading
        eyebrow="TIME OFF"
        title={role === "employee" ? "My leave requests" : "Leave requests"}
        description={
          role === "employee"
            ? "Plan time away and keep track of your requests."
            : "Review and manage time-off requests from your team."
        }
        actions={
          <Button
            variant="primary"
            onClick={() => setFormOpen((open) => !open)}
          >
            <Plus size={16} /> Request leave
          </Button>
        }
      />
      <div className="stats-grid stats-grid-three">
        <StatCard
          label="Available balance"
          value="12 days"
          change="Annual leave"
          tone="purple"
          icon={CalendarDays}
        />
        <StatCard
          label="Pending requests"
          value={
            requests.filter((request) => request.status === "Pending").length
          }
          change="Awaiting review"
          tone="orange"
          icon={Clock3}
        />
        <StatCard
          label="Approved this year"
          value="08 days"
          change="Across 3 requests"
          tone="green"
          icon={CheckCircle2}
        />
      </div>
      {message && (
        <div className="alert alert-success">
          <CheckCircle2 size={17} />
          {message}
          <button
            className="icon-button"
            onClick={() => setMessage("")}
            aria-label="Dismiss"
          >
            <X size={16} />
          </button>
        </div>
      )}
      {formOpen && (
        <form className="panel inline-form" onSubmit={createRequest}>
          <div className="panel-heading">
            <div>
              <h2>New leave request</h2>
              <p>This request will be added to demo data only.</p>
            </div>
            <button
              type="button"
              className="icon-button"
              onClick={() => setFormOpen(false)}
              aria-label="Close"
            >
              <X size={18} />
            </button>
          </div>
          <div className="form-grid">
            <label>
              Leave type
              <select name="type">
                <option>Annual leave</option>
                <option>Sick leave</option>
                <option>Personal leave</option>
                <option>Unpaid leave</option>
              </select>
            </label>
            <label>
              Start date
              <input name="start" type="date" required />
            </label>
            <label>
              End date
              <input name="end" type="date" required />
            </label>
            <label>
              Reason
              <input
                name="reason"
                placeholder="Optional note for your manager"
              />
            </label>
          </div>
          <div className="form-actions">
            <Button type="button" onClick={() => setFormOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" type="submit">
              Submit request
            </Button>
          </div>
        </form>
      )}
      <section className="panel data-panel">
        <div className="panel-heading panel-heading-wrap">
          <div>
            <h2>Request history</h2>
            <p>Your team&apos;s recent leave activity</p>
          </div>
          <Button>
            <Filter size={16} /> Filter
          </Button>
        </div>
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>Employee</th>
                <th>Leave type</th>
                <th>Dates</th>
                <th>Days</th>
                <th>Status</th>
                {role !== "employee" && <th>Review</th>}
              </tr>
            </thead>
            <tbody>
              {requests.map((request, index) => (
                <tr key={`${request.name}-${request.dates}`}>
                  <td>
                    <div className="person-cell">
                      <Avatar
                        initials={request.initials}
                        color={request.color}
                      />
                      <strong>{request.name}</strong>
                    </div>
                  </td>
                  <td>{request.type}</td>
                  <td>{request.dates}</td>
                  <td>
                    {request.days} {request.days === 1 ? "day" : "days"}
                  </td>
                  <td>
                    <StatusBadge>{request.status}</StatusBadge>
                  </td>
                  {role !== "employee" && (
                    <td>
                      {request.status === "Pending" ? (
                        <div className="row-actions">
                          <button
                            className="text-button text-success"
                            onClick={() => setRequestStatus(index, "Approved")}
                          >
                            Approve
                          </button>
                          <button
                            className="text-button text-danger"
                            onClick={() => setRequestStatus(index, "Rejected")}
                          >
                            Reject
                          </button>
                        </div>
                      ) : (
                        "—"
                      )}
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <p className="page-footnote">
        <CircleHelp size={14} /> Leave balances and approvals are previews;
        leave APIs are not connected yet.
      </p>
    </>
  );
}

export function ReportsPage() {
  const [period, setPeriod] = useState("This month");
  const bars = [56, 68, 61, 82, 72, 91, 77, 85, 67, 94, 78, 88];
  function downloadCsv() {
    const csv = [
      "Employee,Department,Status,Check in",
      ...people.map(
        (person) =>
          `${person.name},${person.department},${person.status},${person.time}`,
      ),
    ].join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "attendance-preview.csv";
    link.click();
    URL.revokeObjectURL(url);
  }
  return (
    <>
      <PageHeading
        eyebrow="INSIGHTS"
        title="Reports"
        description="Understand attendance patterns across your organization."
        actions={
          <>
            <select
              className="filter-select"
              value={period}
              onChange={(event) => setPeriod(event.target.value)}
            >
              <option>This month</option>
              <option>Last month</option>
              <option>This quarter</option>
            </select>
            <Button variant="primary" onClick={downloadCsv}>
              <ArrowDownToLine size={16} /> Export CSV
            </Button>
          </>
        }
      />
      <div className="stats-grid">
        <StatCard
          label="Attendance rate"
          value="92.8%"
          change="+4.3% vs last month"
          tone="green"
          icon={CheckCircle2}
        />
        <StatCard
          label="Average work hours"
          value="7h 42m"
          change="+12 min per day"
          tone="purple"
          icon={Clock3}
        />
        <StatCard
          label="Late arrivals"
          value="36"
          change="-8.1% vs last month"
          tone="orange"
          icon={TrendingDown}
        />
        <StatCard
          label="Leave days used"
          value="84"
          change="Across 128 employees"
          tone="blue"
          icon={CalendarDays}
        />
      </div>
      <section className="report-grid">
        <article className="panel report-chart-panel">
          <div className="panel-heading">
            <div>
              <h2>Attendance trend</h2>
              <p>Daily attendance rate · {period.toLowerCase()}</p>
            </div>
            <button className="icon-button" aria-label="Report options">
              <Ellipsis size={20} />
            </button>
          </div>
          <div className="report-chart-head">
            <strong>92.8%</strong>
            <span className="trend-positive">
              <TrendingUp size={14} /> 4.3%
            </span>
          </div>
          <div className="report-bars">
            {bars.map((height, index) => (
              <span
                key={index}
                style={{ height: `${height}%` }}
                className={
                  index === 9 ? "report-bar report-bar-current" : "report-bar"
                }
              />
            ))}
          </div>
          <div className="report-axis">
            <span>Dec 1</span>
            <span>Dec 8</span>
            <span>Dec 15</span>
            <span>Dec 22</span>
            <span>Dec 31</span>
          </div>
        </article>
        <article className="panel department-report">
          <div className="panel-heading">
            <div>
              <h2>By department</h2>
              <p>Attendance rate this month</p>
            </div>
            <button className="icon-button" aria-label="Department options">
              <Ellipsis size={20} />
            </button>
          </div>
          {[
            ["Engineering", 95, "purple"],
            ["Design", 92, "blue"],
            ["Marketing", 88, "orange"],
            ["Product", 97, "green"],
          ].map(([name, value, tone]) => (
            <div className="progress-item" key={name}>
              <div>
                <span>{name}</span>
                <strong>{value}%</strong>
              </div>
              <div className="progress-track">
                <span
                  className={`progress-fill progress-${tone}`}
                  style={{ width: `${value}%` }}
                />
              </div>
            </div>
          ))}
        </article>
      </section>
      <section className="panel data-panel">
        <div className="panel-heading">
          <div>
            <h2>Late arrivals</h2>
            <p>Employees who checked in after their scheduled start</p>
          </div>
          <Button onClick={downloadCsv}>
            <FileText size={16} /> Download CSV
          </Button>
        </div>
        <AttendanceTable
          rows={people.filter((person) => person.status === "Late")}
          compact
        />
      </section>
      <p className="page-footnote">
        <CircleHelp size={14} /> Report values use sample data until report
        endpoints are available.
      </p>
    </>
  );
}

export function TeamPage() {
  const team = people.slice(0, 5);
  return (
    <>
      <PageHeading
        eyebrow="YOUR TEAM"
        title="Team members"
        description="A snapshot of your team and their availability."
        actions={
          <Button>
            <Download size={16} /> Export list
          </Button>
        }
      />
      <div className="stats-grid stats-grid-three">
        <StatCard
          label="Team members"
          value="12"
          change="Across 3 functions"
          tone="purple"
          icon={Users}
        />
        <StatCard
          label="Present today"
          value="09"
          change="75% of your team"
          tone="green"
          icon={CheckCircle2}
        />
        <StatCard
          label="On leave"
          value="02"
          change="Today"
          tone="orange"
          icon={CalendarDays}
        />
      </div>
      <section className="panel data-panel">
        <div className="panel-heading panel-heading-wrap">
          <div>
            <h2>My team</h2>
            <p>Team attendance and availability</p>
          </div>
          <label className="search-field">
            <Search size={16} />
            <input placeholder="Search your team" />
          </label>
        </div>
        <AttendanceTable rows={team} />
      </section>
      <p className="page-footnote">
        <CircleHelp size={14} /> Team membership is sample data; manager-team
        APIs are not connected yet.
      </p>
    </>
  );
}

export function ProfilePage() {
  const [saved, setSaved] = useState(false);
  return (
    <>
      <PageHeading
        eyebrow="YOUR ACCOUNT"
        title="My profile"
        description="Manage your personal information and preferences."
      />
      <section className="panel profile-card">
        <div className="profile-cover" />
        <div className="profile-main">
          <Avatar initials="JD" color="blue" size="large" />
          <div>
            <h2>Jordan Davis</h2>
            <p>People Operations · Cevora Labs</p>
            <span className="profile-meta">
              <MapPin size={14} /> San Francisco, CA
            </span>
          </div>
          <StatusBadge>Active</StatusBadge>
        </div>
      </section>
      <section className="panel inline-form">
        <div className="panel-heading">
          <div>
            <h2>Personal information</h2>
            <p>Update your details below.</p>
          </div>
        </div>
        {saved && (
          <div className="alert alert-success">
            <CheckCircle2 size={16} />
            Profile saved to demo state.
          </div>
        )}
        <form
          onSubmit={(event) => {
            event.preventDefault();
            setSaved(true);
          }}
        >
          <div className="form-grid">
            <label>
              First name
              <input defaultValue="Jordan" />
            </label>
            <label>
              Last name
              <input defaultValue="Davis" />
            </label>
            <label>
              Email address
              <input
                type="email"
                defaultValue="jordan.davis@northstar.studio"
              />
            </label>
            <label>
              Phone number
              <input defaultValue="+1 (415) 555-0182" />
            </label>
            <label>
              Department
              <input defaultValue="People Operations" />
            </label>
            <label>
              Job title
              <input defaultValue="People Operations Manager" />
            </label>
          </div>
          <div className="form-actions">
            <Button variant="primary" type="submit">
              Save changes
            </Button>
          </div>
        </form>
      </section>
      <p className="page-footnote">
        <CircleHelp size={14} /> Profile edits are local previews; profile APIs
        are not connected yet.
      </p>
    </>
  );
}

export function SettingsPage() {
  const [toggles, setToggles] = useState({
    email: true,
    reminders: true,
    weekly: false,
  });
  const settingItems = [
    {
      key: "email",
      title: "Email notifications",
      description: "Get updates about attendance and requests.",
    },
    {
      key: "reminders",
      title: "Check-in reminders",
      description: "Remind your team to check in at the start of their day.",
    },
    {
      key: "weekly",
      title: "Weekly summary",
      description: "Receive a weekly attendance summary every Monday.",
    },
  ];
  return (
    <>
      <PageHeading
        eyebrow="WORKSPACE"
        title="Settings"
        description="Configure how your attendance workspace works."
      />
      <section className="panel settings-section">
        <div className="panel-heading">
          <div>
            <h2>Company schedule</h2>
            <p>
              These settings are displayed for preview and are not saved to the
              backend.
            </p>
          </div>
        </div>
        <div className="settings-fields">
          <label>
            Company name
            <input defaultValue="Cevora Labs" />
          </label>
          <label>
            Time zone
            <select defaultValue="America/Los_Angeles">
              <option value="America/Los_Angeles">
                Pacific Time (UTC−08:00)
              </option>
              <option value="America/New_York">Eastern Time (UTC−05:00)</option>
              <option value="Europe/London">London (UTC+00:00)</option>
            </select>
          </label>
          <label>
            Standard workday
            <select defaultValue="9">
              <option value="8">8 hours</option>
              <option value="9">9 hours</option>
              <option value="10">10 hours</option>
            </select>
          </label>
          <label>
            Week starts on
            <select defaultValue="monday">
              <option value="monday">Monday</option>
              <option value="sunday">Sunday</option>
            </select>
          </label>
        </div>
        <div className="form-actions">
          <Button
            variant="primary"
            onClick={() =>
              window.alert("Settings are a frontend preview and are not saved.")
            }
          >
            Save settings
          </Button>
        </div>
      </section>
      <section className="panel settings-section">
        <div className="panel-heading">
          <div>
            <h2>Notifications</h2>
            <p>Choose which updates you want to receive.</p>
          </div>
        </div>
        {settingItems.map((item) => (
          <label className="setting-toggle-row" key={item.key}>
            <span>
              <strong>{item.title}</strong>
              <small>{item.description}</small>
            </span>
            <input
              aria-label={item.title}
              type="checkbox"
              checked={toggles[item.key]}
              onChange={(event) =>
                setToggles((current) => ({
                  ...current,
                  [item.key]: event.target.checked,
                }))
              }
            />
          </label>
        ))}
      </section>
      <p className="page-footnote">
        <CircleHelp size={14} /> Company settings are local previews; settings
        APIs are not connected yet.
      </p>
    </>
  );
}
