import React, { useEffect, useState } from "react";
import "./index.css";

function ContactList() {
  const [contacts, setContacts] = useState([]);
  const [editId, setEditId] = useState(null);
  const [editForm, setEditForm] = useState({});

  const fetchContacts = async () => {
    const res = await fetch("http://localhost:5000/contacts");
    const data = await res.json();
    setContacts(data);
  };

  useEffect(() => {
    fetchContacts();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this contact?")) return;
    await fetch(`http://localhost:5000/contact/${id}`, { method: "DELETE" });
    fetchContacts();
  };

  const handleEdit = (contact) => {
    setEditId(contact.id);
    setEditForm({ ...contact });
  };

  const handleChange = (e) => setEditForm({ ...editForm, [e.target.name]: e.target.value });

  const handleSave = async (id) => {
    await fetch(`http://localhost:5000/contact/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(editForm)
    });
    setEditId(null);
    fetchContacts();
  };

  const handleCancel = () => setEditId(null);

  return (
    <div className="contact-manager">
      <h2>All Contacts</h2>
      <table>
        <thead>
          <tr>
            <th>First Name</th><th>Last Name</th><th>Email</th><th>Phone</th>
            <th>Address</th><th>District</th><th>State</th><th>Country</th>
            <th>Nationality</th><th>Gender</th><th>Zip</th><th>DOB</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {contacts.map(c => (
            <tr key={c.id}>
              {editId === c.id ? (
                <>
                  <td><input name="firstName" value={editForm.firstName} onChange={handleChange} /></td>
                  <td><input name="lastName" value={editForm.lastName} onChange={handleChange} /></td>
                  <td><input name="email" value={editForm.email} onChange={handleChange} /></td>
                  <td><input name="phone" value={editForm.phone} onChange={handleChange} /></td>
                  <td><input name="address" value={editForm.address} onChange={handleChange} /></td>
                  <td><input name="district" value={editForm.district} onChange={handleChange} /></td>
                  <td><input name="state" value={editForm.state} onChange={handleChange} /></td>
                  <td><input name="country" value={editForm.country} onChange={handleChange} /></td>
                   <td><input name="nationality" value={editForm.nationality} onChange={handleChange} /></td>
                  <td>
                    <select name="gender" value={editForm.gender} onChange={handleChange}>
                      <option>Male</option>
                      <option>Female</option>
                      <option>Other</option>
                    </select>
                  </td>
                  <td><input name="zip" value={editForm.zip} onChange={handleChange} /></td>
                  <td><input type="date" name="dob" value={editForm.dob} onChange={handleChange} /></td>
                  <td>
                    <button className="save-btn" onClick={() => handleSave(c.id)}>Save</button>
                    <button className="cancel-btn" onClick={handleCancel}>Cancel</button>
                  </td>
                </>
              ) : (
                <>
                  <td>{c.firstName}</td>
                  <td>{c.lastName}</td>
                  <td>{c.email}</td>
                  <td>{c.phone}</td>
                  <td>{c.address}</td>
                  <td>{c.district}</td>
                  <td>{c.state}</td>
                  <td>{c.country}</td>
                  <td>{c.nationality}</td>
                  <td>{c.gender}</td>
                  <td>{c.zip}</td>
                  <td>{c.dob}</td>
                  <td>
                    <button className="edit-btn" onClick={() => handleEdit(c)}>Edit</button>
                    <button className="delete-btn" onClick={() => handleDelete(c.id)}>Delete</button>
                  </td>
                </>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ContactList;
