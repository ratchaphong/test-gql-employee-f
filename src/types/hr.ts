export type Employee = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  department?: { id: string; name: string } | null;
  departmentId?: string; // สำหรับ input
  createdAt?: string;
  updatedAt?: string;
};

export type Department = {
  id: string;
  name: string;
  employees?: Employee[];
  createdAt?: string;
  updatedAt?: string;
};

export type HRState = {
  departments: Department[];
  employees: Employee[];
  loading: boolean;
  message: string | null;
  error: string | null;
};

export interface EmployeeFormsProp {
  createEmp: (input: {
    firstName: string;
    lastName: string;
    email: string;
    departmentId: string;
  }) => Promise<void>;
  updateEmp: (input: {
    id: string;
    firstName?: string | null;
    lastName?: string | null;
    email?: string | null;
    departmentId?: string | null;
  }) => Promise<void>;
  removeEmp: (id: string) => Promise<void>;
  loading: boolean;
}

export interface DepartmentFormsProps {
  createDept: (name: string) => Promise<void>;
  updateDept: (id: string, name?: string | null) => Promise<void>;
  removeDept: (id: string) => Promise<void>;
  readDept: (id: string) => Promise<Department | null>;
  loading: boolean;
}
