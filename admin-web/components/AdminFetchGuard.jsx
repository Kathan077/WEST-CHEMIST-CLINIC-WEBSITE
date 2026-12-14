"use client";

import { useEffect } from "react";
import { API_URL } from "@/config";

/**
 * Ensures all admin-web API requests include the stored admin JWT Bearer token
 * and redirects to the login page if the backend rejects an expired/invalid token.
 */
export default function AdminFetchGuard() {
  useEffect(() => {
    if (typeof window === "undefined" || window.__wccAdminFetchWrapped) return;
    window.__wccAdminFetchWrapped = true;

    const originalFetch = window.fetch.bind(window);
    window.fetch = async (input, init = {}) => {
      const url = typeof input === "string" ? input : input?.url || "";
      const isApiCall = url.startsWith(API_URL) || url.includes("/api/");

      if (!isApiCall) {
        return originalFetch(input, init);
      }

      const token = localStorage.getItem("adminToken");
      const headers = new Headers(init.headers || (typeof input !== "string" && input?.headers) || undefined);

      if (token && !headers.has("Authorization") && !url.includes("/api/admin/login")) {
        headers.set("Authorization", `Bearer ${token}`);
      }

      const response = await originalFetch(input, { ...init, headers });

      if (response.status === 401 && !url.includes("/api/admin/login")) {
        localStorage.removeItem("adminToken");
        localStorage.removeItem("adminUser");
        if (!window.location.pathname.endsWith("/admin") && window.location.pathname !== "/") {
          window.location.replace("/admin");
        }
      }

      return response;
    };
  }, []);

  return null;
}

