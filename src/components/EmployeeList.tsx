"use client";

import { Employee } from "@/types/hr";

export default function EmployeeList({ employees }: { employees: Employee[] }) {
  return (
    <div className="card">
      <h3 className="card-title">Employees</h3>
      <ul className="v-stack">
        {employees.map((e: Employee) => (
          <li key={e.id} className="item">
            <div className="font-medium">
              {e.firstName} {e.lastName}
            </div>
            <div className="text-xs text-gray-500">
              {e.email} - {e.id}
            </div>
            {e.department && (
              <div className="text-sm mt-1">Dept: {e.department.name}</div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
