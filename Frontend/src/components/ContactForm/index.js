import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./index.css";

function ContactForm() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    firstName: "", lastName: "", email: "", phone: "", address: "",
    district: "", state: "", country: "",nationality: "", gender: "", zip: "", dob: ""
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!/\S+@\S+\.\S+/.test(form.email)) return alert("Invalid Email!");
    if (!/^\d{10}$/.test(form.phone)) return alert("Phone must be 10 digits!");
    if (!/^\d{5,6}$/.test(form.zip)) return alert("Zip must be 5 or 6 digits!");

    const res = await fetch("http://localhost:5000/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    const data = await res.json();
    alert(data.message);

    navigate("/contacts");
  };

  return (
    <div className="contact-form">
      <h2 className="form-title">Contact Form</h2>

      <form className="form-container" onSubmit={handleSubmit}>
        
        {/* First Name */}
        <div className="form-group">
          <label htmlFor="firstName">First Name</label>
          <input
            id="firstName"
            name="firstName"
            value={form.firstName}
            onChange={handleChange}
            placeholder="Enter Your First Name"
            required
          />
        </div>

        {/* Last Name */}
        <div className="form-group">
          <label htmlFor="lastName">Last Name</label>
          <input
            id="lastName"
            name="lastName"
            value={form.lastName}
            onChange={handleChange}
            placeholder="Enter Your Last Name"
            required
          />
        </div>

        {/* Email */}
        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Enter Your Email"
            required
          />
        </div>

        {/* Phone */}
        <div className="form-group">
          <label htmlFor="phone">Phone Number</label>
          <input
            id="phone"
            name="phone"
            placeholder="Phone (10 digits)"
            value={form.phone}
            onChange={handleChange}
            required
          />
        </div>

        {/* Address */}
        <div className="form-group">
          <label htmlFor="address">Address</label>
          <input
            id="address"
            name="address"
            value={form.address}
            onChange={handleChange}
            placeholder="Enter Your Address"
            required
          />
        </div>

        {/* District */}
        <div className="form-group">
          <label htmlFor="district">District</label>
          <input
            id="district"
            name="district"
            value={form.district}
            onChange={handleChange}
            placeholder="Enter Your District"
            required
          />
        </div>

        {/* State */}
        <div className="form-group">
          <label htmlFor="state">State</label>
          <select
            id="state"
            name="state"
            value={form.state}
            onChange={handleChange}
            required
          >
            <option value="">Select State</option>
            <option>Tamil Nadu</option>
            <option>Kerala</option>
            <option>Karnataka</option>
          </select>
        </div>

        {/* Country */}
        <div className="form-group">
          <label htmlFor="country">Country</label>
          <select
            id="country"
            name="country"
            value={form.country}
            onChange={handleChange}
            required
          >
            <option value="">Select Country</option>
            <option>India</option>
            <option>USA</option>
            <option>UK</option>
          </select>
        </div>

          {/* Nationality */}
        <div className="form-group">
          <label htmlFor="nationality">Nationality</label>
          <input
            id="nationality"
            name="nationality"
            value={form.nationality}
            onChange={handleChange}
            placeholder="Enter Your Nationality"
            required
          />
        </div>

        {/* Gender Heading */}
        <div className="form-group-full">
          <label className="gender-title">Gender</label>
        </div>

        {/* Gender Options */}
        <div className="gender-group">
          <label>
            <input
              type="radio"
              name="gender"
              value="Male"
              checked={form.gender === "Male"}
              onChange={handleChange}
              required
            />
            Male
          </label>

          <label>
            <input
              type="radio"
              name="gender"
              value="Female"
              checked={form.gender === "Female"}
              onChange={handleChange}
            />
            Female
          </label>

          <label>
            <input
              type="radio"
              name="gender"
              value="Other"
              checked={form.gender === "Other"}
              onChange={handleChange}
            />
            Other
          </label>
        </div>
        <div className="form-group">
          <label htmlFor="zip">ZIP Code</label>
          <input
            id="zip"
            name="zip"
            value={form.zip}
            onChange={handleChange}
            placeholder="Enter Your Zip Code"
            required
          />
        </div>


        <div className="form-group">
          <label htmlFor="dob">Date of Birth</label>
          <input
            id="dob"
            type="date"
            name="dob"
            value={form.dob}
            onChange={handleChange}
            required
          />
        </div>

        <button className="submit-btn" type="submit">
          Submit
        </button>
      </form>
    </div>
  );
}

export default ContactForm;
