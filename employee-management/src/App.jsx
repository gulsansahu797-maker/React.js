
import { useState, useEffect } from "react";
import "./App.css";

const initialEmployees = [
  {
    id: 1,
    name: "Rahul Sharma",
    email: "rahul@gmail.com",
    department: "Development",
    position: "Frontend Developer",
    salary: 45000,
    status: "Active",
  },
  {
    id: 2,
    name: "Priya Verma",
    email: "priya@gmail.com",
    department: "Design",
    position: "UI/UX Designer",
    salary: 50000,
    status: "Active",
  },
  {
    id: 3,
    name: "Amit Kumar",
    email: "amit@gmail.com",
    department: "Marketing",
    position: "Marketing Manager",
    salary: 55000,
    status: "Inactive",
  },
  {
    id: 4,
    name: "Neha Singh",
    email: "neha@gmail.com",
    department: "Development",
    position: "React Developer",
    salary: 60000,
    status: "Active",
  },
];

function App() {
  const [employees, setEmployees] = useState(() => {
    try {
      const saved = localStorage.getItem("employees");
      return saved ? JSON.parse(saved) : initialEmployees;
    } catch {
      return initialEmployees;
    }
  });

  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("All");
  const [showForm, setShowForm] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    department: "Development",
    position: "",
    salary: "",
    status: "Active",
  });

  useEffect(() => {
    localStorage.setItem("employees", JSON.stringify(employees));
  }, [employees]);

  const filteredEmployees = employees.filter((employee) => {
    const matchesSearch =
      employee.name.toLowerCase().includes(search.toLowerCase()) ||
      employee.email.toLowerCase().includes(search.toLowerCase());

    const matchesDepartment =
      department === "All" ||
      employee.department === department;

    return matchesSearch && matchesDepartment;
  });

  const activeEmployees = employees.filter(
    (employee) => employee.status === "Active"
  ).length;

  const totalSalary = employees.reduce(
    (total, employee) => total + Number(employee.salary || 0),
    0
  );

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  function addEmployee(e) {
    e.preventDefault();

    const newEmployee = {
      ...form,
      id: Date.now(),
      salary: Number(form.salary),
    };

    setEmployees([...employees, newEmployee]);

    setForm({
      name: "",
      email: "",
      department: "Development",
      position: "",
      salary: "",
      status: "Active",
    });

    setShowForm(false);
  }

  function deleteEmployee(id) {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this employee?"
    );

    if (confirmDelete) {
      setEmployees(
        employees.filter((employee) => employee.id !== id)
      );
    }
  }

  return (
    <div className="app">
      <aside className="sidebar">
        <h2 className="logo">Employ<span>Hub</span></h2>

        <p className="menu-heading">MENU</p>

        <div className="menu active">▦ Dashboard</div>
        <div className="menu">♙ Employees</div>
        <div className="menu">▤ Reports</div>
        <div className="menu">⚙ Settings</div>

        <div className="sidebar-bottom">
          <div className="profile-avatar">AD</div>
          <div>
            <strong>Admin User</strong>
            <small>Administrator</small>
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <h1>Dashboard</h1>
            <p>Welcome back! Here's your company overview.</p>
          </div>

          <button
            className="add-btn"
            onClick={() => setShowForm(!showForm)}
          >
            + Add Employee
          </button>
        </header>

        <section className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon blue">♙</div>
            <p>Total Employees</p>
            <h2>{employees.length}</h2>
            <small>Company workforce</small>
          </div>

          <div className="stat-card">
            <div className="stat-icon green">✓</div>
            <p>Active Employees</p>
            <h2>{activeEmployees}</h2>
            <small>Currently working</small>
          </div>

          <div className="stat-card">
            <div className="stat-icon orange">₹</div>
            <p>Total Monthly Salary</p>
            <h2>₹{totalSalary.toLocaleString("en-IN")}</h2>
            <small>Monthly payroll</small>
          </div>

          <div className="stat-card">
            <div className="stat-icon purple">▦</div>
            <p>Departments</p>
            <h2>
              {new Set(employees.map((e) => e.department)).size}
            </h2>
            <small>Active departments</small>
          </div>
        </section>

        {showForm && (
          <section className="form-card">
            <h2>Add New Employee</h2>

            <form onSubmit={addEmployee}>
              <div className="form-grid">
                <input
                  name="name"
                  placeholder="Employee Name"
                  value={form.name}
                  onChange={handleChange}
                  required
                />

                <input
                  name="email"
                  type="email"
                  placeholder="Email Address"
                  value={form.email}
                  onChange={handleChange}
                  required
                />

                <input
                  name="position"
                  placeholder="Job Position"
                  value={form.position}
                  onChange={handleChange}
                  required
                />

                <input
                  name="salary"
                  type="number"
                  min="0"
                  placeholder="Monthly Salary"
                  value={form.salary}
                  onChange={handleChange}
                  required
                />

                <select
                  name="department"
                  value={form.department}
                  onChange={handleChange}
                >
                  <option>Development</option>
                  <option>Design</option>
                  <option>Marketing</option>
                  <option>HR</option>
                  <option>Finance</option>
                </select>

                <select
                  name="status"
                  value={form.status}
                  onChange={handleChange}
                >
                  <option>Active</option>
                  <option>Inactive</option>
                </select>
              </div>

              <div className="form-actions">
                <button type="submit" className="add-btn">
                  Save Employee
                </button>

                <button
                  type="button"
                  className="cancel-btn"
                  onClick={() => setShowForm(false)}
                >
                  Cancel
                </button>
              </div>
            </form>
          </section>
        )}

        <section className="employee-section">
          <div className="section-heading">
            <div>
              <h2>Employee Directory</h2>
              <p>Manage your company employees</p>
            </div>
          </div>

          <div className="filters">
            <input
              type="search"
              placeholder="Search by name or email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <select
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
            >
              <option value="All">All Departments</option>
              <option value="Development">Development</option>
              <option value="Design">Design</option>
              <option value="Marketing">Marketing</option>
              <option value="HR">HR</option>
              <option value="Finance">Finance</option>
            </select>
          </div>

          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>EMPLOYEE</th>
                  <th>POSITION</th>
                  <th>DEPARTMENT</th>
                  <th>SALARY</th>
                  <th>STATUS</th>
                  <th>ACTION</th>
                </tr>
              </thead>

              <tbody>
                {filteredEmployees.map((employee) => (
                  <tr key={employee.id}>
                    <td>
                      <div className="employee-info">
                        <div className="employee-avatar">
                          {employee.name.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <strong>{employee.name}</strong>
                          <small>{employee.email}</small>
                        </div>
                      </div>
                    </td>

                    <td>{employee.position}</td>
                    <td>{employee.department}</td>
                    <td>
                      ₹{Number(employee.salary).toLocaleString("en-IN")}
                    </td>

                    <td>
                      <span
                        className={
                          employee.status === "Active"
                            ? "status active-status"
                            : "status inactive-status"
                        }
                      >
                        {employee.status}
                      </span>
                    </td>

                    <td>
                      <button
                        className="delete-btn"
                        onClick={() => deleteEmployee(employee.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}

                {filteredEmployees.length === 0 && (
                  <tr>
                    <td colSpan="6" className="empty-message">
                      No employees found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        <footer>
          © 2026 EmployHub. Employee Management System.
        </footer>
      </main>
    </div>
  );
}

export default App;
