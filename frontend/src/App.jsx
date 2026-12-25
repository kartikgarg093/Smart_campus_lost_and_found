
import { useState } from "react";
import axios from "axios";
import "./App.css";

const API = "http://localhost:5000/api";

const emptyItem = {
  category: "Electronics",
  itemName: "",
  brand: "",
  color: "",
  location: "",
  date: ""
};

function App() {
  const [page, setPage] = useState("home");
  const [isLogin, setIsLogin] = useState(true);
  const [user, setUser] = useState(null);
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    rollNo: "",
    department: "CSE-DS",
    password: ""
  });

  const [itemForm, setItemForm] = useState({ ...emptyItem });
  const [foundForm, setFoundForm] = useState({ ...emptyItem });
  const [foundItems, setFoundItems] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  // Authentication input handler
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  // Lost item input handler
  const handleItemChange = (e) => {
    setItemForm({
      ...itemForm,
      [e.target.name]: e.target.value
    });
  };

  // Found item input handler
  const handleFoundChange = (e) => {
    setFoundForm({
      ...foundForm,
      [e.target.name]: e.target.value
    });
  };

  // Login and Registration
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("Please wait...");

    try {
      if (isLogin) {
        const response = await axios.post(
          `${API}/auth/login`,
          {
            email: form.email,
            password: form.password
          }
        );

        localStorage.setItem("token", response.data.token);
        setUser(response.data.user);
        setMessage("");
        setPage("home");

      } else {
        await axios.post(`${API}/auth/register`, form);

        setMessage("Registration successful! Please login.");
        setIsLogin(true);

        setForm({
          name: "",
          email: "",
          rollNo: "",
          department: "CSE-DS",
          password: ""
        });
      }

    } catch (error) {
      setMessage(
        error.response?.data?.message ||
        "Login or registration failed."
      );
    }
  };

  // Logout
  const logout = () => {
    localStorage.removeItem("token");
    setUser(null);
    setMessage("Logged out successfully.");
    setPage("home");
  };

  // Open lost item form
  const openLostPage = () => {
    setMessage("");

    if (!localStorage.getItem("token")) {
      setIsLogin(true);
      setPage("auth");
      setMessage("Please login first.");
      return;
    }

    setItemForm({ ...emptyItem });
    setPage("lost");
  };

  // Open found item form
  const openFoundForm = () => {
    if (!localStorage.getItem("token")) {
      setIsLogin(true);
      setPage("auth");
      setMessage("Please login first.");
      return;
    }

    setFoundForm({ ...emptyItem });
    setMessage("");
    setPage("found-form");
  };

  // Submit lost item
  const submitLostItem = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("token");

    if (!token) {
      setMessage("Please login again.");
      setPage("auth");
      setIsLogin(true);
      return;
    }

    setIsSubmitting(true);
    setMessage("Submitting lost item...");

    try {
      const response = await axios.post(
        `${API}/lost-items`,
        itemForm,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setItemForm({ ...emptyItem });
      setMessage(response.data.message || "Lost item submitted successfully!");
      setPage("home");

    } catch (error) {
      setMessage(
        error.response?.data?.message ||
        "Unable to submit lost item."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  // Submit found item
  const submitFoundItem = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("token");

    if (!token) {
      setMessage("Please login again.");
      setPage("auth");
      setIsLogin(true);
      return;
    }

    setIsSubmitting(true);
    setMessage("Submitting found item...");

    try {
      const response = await axios.post(
        `${API}/found-items`,
        foundForm,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setFoundForm({ ...emptyItem });

      setMessage(
        response.data.message ||
        "Found item registered successfully!"
      );

      await loadFoundItems();
      setPage("found");

    } catch (error) {
      setMessage(
        error.response?.data?.message ||
        "Unable to register found item."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  // Fetch found items from MongoDB
  const loadFoundItems = async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      setIsLogin(true);
      setPage("auth");
      setMessage("Please login to view found items.");
      return;
    }

    setIsLoading(true);
    setMessage("");

    try {
      const response = await axios.get(
        `${API}/found-items`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setFoundItems(response.data.items || []);

    } catch (error) {
      setMessage(
        error.response?.data?.message ||
        "Unable to load found items."
      );
    } finally {
      setIsLoading(false);
    }
  };

  // Open found items page
  const openFoundPage = async () => {
    setPage("found");
    await loadFoundItems();
  };

  // Reusable item form
  const renderItemFields = (data, handler) => (
    <>
      <label>Category</label>
      <select
        name="category"
        value={data.category}
        onChange={handler}
        required
      >
        <option value="Electronics">Electronics</option>
        <option value="Books">Books</option>
        <option value="Accessories">Accessories</option>
        <option value="Documents">Documents</option>
        <option value="Other">Other</option>
      </select>

      <label>Item Name</label>
      <input
        type="text"
        name="itemName"
        placeholder="Enter item name"
        value={data.itemName}
        onChange={handler}
        required
      />

      <label>Brand</label>
      <input
        type="text"
        name="brand"
        placeholder="Enter brand"
        value={data.brand}
        onChange={handler}
      />

      <label>Color</label>
      <input
        type="text"
        name="color"
        placeholder="Enter color"
        value={data.color}
        onChange={handler}
      />

      <label>Location</label>
      <input
        type="text"
        name="location"
        placeholder="Enter campus location"
        value={data.location}
        onChange={handler}
        required
      />

      <label>Date</label>
      <input
        type="date"
        name="date"
        value={data.date}
        onChange={handler}
        required
      />
    </>
  );

  return (
    <div className="app">

      {/* NAVBAR */}
      <nav className="navbar">
        <h2>Campus<span>Find</span></h2>

        <div className="nav-links">
          <button onClick={() => {
            setPage("home");
            setMessage("");
          }}>Home</button>

          <a href="#about">About</a>
          <a href="#services">Services</a>

          {user ? (
            <>
              <span className="user-name">
                {user.name}
              </span>
              <button className="login-btn" onClick={logout}>
                Logout
              </button>
            </>
          ) : (
            <button
              className="login-btn"
              onClick={() => {
                setIsLogin(true);
                setMessage("");
                setPage("auth");
              }}
            >
              Login
            </button>
          )}
        </div>
      </nav>

      {/* HOMEPAGE */}
      {page === "home" && (
        <>
          <section className="hero">
            <div className="hero-content">

              <p className="tag">SMART CAMPUS LOST & FOUND</p>

              <h1>
                Lost Something?
                <br />
                <span>Let's Find It Together.</span>
              </h1>

              <p>
                A smart platform that connects students
                with their lost belongings and makes
                campus recovery easier.
              </p>

              {user && (
                <p className="welcome">
                  Welcome, {user.name}!
                </p>
              )}

              <div className="hero-buttons">
                <button onClick={openLostPage}>
                  Report Lost Item
                </button>

                <button
                  className="secondary"
                  onClick={openFoundPage}
                >
                  View Found Items
                </button>
              </div>

              {message && (
                <p className="home-message">{message}</p>
              )}

            </div>
          </section>

          <section className="services" id="services">
            <h2>How It Works</h2>

            <p className="subtitle">
              Recover your belongings in three simple steps.
            </p>

            <div className="cards">
              <div className="card">
                <div className="card-icon">📱</div>
                <h3>Report Lost Item</h3>
                <p>Submit details about missing belongings.</p>
              </div>

              <div className="card">
                <div className="card-icon">🔍</div>
                <h3>Smart Matching</h3>
                <p>Our system compares lost and found items.</p>
              </div>

              <div className="card">
                <div className="card-icon">📩</div>
                <h3>Get Notified</h3>
                <p>Receive updates about possible matches.</p>
              </div>
            </div>
          </section>

          <section className="about" id="about">
            <h2>About CampusFind</h2>
            <p>
              CampusFind is a privacy-aware campus recovery
              platform designed to make finding lost belongings
              easier, safer and more organized.
            </p>
          </section>

          <footer>
            <p>© 2026 CampusFind | Smart Campus Lost & Found</p>
            <p>ABES Engineering College</p>
          </footer>
        </>
      )}

      {/* LOGIN AND REGISTRATION */}
      {page === "auth" && (
        <section className="auth-section">
          <div className="auth-card">

            <h2>
              {isLogin ? "Student Login" : "Student Registration"}
            </h2>

            <p className="auth-subtitle">
              {isLogin
                ? "Login to your CampusFind account"
                : "Create your CampusFind account"}
            </p>

            <form onSubmit={handleSubmit}>

              {!isLogin && (
                <>
                  <label>Full Name</label>
                  <input
                    name="name"
                    placeholder="Enter full name"
                    value={form.name}
                    onChange={handleChange}
                    required
                  />

                  <label>Roll Number</label>
                  <input
                    name="rollNo"
                    placeholder="Enter roll number"
                    value={form.rollNo}
                    onChange={handleChange}
                    required
                  />

                  <label>Department</label>
                  <select
                    name="department"
                    value={form.department}
                    onChange={handleChange}
                  >
                    <option value="CSE-DS">CSE-DS</option>
                    <option value="CSE">CSE</option>
                    <option value="IT">IT</option>
                    <option value="ECE">ECE</option>
                  </select>
                </>
              )}

              <label>Email</label>
              <input
                type="email"
                name="email"
                placeholder="Enter email"
                value={form.email}
                onChange={handleChange}
                required
              />

              <label>Password</label>
              <input
                type="password"
                name="password"
                placeholder="Enter password"
                value={form.password}
                onChange={handleChange}
                required
              />

              <button type="submit" className="auth-submit">
                {isLogin ? "Login" : "Register"}
              </button>

            </form>

            {message && (
              <p className="auth-message">{message}</p>
            )}

            <p className="switch-auth">
              {isLogin ? "New student?" : "Already registered?"}
              <button onClick={() => {
                setIsLogin(!isLogin);
                setMessage("");
              }}>
                {isLogin ? "Create Account" : "Login"}
              </button>
            </p>

            <button className="back-btn" onClick={() => {
              setPage("home");
              setMessage("");
            }}>
              Back to Home
            </button>

          </div>
        </section>
      )}

      {/* LOST ITEM FORM */}
      {page === "lost" && (
        <section className="auth-section">
          <div className="auth-card lost-card">

            <h2>Report Lost Item</h2>
            <p className="auth-subtitle">
              Enter details about your missing item.
            </p>

            {message && (
              <p className="auth-message">{message}</p>
            )}

            <form onSubmit={submitLostItem}>
              {renderItemFields(itemForm, handleItemChange)}

              <button
                type="submit"
                className="auth-submit"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Submitting..." : "Submit Lost Item"}
              </button>
            </form>

            <button className="back-btn" onClick={() => {
              setPage("home");
              setMessage("");
            }}>
              Back to Home
            </button>

          </div>
        </section>
      )}

      {/* FOUND ITEMS LIST */}
      {page === "found" && (
        <section className="auth-section">
          <div className="found-container">

            <h2>Available Found Items</h2>

            <p className="auth-subtitle">
              Browse items reported on campus.
            </p>

            <button
              className="auth-submit"
              onClick={openFoundForm}
            >
              + Report Found Item
            </button>

            {message && (
              <p className="auth-message">{message}</p>
            )}

            {isLoading ? (
              <p className="empty-message">Loading found items...</p>
            ) : foundItems.length === 0 ? (
              <p className="empty-message">
                No found items available yet.
              </p>
            ) : (
              <div className="found-grid">
                {foundItems.map((item) => (
                  <div className="found-card" key={item._id}>
                    <h3>{item.itemName}</h3>

                    <p><b>Category:</b> {item.category}</p>
                    <p><b>Brand:</b> {item.brand || "Not specified"}</p>
                    <p><b>Color:</b> {item.color || "Not specified"}</p>
                    <p><b>Location:</b> {item.location}</p>

                    <p>
                      <b>Date Found:</b>{" "}
                      {new Date(item.date).toLocaleDateString()}
                    </p>

                    <span className="available">
                      Available
                    </span>
                  </div>
                ))}
              </div>
            )}

            <button
              className="back-btn"
              onClick={() => setPage("home")}
            >
              Back to Home
            </button>

          </div>
        </section>
      )}

      {/* FOUND ITEM REGISTRATION */}
      {page === "found-form" && (
        <section className="auth-section">
          <div className="auth-card lost-card">

            <h2>Report Found Item</h2>

            <p className="auth-subtitle">
              Enter details about the item you found.
            </p>

            {message && (
              <p className="auth-message">{message}</p>
            )}

            <form onSubmit={submitFoundItem}>
              {renderItemFields(foundForm, handleFoundChange)}

              <button
                type="submit"
                className="auth-submit"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Submitting..." : "Submit Found Item"}
              </button>
            </form>

            <button
              className="back-btn"
              onClick={() => {
                setPage("found");
                setMessage("");
              }}
            >
              Back to Found Items
            </button>

          </div>
        </section>
      )}

    </div>
  );
}

export default App;
