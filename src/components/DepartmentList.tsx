"use client";

import { Department, Employee } from "@/types/hr";

export default function DepartmentList({
  departments,
}: {
  departments: Department[];
}) {
  return (
    <div className="card">
      <h3 className="card-title">Departments</h3>
      <ul className="v-stack">
        {departments.map((d: Department) => (
          <li key={d.id} className="item">
            <div className="font-medium">{d.name}</div>
            <div className="text-xs text-gray-500">{d.id}</div>
            <div className="mt-2 text-sm">
              <b>Employees:</b>
              <ul className="list-item">
                {d.employees?.length ? (
                  d.employees.map((e: Employee) => (
                    <li key={e.id}>
                      {e.firstName} {e.lastName} — {e.email}
                    </li>
                  ))
                ) : (
                  <li className="empty">No employees</li>
                )}
              </ul>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
