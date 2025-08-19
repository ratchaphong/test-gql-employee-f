import axios from "axios";

export const http = axios.create({
  baseURL: process.env.NEXT_PUBLIC_GRAPHQL_ENDPOINT,
  headers: { "content-type": "application/json" },
});
