import { gql } from "@/lib/gql";
import { Department, Employee } from "@/types/hr";

const Q = {
  // Query
  DEPARTMENTS: /* GraphQL */ `
    query {
      departments {
        id
        name
        createdAt
        employees {
          id
          firstName
          lastName
          email
        }
      }
    }
  `,
  EMPLOYEES: /* GraphQL */ `
    query {
      employees {
        id
        firstName
        lastName
        email
        department {
          id
          name
        }
      }
    }
  `,
  DEPARTMENT_ONE: /* GraphQL */ `
    query ($id: String!) {
      department(id: $id) {
        id
        name
        createdAt
        updatedAt
      }
    }
  `,
  // Mutations
  CREATE_DEPT: /* GraphQL */ `
    mutation ($name: String!) {
      createDepartment(input: { name: $name }) {
        id
        name
      }
    }
  `,
  UPDATE_DEPT: /* GraphQL */ `
    mutation ($id: ID!, $name: String) {
      updateDepartment(input: { id: $id, name: $name }) {
        id
        name
      }
    }
  `,
  REMOVE_DEPT: /* GraphQL */ `
    mutation ($id: String!) {
      removeDepartment(id: $id) {
        id
        name
      }
    }
  `,
  CREATE_EMP: /* GraphQL */ `
    mutation (
      $firstName: String!
      $lastName: String!
      $email: String!
      $departmentId: String!
    ) {
      createEmployee(
        input: {
          firstName: $firstName
          lastName: $lastName
          email: $email
          departmentId: $departmentId
        }
      ) {
        id
        firstName
        lastName
        email
        department {
          id
          name
        }
      }
    }
  `,
  UPDATE_EMP: /* GraphQL */ `
    mutation (
      $id: ID!
      $firstName: String
      $lastName: String
      $email: String
      $departmentId: String
    ) {
      updateEmployee(
        input: {
          id: $id
          firstName: $firstName
          lastName: $lastName
          email: $email
          departmentId: $departmentId
        }
      ) {
        id
        firstName
        lastName
        email
        department {
          id
          name
        }
      }
    }
  `,
  REMOVE_EMP: /* GraphQL */ `
    mutation ($id: String!) {
      removeEmployee(id: $id) {
        id
        firstName
        lastName
      }
    }
  `,
};

export const hrService = {
  async listDepartments(): Promise<Department[]> {
    const d = await gql<{ departments: Department[] }>(Q.DEPARTMENTS);
    return d.departments;
  },
  async listEmployees(): Promise<Employee[]> {
    const e = await gql<{ employees: Employee[] }>(Q.EMPLOYEES);
    return e.employees;
  },
  async getDepartment(id: string): Promise<Department | null> {
    const r = await gql<{ department: Department | null }>(Q.DEPARTMENT_ONE, {
      id,
    });
    return r.department ?? null;
  },
  async createDepartment(name: string) {
    return gql<{ createDepartment: Department }>(Q.CREATE_DEPT, { name });
  },
  async updateDepartment(id: string, name?: string | null) {
    return gql<{ updateDepartment: Department }>(Q.UPDATE_DEPT, { id, name });
  },
  async removeDepartment(id: string) {
    return gql<{ removeDepartment: Department }>(Q.REMOVE_DEPT, { id });
  },
  async createEmployee(input: {
    firstName: string;
    lastName: string;
    email: string;
    departmentId: string;
  }) {
    return gql<{ createEmployee: Employee }>(Q.CREATE_EMP, input);
  },
  async updateEmployee(input: {
    id: string;
    firstName?: string | null;
    lastName?: string | null;
    email?: string | null;
    departmentId?: string | null;
  }) {
    return gql<{ updateEmployee: Employee }>(Q.UPDATE_EMP, input);
  },
  async removeEmployee(id: string) {
    return gql<{ removeEmployee: Employee }>(Q.REMOVE_EMP, { id });
  },
};
