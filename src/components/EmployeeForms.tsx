"use client";

import { EmployeeFormsProp } from "@/types/hr";
import { useState } from "react";

export default function EmployeeForms({
  createEmp,
  updateEmp,
  removeEmp,
  loading,
}: EmployeeFormsProp) {
  const [c, setC] = useState({
    firstName: "",
    lastName: "",
    email: "",
    departmentId: "",
  });
  const [u, setU] = useState({
    id: "",
    firstName: "",
    lastName: "",
    email: "",
    departmentId: "",
  });
  const [rId, setRId] = useState("");

  return (
    <div className="grid-two">
      {/* Create */}
      <div className="card">
        <h3 className="card-title">Create Employee</h3>
        <div className="v-stack">
          <div className="grid grid-cols-2 gap-3">
            <input
              className="input"
              placeholder="First name"
              value={c.firstName}
              onChange={(e) => setC({ ...c, firstName: e.target.value })}
            />
            <input
              className="input"
              placeholder="Last name"
              value={c.lastName}
              onChange={(e) => setC({ ...c, lastName: e.target.value })}
            />
            <input
              className="input"
              placeholder="Email"
              value={c.email}
              onChange={(e) => setC({ ...c, email: e.target.value })}
            />
            <input
              className="input"
              placeholder="Department ID"
              value={c.departmentId}
              onChange={(e) => setC({ ...c, departmentId: e.target.value })}
            />
          </div>
          <button
            className="btn btn-primary"
            onClick={() =>
              createEmp(c).then(() =>
                setC({
                  firstName: "",
                  lastName: "",
                  email: "",
                  departmentId: "",
                })
              )
            }
            disabled={loading}
          >
            Create
          </button>
        </div>
      </div>

      {/* Update */}
      <div className="card">
        <h3 className="card-title">Update Employee</h3>
        <div className="v-stack">
          <div className="grid grid-cols-2 gap-3">
            <input
              className="input"
              placeholder="Employee ID"
              value={u.id}
              onChange={(e) => setU({ ...u, id: e.target.value })}
            />
            <input
              className="input"
              placeholder="Email (optional)"
              value={u.email}
              onChange={(e) => setU({ ...u, email: e.target.value })}
            />
            <input
              className="input"
              placeholder="First name"
              value={u.firstName}
              onChange={(e) => setU({ ...u, firstName: e.target.value })}
            />
            <input
              className="input"
              placeholder="Last name"
              value={u.lastName}
              onChange={(e) => setU({ ...u, lastName: e.target.value })}
            />
            <input
              className="input"
              placeholder="Department ID"
              value={u.departmentId}
              onChange={(e) => setU({ ...u, departmentId: e.target.value })}
            />
          </div>
          <button
            className="btn btn-primary"
            onClick={() =>
              u.id &&
              updateEmp({
                id: u.id,
                firstName: u.firstName || null,
                lastName: u.lastName || null,
                email: u.email || null,
                departmentId: u.departmentId || null,
              })
            }
            disabled={!u.id || loading}
          >
            Update
          </button>
        </div>
      </div>

      {/* Remove */}
      <div className="card">
        <h3 className="card-title">Remove Employee</h3>
        <div className="v-stack">
          <input
            className="input"
            placeholder="Employee ID"
            value={rId}
            onChange={(e) => setRId(e.target.value)}
          />
          <button
            className="btn"
            onClick={() => rId && removeEmp(rId).then(() => setRId(""))}
            disabled={!rId || loading}
          >
            Remove
          </button>
        </div>
      </div>
    </div>
  );
}
