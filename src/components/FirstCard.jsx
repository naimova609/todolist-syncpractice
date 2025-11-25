import React, { useEffect, useState } from 'react';
import axios from "axios";

const FirstCard = () => {
  const [users, setUsers] = useState([]);
  const api = "http://localhost:3001/users";
  const [names, setName] = useState("");
  const [companies, setCompany] = useState("");
  const [ages, setAges] = useState("");
  const [dialog, setDialog] = useState(false);
  const [editDialog, setEditDialog] = useState(false);
  const [editNames, seteditNames] = useState("");
  const [editCompanies, seteditCompanies] = useState("");
  const [editAges, seteditAges] = useState("");
  const [editStatus, setEditStatus] = useState(false);
  const [newStatus, setNewStatus] = useState(true);
  const [idx, setIdx] = useState(null);

  async function get() {
    try {
      let { data } = await axios.get(api)
    setUsers(data)
    } catch (error) {
      console.log(error);
    }
  }
  useEffect(() => {
    get();
  }, []);
  
  async function del(id) {
    try {
      await axios.delete(`${api}/${id}`)
      get()
    } catch (error) {
      console.log(error);
    }
  }
  async function addUser() {
  try {
    await axios.post(api, {
      name: names,
      age: ages,
      company: companies,
      status: newStatus
    });
    get();
    setDialog(false);
    setName("");
    setAges("");
    setCompany("");
    setNewStatus(true); 
  } catch (error) {
    console.error(error);
  }
}
  async function editUser() {
    try {
      await axios.put(`${api}/${idx}`, {
        name: editNames,
        age: editAges,
        company: editCompanies,
        status: editStatus
      });
      get();
      setEditDialog(false);
    } catch (error) {
      console.error(error);
    }
  }
  async function toggleStatus(user) {
    try {
      await axios.put(`${api}/${user.id}`, {
        ...user,
        status: !user.status
      });
      get();
    } catch (error) {
      console.log(error);
    }
  }
  return (
    <div>
      <button onClick={() => setDialog(!dialog)}>Add User</button>
      {dialog && (
        <div>
          <input type="text" value={names} onChange={(e) => setName(e.target.value)} placeholder='name' />
          <input type="text" value={companies} onChange={(e) => setCompany(e.target.value)} placeholder='company' />
          <input type="text" value={ages} onChange={(e) => setAges(e.target.value)} placeholder='age' />
          <select
  value={newStatus}
  onChange={(e) => setNewStatus(e.target.value === "true")}
  className="border p-1">
  <option value="true">Active</option>
  <option value="false">Inactive</option>
</select>
          <button onClick={addUser}>Add User</button>
        </div>
      )}
      {editDialog && (
        <div>
          <input type="text" value={editNames} onChange={(e) => seteditNames(e.target.value)} placeholder='name' />
          <input type="text" value={editCompanies} onChange={(e) => seteditCompanies(e.target.value)} placeholder='company' />
          <input type="text" value={editAges} onChange={(e) => seteditAges(e.target.value)} placeholder='age' />
          <select 
            value={editStatus}
            onChange={(e) => setEditStatus(e.target.value === "true")}>
            <option value="true">Active</option>
            <option value="false">Inactive</option>
          </select>
          <button onClick={editUser}>Save</button>
        </div>
      )}
      <p className='text-3xl text-center font-bold my-10'>
        Easy table component
      </p>
      <table className="w-[70%] m-auto border border-gray-400">
        <thead className="bg-gray-900">
          <tr>
            <th className="p-2">Image</th>
            <th className="p-2">Name</th>
            <th className="p-2">Company</th>
            <th className="p-2">Age</th>
            <th className="p-2">Status</th>
            <th className="p-2">Action</th>
          </tr>
        </thead>
        <tbody>
          {users.map(user => (
            <tr key={user.id} className="text-center">
              <td className="border-b p-2">
                <img src={user.img} alt="user" className="w-10 h-10 rounded-full m-auto" />
              </td>
              <td className="border-b p-2">{user.name}</td>
              <td className="border-b p-2">{user.company}</td>
              <td className="border-b p-2">{user.age}</td>
              <td className="border-b p-2">
                <span
                  className={`px-3 py-1 rounded text-white ${
                    user.status ? "bg-green-600" : "bg-red-600"
                  }`}
                >
                  {user.status ? "Active" : "Inactive"}
                </span>
              </td>
              <td className="border-b p-2">
                <button
                  className="px-3 py-1 bg-red-600 text-white rounded"
                  onClick={() => del(user.id)}>
                  Delete
                </button>
                <button
                  onClick={() => {
                    setEditDialog(true);
                    seteditCompanies(user.company);
                    seteditNames(user.name);
                    seteditAges(user.age);
                    setEditStatus(user.status);
                    setIdx(user.id);
                  }}
                  className="ml-2 px-3 py-1 bg-blue-600 text-white rounded">
                  Edit
                </button>
                <br /><br />
                <input
                  type="checkbox"
                  checked={user.status}
                  onChange={() => toggleStatus(user)}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default FirstCard;