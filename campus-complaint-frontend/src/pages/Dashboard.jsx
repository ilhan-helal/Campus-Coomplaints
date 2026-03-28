import { useState, useEffect } from "react";
import API from "../api";

function Dashboard() {
  const user = JSON.parse(localStorage.getItem("user"));

  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "drainage",
    location: "",
    priority: "medium",
  });

  const [complaints, setComplaints] = useState([]);

  // handle input
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // create complaint
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.post("/complaints", {
        ...form,
        userId: user._id,
      });

      alert("Complaint submitted");
      fetchComplaints();
    } catch (error) {
      alert("Error submitting complaint");
    }
  };

  // fetch complaints
  const fetchComplaints = async () => {
    try {
      const url =
        user.role === "admin" ? "/complaints" : "/complaints/my";

      const res = await API.get(url + `?userId=${user._id}`);

      setComplaints(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchComplaints();
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">
        Welcome {user.name} ({user.role})
      </h1>

      {/* Student Form */}
      {user.role === "student" && (
        <form
          onSubmit={handleSubmit}
          className="bg-white p-4 rounded shadow mb-6"
        >
          <h2 className="font-bold mb-2">Create Complaint</h2>

          <input
            name="title"
            placeholder="Title"
            className="w-full border p-2 mb-2"
            onChange={handleChange}
          />

          <input
            name="description"
            placeholder="Description"
            className="w-full border p-2 mb-2"
            onChange={handleChange}
          />

          <input
            name="location"
            placeholder="Location"
            className="w-full border p-2 mb-2"
            onChange={handleChange}
          />

          <select
            name="category"
            className="w-full border p-2 mb-2"
            onChange={handleChange}
          >
            <option value="drainage">Drainage</option>
            <option value="fight">Fight</option>
            <option value="electricity">Electricity</option>
            <option value="other">Other</option>
          </select>

          <button className="bg-blue-500 text-white px-4 py-2">
            Submit
          </button>
        </form>
      )}

      {/* Complaints List */}
      <div>
        <h2 className="font-bold mb-2">Complaints</h2>

        {complaints.map((c) => (
          <div
            key={c._id}
            className="border p-3 mb-2 rounded bg-gray-50"
          >
            <h3 className="font-bold">{c.title}</h3>
            <p>{c.description}</p>
            <p>📍 {c.location}</p>
            <p>Status: {c.status}</p>

            {/* Admin Actions */}
            {user.role === "admin" && (
              <button
                onClick={async () => {
                  await API.put(
                    `/complaints/${c._id}`,
                    {
                      status: "resolved",
                      userId: user._id,
                    }
                  );
                  fetchComplaints();
                }}
                className="bg-green-500 text-white px-2 py-1 mt-2"
              >
                Mark Resolved
              </button>
            )}

            {/* Student Rating */}
            {user.role === "student" && c.status === "resolved" && (
              <button
                onClick={async () => {
                  await API.put(
                    `/complaints/${c._id}/rate`,
                    {
                      rating: 5,
                      feedback: "Good",
                      userId: user._id,
                    }
                  );
                  fetchComplaints();
                }}
                className="bg-yellow-500 text-white px-2 py-1 mt-2"
              >
                Rate ⭐
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Dashboard;