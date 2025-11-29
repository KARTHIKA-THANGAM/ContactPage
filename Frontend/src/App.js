import React from "react";
import { BrowserRouter as Router, Routes, Route, NavLink } from "react-router-dom";
import { BiSolidContact } from "react-icons/bi";
import ContactForm from "./components/ContactForm";
import ContactList from "./components/ContactList";
import "./App.css";

function App() {
  return (
    <Router>
      <nav className="navbar">
        <div className="logo-container">
            <BiSolidContact font-size="30px"/>
            <h1>Contact App</h1>
        </div>
        <div className="nav-links">
          <NavLink to="/" className={({isActive}) => isActive ? "active" : ""}>Add Contact</NavLink>
          <NavLink to="/contacts" className={({isActive}) => isActive ? "active" : ""}>View Contacts</NavLink>
        </div>
      </nav>

      <div className="page-container">
        <Routes>
          <Route path="/" element={<ContactForm />} />
          <Route path="/contacts" element={<ContactList />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
