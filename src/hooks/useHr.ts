"use client";

import { useCallback, useEffect, useState } from "react";
import { HRState } from "@/types/hr";
import { hrService } from "@/services/hr.service";

export function useHr() {
  const [state, setState] = useState<HRState>({
    departments: [],
    employees: [],
    loading: false,
    message: null,
    error: null,
  });
  const set = (u: Partial<HRState>) => setState((s) => ({ ...s, ...u }));

  const errorToMessage = (e: unknown): string =>
    e instanceof Error ? e.message : "Unknown error";

  const refresh = useCallback(async () => {
    set({ loading: true, error: null, message: null });
    try {
      const [deps, emps] = await Promise.all([
        hrService.listDepartments(),
        hrService.listEmployees(),
      ]);
      set({ departments: deps, employees: emps });
    } catch (e: unknown) {
      set({ error: errorToMessage(e) });
    } finally {
      set({ loading: false });
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  // actions: departments
  const createDept = async (name: string) => {
    set({ loading: true, error: null, message: null });
    try {
      await hrService.createDepartment(name);
      set({ message: "สร้าง Department สำเร็จ" });
      await refresh();
    } catch (e: unknown) {
      set({ error: errorToMessage(e) });
    } finally {
      set({ loading: false });
    }
  };
  const updateDept = async (id: string, name?: string | null) => {
    set({ loading: true, error: null, message: null });
    try {
      await hrService.updateDepartment(id, name);
      set({ message: "อัปเดต Department สำเร็จ" });
      await refresh();
    } catch (e: unknown) {
      set({ error: errorToMessage(e) });
    } finally {
      set({ loading: false });
    }
  };
  const removeDept = async (id: string) => {
    set({ loading: true, error: null, message: null });
    try {
      await hrService.removeDepartment(id);
      set({ message: "ลบ Department สำเร็จ" });
      await refresh();
    } catch (e: unknown) {
      set({ error: errorToMessage(e) });
    } finally {
      set({ loading: false });
    }
  };
  const readDept = async (id: string) => hrService.getDepartment(id);

  // actions: employees
  const createEmp = async (input: {
    firstName: string;
    lastName: string;
    email: string;
    departmentId: string;
  }) => {
    set({ loading: true, error: null, message: null });
    try {
      await hrService.createEmployee(input);
      set({ message: "สร้าง Employee สำเร็จ" });
      await refresh();
    } catch (e: unknown) {
      set({ error: errorToMessage(e) });
    } finally {
      set({ loading: false });
    }
  };
  const updateEmp = async (input: {
    id: string;
    firstName?: string | null;
    lastName?: string | null;
    email?: string | null;
    departmentId?: string | null;
  }) => {
    set({ loading: true, error: null, message: null });
    try {
      await hrService.updateEmployee(input);
      set({ message: "อัปเดต Employee สำเร็จ" });
      await refresh();
    } catch (e: unknown) {
      set({ error: errorToMessage(e) });
    } finally {
      set({ loading: false });
    }
  };
  const removeEmp = async (id: string) => {
    set({ loading: true, error: null, message: null });
    try {
      await hrService.removeEmployee(id);
      set({ message: "ลบ Employee สำเร็จ" });
      await refresh();
    } catch (e: unknown) {
      set({ error: errorToMessage(e) });
    } finally {
      set({ loading: false });
    }
  };

  return {
    ...state,
    refresh,
    createDept,
    updateDept,
    removeDept,
    readDept,
    createEmp,
    updateEmp,
    removeEmp,
  };
}
