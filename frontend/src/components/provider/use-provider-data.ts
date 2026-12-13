"use client";

import { useCallback, useEffect, useState } from "react";
import type { ApiResponse } from "@/lib/api/axios-instance";

// Loads provider data and keeps the loading, error and paging state in one place.
// `load` must be stable (wrap it in useCallback) because it triggers a reload.
export function useProviderData<T>(load: () => Promise<ApiResponse<T>>) {
  const [data, setData] = useState<T | null>(null);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [version, setVersion] = useState(0);

  const reload = useCallback(() => setVersion((value) => value + 1), []);

  useEffect(() => {
    let active = true;
    load()
      .then((response) => {
        if (!active) return;
        setData(response.data);
        setTotalPages(response.meta?.totalPages || 1);
        setError("");
      })
      .catch((loadError: unknown) => {
        if (active) setError(loadError instanceof Error ? loadError.message : "Unable to load this page");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [load, version]);

  return { data, totalPages, loading, error, reload };
}
