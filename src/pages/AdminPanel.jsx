import { useEffect, useState } from "react";
import axios from "axios";

function AdminPanel() {
  const [password, setPassword] = useState("");
  const [loggedIn, setLoggedIn] = useState(false);

  const [states, setStates] = useState([]);
  const [formData, setFormData] = useState({
    stateId: "",
    partyName: "",
    year: "",
    logo: null,
    pdf: null
  });

  // Load States
  useEffect(() => {
    axios.get("http://localhost:5000/api/states").then((res) => {
      setStates(res.data);
    });
  }, []);

  // Admin Login
  const loginHandler = async () => {
    const res = await axios.post(
      "http://localhost:5000/api/admin/login",
      { password }
    );

    if (res.data.success) setLoggedIn(true);
  };

  // Upload Manifesto
  const uploadHandler = async (e) => {
    e.preventDefault();

    const data = new FormData();
    data.append("stateId", formData.stateId);
    data.append("partyName", formData.partyName);
    data.append("year", formData.year);
    data.append("logo", formData.logo);
    data.append("pdf", formData.pdf);

    await axios.post("http://localhost:5000/api/admin/upload", data);

    alert("✅ Manifesto Uploaded Successfully!");
  };

  return (
    <div className="container">
      <h1>Admin Panel</h1>

      {/* LOGIN */}
      {!loggedIn && (
        <div className="admin-box">
          <h2>Admin Login</h2>

          <input
            type="password"
            placeholder="Enter Admin Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button className="btn" onClick={loginHandler}>
            Login
          </button>
        </div>
      )}

      {/* UPLOAD FORM */}
      {loggedIn && (
        <form className="admin-box" onSubmit={uploadHandler}>
          <h2>Add New Manifesto</h2>

          <select
            onChange={(e) =>
              setFormData({ ...formData, stateId: e.target.value })
            }
          >
            <option value="">Select State</option>
            {states.map((s) => (
              <option key={s._id} value={s._id}>
                {s.name}
              </option>
            ))}
          </select>

          <input
            type="text"
            placeholder="Enter Party Name"
            onChange={(e) =>
              setFormData({ ...formData, partyName: e.target.value })
            }
          />

          <input
            type="text"
            placeholder="Election Year"
            onChange={(e) =>
              setFormData({ ...formData, year: e.target.value })
            }
          />

          <label>Upload Party Logo:</label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) =>
              setFormData({ ...formData, logo: e.target.files[0] })
            }
          />

          <label>Upload Manifesto PDF:</label>
          <input
            type="file"
            accept="application/pdf"
            onChange={(e) =>
              setFormData({ ...formData, pdf: e.target.files[0] })
            }
          />

          <button className="btn">Add Manifesto</button>
        </form>
      )}
    </div>
  );
}

export default AdminPanel;
