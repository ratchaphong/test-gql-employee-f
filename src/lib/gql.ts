import { http } from "./axiosClient";

export async function gql<T>(
  query: string,
  variables?: Record<string, unknown>
): Promise<T> {
  const res = await http.post("", { query, variables });
  if (res.data?.errors) {
    throw new Error(JSON.stringify(res.data.errors, null, 2));
  }
  return res.data.data as T;
}
