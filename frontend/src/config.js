const base = process.env.REACT_APP_API_URL || "http://localhost:8000";
export const API_URL = base.endsWith("/") ? base.slice(0, -1) : base;
