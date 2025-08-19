"use client";

import { useHr } from "@/hooks/useHr";
import DepartmentForms from "@/components/DepartmentForms";
import EmployeeForms from "@/components/EmployeeForms";
import DepartmentList from "@/components/DepartmentList";
import EmployeeList from "@/components/EmployeeList";

export default function Page() {
  const {
    loading,
    error,
    message,
    employees,
    departments,
    refresh,
    createEmp,
    updateEmp,
    removeEmp,
    createDept,
    updateDept,
    removeDept,
    readDept,
  } = useHr();

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-bold">HR Admin Playground</h1>
        <p className="text-gray-600">
          Next.js + Axios → GraphQL (Nest) • TailwindCSS
        </p>
      </header>

      {(message || error) && (
        <div
          className={`rounded-2xl border p-4 ${
            error ? "border-red-300 bg-red-50" : "border-green-300 bg-green-50"
          }`}
        >
          <p
            className={
              error ? "text-red-800 whitespace-pre-wrap" : "text-green-800"
            }
          >
            {error || message}
          </p>
        </div>
      )}

      <section className="grid-two">
        <DepartmentForms
          createDept={createDept}
          updateDept={updateDept}
          removeDept={removeDept}
          readDept={readDept}
          loading={loading}
        />
        <EmployeeForms
          createEmp={createEmp}
          updateEmp={updateEmp}
          removeEmp={removeEmp}
          loading={loading}
        />
      </section>

      <section className="grid-two">
        <DepartmentList departments={departments} />
        <EmployeeList employees={employees} />
      </section>

      <div>
        <button className="btn" onClick={refresh} disabled={loading}>
          Reload
        </button>
      </div>
    </div>
  );
}
