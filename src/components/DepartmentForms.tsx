"use client";

import { useState } from "react";
import { Department, DepartmentFormsProps } from "@/types/hr";
import "./DepartmentForms.css";

export default function DepartmentForms({
  createDept,
  updateDept,
  removeDept,
  readDept,
  loading,
}: DepartmentFormsProps) {
  // create
  const [name, setName] = useState("");

  // update
  const [uId, setUId] = useState("");
  const [uName, setUName] = useState("");

  // remove
  const [rId, setRId] = useState("");

  // read
  const [qId, setQId] = useState("");
  const [one, setOne] = useState<Department | null>(null);

  return (
    <div className="grid-two">
      {/* Create */}
      <div className="card">
        <h3 className="card-title">Create Department</h3>
        <div className="v-stack">
          <input
            className="input"
            placeholder="Engineering"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <button
            className="btn btn-primary"
            onClick={() => name && createDept(name).then(() => setName(""))}
            disabled={!name || loading}
          >
            Create
          </button>
        </div>
      </div>

      {/* Update */}
      <div className="card">
        <h3 className="card-title">Update Department</h3>
        <div className="v-stack">
          <input
            className="input"
            placeholder="Department ID"
            value={uId}
            onChange={(e) => setUId(e.target.value)}
          />
          <input
            className="input"
            placeholder="New name"
            value={uName}
            onChange={(e) => setUName(e.target.value)}
          />
          <button
            className="btn btn-primary"
            onClick={() => uId && updateDept(uId, uName || null)}
            disabled={!uId || loading}
          >
            Update
          </button>
        </div>
      </div>

      {/* Remove */}
      <div className="card">
        <h3 className="card-title">Remove Department</h3>
        <div className="v-stack">
          <input
            className="input"
            placeholder="Department ID"
            value={rId}
            onChange={(e) => setRId(e.target.value)}
          />
          <button
            className="btn"
            onClick={() => rId && removeDept(rId).then(() => setRId(""))}
            disabled={!rId || loading}
          >
            Remove
          </button>
        </div>
      </div>

      {/* Read one */}
      <div className="card">
        <h3 className="card-title">Read Department</h3>
        <div className="v-stack">
          <input
            className="input"
            placeholder="Department ID"
            value={qId}
            onChange={(e) => setQId(e.target.value)}
          />
          <button
            className="btn"
            onClick={async () => {
              if (!qId) return;
              const d = await readDept(qId);
              setOne(d);
            }}
          >
            Fetch
          </button>
          {one && (
            <div className="read-one-box">
              <div>
                <b>ID:</b> {one.id}
              </div>
              <div>
                <b>Name:</b> {one.name}
              </div>
              <div>
                <b>Created:</b>{" "}
                {one.createdAt ? new Date(one.createdAt).toLocaleString() : "-"}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
