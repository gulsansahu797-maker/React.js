
import { useState } from "react";
import {
  LayoutDashboard,
  Users,
  Wallet,
  ArrowLeftRight,
  IndianRupee,
  TrendingUp,
  CreditCard,
  Plus,
  Search,
  Bell,
  Menu,
  X,
  ArrowDownLeft,
  ArrowUpRight,
  Trash2
} from "lucide-react";

import "./App.css";

const initialCustomers = [
  { id: 1, name: "Rahul Sharma", email: "rahul@gmail.com", phone: "9876543210" },
  { id: 2, name: "Priya Verma", email: "priya@gmail.com", phone: "9876543211" },
  { id: 3, name: "Amit Patel", email: "amit@gmail.com", phone: "9876543212" },
  { id: 4, name: "Sneha Reddy", email: "sneha@gmail.com", phone: "9926045767" }
];

const initialAccounts = [
  { id: "ACC1001", customerId: 1, type: "Savings", balance: 50000 },
  { id: "ACC1002", customerId: 2, type: "Current", balance: 85000 },
  { id: "ACC1003", customerId: 3, type: "Savings", balance: 35000 },
  { id: "ACC1004", customerId: 4, type: "Current", balance: 120000 }
];

function App() {
  const [page, setPage] = useState("Dashboard");
  const [customers, setCustomers] = useState(initialCustomers);
  const [accounts, setAccounts] = useState(initialAccounts);
  const [transactions, setTransactions] = useState([
    {
      id: 1,
      account: "ACC1001",
      type: "Deposit",
      amount: 10000,
      date: "2026-12-10"
    },
    {
      id: 2,
      account: "ACC1002",
      type: "Withdrawal",
      amount: 5000,
      date: "2026-12-09"
    }
  ]);

  const [search, setSearch] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [modal, setModal] = useState("");

  const [customerForm, setCustomerForm] = useState({
    name: "",
    email: "",
    phone: ""
  });

  const [accountForm, setAccountForm] = useState({
    customerId: "",
    type: "Savings",
    balance: ""
  });

  const [moneyForm, setMoneyForm] = useState({
    accountId: "",
    amount: ""
  });

  const totalBalance = accounts.reduce(
    (total, account) => total + account.balance,
    0
  );

  const navigation = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "Customers", icon: Users },
    { name: "Accounts", icon: Wallet },
    { name: "Transactions", icon: ArrowLeftRight }
  ];

  const getCustomerName = (id) => {
    return customers.find(c => c.id === id)?.name || "Unknown";
  };

  const addCustomer = (e) => {
    e.preventDefault();

    const newCustomer = {
      id: Date.now(),
      ...customerForm
    };

    setCustomers([...customers, newCustomer]);
    setCustomerForm({ name: "", email: "", phone: "" });
    setModal("");
  };

  const deleteCustomer = (id) => {
    const hasAccount = accounts.some(a => a.customerId === id);

    if (hasAccount) {
      alert("Please remove this customer's accounts first.");
      return;
    }

    if (window.confirm("Delete this customer?")) {
      setCustomers(customers.filter(c => c.id !== id));
    }
  };

  const addAccount = (e) => {
    e.preventDefault();

    const newAccount = {
      id: "ACC" + Date.now().toString().slice(-6),
      customerId: Number(accountForm.customerId),
      type: accountForm.type,
      balance: Number(accountForm.balance)
    };

    setAccounts([...accounts, newAccount]);
    setAccountForm({
      customerId: "",
      type: "Savings",
      balance: ""
    });
    setModal("");
  };

  const handleMoney = (e) => {
    e.preventDefault();

    const amount = Number(moneyForm.amount);
    const account = accounts.find(
      a => a.id === moneyForm.accountId
    );

    if (!account || !Number.isFinite(amount) || amount <= 0) {
      alert("Please enter a valid account and amount.");
      return;
    }

    if (modal === "Withdraw" && amount > account.balance) {
      alert("Insufficient account balance!");
      return;
    }

    const updatedAccounts = accounts.map(a => {
      if (a.id === account.id) {
        return {
          ...a,
          balance: modal === "Deposit"
            ? a.balance + amount
            : a.balance - amount
        };
      }
      return a;
    });

    const newTransaction = {
      id: Date.now(),
      account: account.id,
      type: modal,
      amount,
      date: new Date().toLocaleDateString("en-IN")
    };

    setAccounts(updatedAccounts);
    setTransactions([newTransaction, ...transactions]);
    setMoneyForm({ accountId: "", amount: "" });
    setModal("");
    alert(`${modal} successful!`);
  };

  const filteredCustomers = customers.filter(c =>
    `${c.name} ${c.email} ${c.phone}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const filteredAccounts = accounts.filter(a =>
    `${a.id} ${getCustomerName(a.customerId)}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const filteredTransactions = transactions.filter(t =>
    `${t.account} ${t.type}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const renderDashboard = () => (
    <>
      <div className="welcome">
        <div>
          <h2>Welcome back, Admin!</h2>
          <p>Here is your bank's financial overview.</p>
        </div>

        <button className="primary-btn" onClick={() => setModal("Customer")}>
          <Plus size={18} /> Add Customer
        </button>
      </div>

      <div className="stats-grid">
        <StatCard
          title="Total Balance"
          value={`₹${totalBalance.toLocaleString("en-IN")}`}
          icon={<IndianRupee />}
        />

        <StatCard
          title="Total Customers"
          value={customers.length}
          icon={<Users />}
        />

        <StatCard
          title="Total Accounts"
          value={accounts.length}
          icon={<Wallet />}
        />

        <StatCard
          title="Transactions"
          value={transactions.length}
          icon={<TrendingUp />}
        />
      </div>

      <div className="content-card">
        <div className="section-heading">
          <div>
            <h3>Recent Transactions</h3>
            <p>Latest banking activities</p>
          </div>

          <button className="text-btn" onClick={() => setPage("Transactions")}>
            View All
          </button>
        </div>

        <TransactionTable
          transactions={transactions.slice(0, 5)}
        />
      </div>

      <div className="quick-actions">
        <h3>Quick Actions</h3>

        <div className="action-grid">
          <button onClick={() => setModal("Customer")}>
            <Users /> Add Customer
          </button>

          <button onClick={() => setModal("Account")}>
            <Wallet /> Open Account
          </button>

          <button onClick={() => setModal("Deposit")}>
            <ArrowDownLeft /> Deposit
          </button>

          <button onClick={() => setModal("Withdraw")}>
            <ArrowUpRight /> Withdraw
          </button>
        </div>
      </div>
    </>
  );

  const renderCustomers = () => (
    <div className="content-card">
      <div className="section-heading">
        <div>
          <h3>Customer Management</h3>
          <p>Manage your bank customers.</p>
        </div>

        <button className="primary-btn" onClick={() => setModal("Customer")}>
          <Plus size={18} /> Add Customer
        </button>
      </div>

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Customer Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredCustomers.map(c => (
              <tr key={c.id}>
                <td>{c.id}</td>
                <td><strong>{c.name}</strong></td>
                <td>{c.email}</td>
                <td>{c.phone}</td>
                <td>
                  <button
                    className="delete-btn"
                    onClick={() => deleteCustomer(c.id)}
                    title="Delete customer"
                  >
                    <Trash2 size={16} />
                  </button>
                </td>
              </tr>
            ))}

            {filteredCustomers.length === 0 && (
              <tr><td colSpan="5">No customers found.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderAccounts = () => (
    <div className="content-card">
      <div className="section-heading">
        <div>
          <h3>Account Management</h3>
          <p>View and manage bank accounts.</p>
        </div>

        <button className="primary-btn" onClick={() => setModal("Account")}>
          <Plus size={18} /> Open Account
        </button>
      </div>

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Account ID</th>
              <th>Customer</th>
              <th>Account Type</th>
              <th>Balance</th>
            </tr>
          </thead>

          <tbody>
            {filteredAccounts.map(a => (
              <tr key={a.id}>
                <td><strong>{a.id}</strong></td>
                <td>{getCustomerName(a.customerId)}</td>
                <td>{a.type}</td>
                <td>₹{a.balance.toLocaleString("en-IN")}</td>
              </tr>
            ))}

            {filteredAccounts.length === 0 && (
              <tr><td colSpan="4">No accounts found.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderTransactions = () => (
    <div className="content-card">
      <div className="section-heading">
        <div>
          <h3>Transaction History</h3>
          <p>All deposits and withdrawals.</p>
        </div>

        <div className="transaction-actions">
          <button className="primary-btn" onClick={() => setModal("Deposit")}>
            <Plus size={16} /> Deposit
          </button>

          <button className="secondary-btn" onClick={() => setModal("Withdraw")}>
            Withdraw
          </button>
        </div>
      </div>

      <TransactionTable transactions={filteredTransactions} />
    </div>
  );

  return (
    <div className="app">
      <aside className={`sidebar ${menuOpen ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-logo">B</div>
          <div>
            <h2>BankPro</h2>
            <span>Management System</span>
          </div>

          <button className="close-menu" onClick={() => setMenuOpen(false)}>
            <X />
          </button>
        </div>

        <p className="nav-label">MAIN MENU</p>

        <nav>
          {navigation.map(({ name, icon: Icon }) => (
            <button
              key={name}
              className={`nav-item ${page === name ? "active" : ""}`}
              onClick={() => {
                setPage(name);
                setMenuOpen(false);
                setSearch("");
              }}
            >
              <Icon size={19} />
              {name}
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div className="avatar">A</div>
          <div>
            <strong>Admin User</strong>
            <span>Bank Administrator</span>
          </div>
        </div>
      </aside>

      {menuOpen && (
        <div className="overlay" onClick={() => setMenuOpen(false)} />
      )}

      <main className="main">
        <header className="topbar">
          <button className="menu-btn" onClick={() => setMenuOpen(true)}>
            <Menu />
          </button>

          <div>
            <h3>{page}</h3>
            <span>Home / {page}</span>
          </div>

          <div className="top-actions">
            <div className="search-box">
              <Search size={18} />
              <input
                placeholder="Search..."
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
            </div>

            <button className="notification">
              <Bell />
            </button>
          </div>
        </header>

        <section className="page-content">
          {page === "Dashboard" && renderDashboard()}
          {page === "Customers" && renderCustomers()}
          {page === "Accounts" && renderAccounts()}
          {page === "Transactions" && renderTransactions()}
        </section>
      </main>

      {modal && (
        <div className="modal-overlay">
          <form
            className="modal"
            onSubmit={
              modal === "Customer" ? addCustomer :
              modal === "Account" ? addAccount :
              handleMoney
            }
          >
            <div className="modal-heading">
              <h3>
                {modal === "Customer" ? "Add New Customer" :
                 modal === "Account" ? "Open New Account" :
                 modal === "Deposit" ? "Deposit Money" :
                 "Withdraw Money"}
              </h3>

              <button type="button" onClick={() => setModal("")}>
                <X />
              </button>
            </div>

            {modal === "Customer" && (
              <>
                <label>Customer Name</label>
                <input
                  required
                  placeholder="Enter full name"
                  value={customerForm.name}
                  onChange={e => setCustomerForm({
                    ...customerForm, name: e.target.value
                  })}
                />

                <label>Email Address</label>
                <input
                  required
                  type="email"
                  placeholder="Enter email"
                  value={customerForm.email}
                  onChange={e => setCustomerForm({
                    ...customerForm, email: e.target.value
                  })}
                />

                <label>Phone Number</label>
                <input
                  required
                  type="tel"
                  pattern="[0-9]{10}"
                  placeholder="10 digit mobile number"
                  value={customerForm.phone}
                  onChange={e => setCustomerForm({
                    ...customerForm, phone: e.target.value
                  })}
                />
              </>
            )}

            {modal === "Account" && (
              <>
                <label>Select Customer</label>
                <select
                  required
                  value={accountForm.customerId}
                  onChange={e => setAccountForm({
                    ...accountForm, customerId: e.target.value
                  })}
                >
                  <option value="">Select customer</option>
                  {customers.map(c => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>

                <label>Account Type</label>
                <select
                  value={accountForm.type}
                  onChange={e => setAccountForm({
                    ...accountForm, type: e.target.value
                  })}
                >
                  <option>Savings</option>
                  <option>Current</option>
                </select>

                <label>Opening Balance (₹)</label>
                <input
                  required
                  type="number"
                  min="0"
                  placeholder="Enter opening balance"
                  value={accountForm.balance}
                  onChange={e => setAccountForm({
                    ...accountForm, balance: e.target.value
                  })}
                />
              </>
            )}

            {(modal === "Deposit" || modal === "Withdraw") && (
              <>
                <label>Select Account</label>
                <select
                  required
                  value={moneyForm.accountId}
                  onChange={e => setMoneyForm({
                    ...moneyForm, accountId: e.target.value
                  })}
                >
                  <option value="">Select account</option>
                  {accounts.map(a => (
                    <option key={a.id} value={a.id}>
                      {a.id} - {getCustomerName(a.customerId)}
                    </option>
                  ))}
                </select>

                <label>Amount (₹)</label>
                <input
                  required
                  type="number"
                  min="0.01"
                  step="0.01"
                  placeholder="Enter amount"
                  value={moneyForm.amount}
                  onChange={e => setMoneyForm({
                    ...moneyForm, amount: e.target.value
                  })}
                />
              </>
            )}

            <button className="primary-btn submit-btn" type="submit">
              {modal === "Customer" ? "Save Customer" :
               modal === "Account" ? "Create Account" :
               `Confirm ${modal}`}
            </button>
          </form>
        </div>
      )}
    </div>
  );
}

function StatCard({ title, value, icon }) {
  return (
    <div className="stat-card">
      <div className="stat-top">
        <span>{title}</span>
        <div className="stat-icon">{icon}</div>
      </div>

      <h2>{value}</h2>
      <p>Bank overview</p>
    </div>
  );
}

function TransactionTable({ transactions }) {
  return (
    <div className="table-wrapper">
      <table>
        <thead>
          <tr>
            <th>Transaction ID</th>
            <th>Account Number</th>
            <th>Type</th>
            <th>Amount</th>
            <th>Date</th>
          </tr>
        </thead>

        <tbody>
          {transactions.length === 0 ? (
            <tr><td colSpan="5">No transactions found.</td></tr>
          ) : transactions.map(t => (
            <tr key={t.id}>
              <td>TXN{String(t.id).slice(-6)}</td>
              <td><strong>{t.account}</strong></td>
              <td>
                <span className={`status ${t.type.toLowerCase()}`}>
                  {t.type}
                </span>
              </td>
              <td>₹{t.amount.toLocaleString("en-IN")}</td>
              <td>{t.date}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
