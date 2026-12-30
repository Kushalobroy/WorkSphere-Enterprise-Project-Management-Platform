
import { useCallback, useEffect, useState } from "react";
import { reportService } from "../services/reportService";
import type {
  ReportFilters,
  ReportsData,
} from "../types/report.types";

const initialFilters: ReportFilters = {
  period: "LAST_7_DAYS",
  projectId: "ALL",
};

export function useReports() {
  const [filters, setFilters] = useState<ReportFilters>(initialFilters);
  const [data, setData] = useState<ReportsData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchReports = useCallback(async (currentFilters: ReportFilters) => {
    try {
      setError(null);

      const response = await reportService.getReports(currentFilters);
      setData(response);
    } catch (err) {
      console.error("Failed to load reports:", err);
      setError("Unable to load reports. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    let isActive = true;

    const loadReports = async () => {
      try {
        const response = await reportService.getReports(filters);

        if (isActive) {
          setData(response);
          setError(null);
        }
      } catch (err) {
        console.error("Failed to load reports:", err);

        if (isActive) {
          setError("Unable to load reports. Please try again.");
        }
      } finally {
        if (isActive) {
          setIsLoading(false);
        }
      }
    };

    void loadReports();

    return () => {
      isActive = false;
    };
  }, [filters]);

  const updateFilters = (newFilters: ReportFilters) => {
    setIsLoading(true);
    setFilters(newFilters);
  };

  const resetFilters = () => {
    setIsLoading(true);
    setFilters(initialFilters);
  };

  const refreshReports = () => {
    setIsLoading(true);
    void fetchReports(filters);
  };

  return {
    data,
    filters,
    isLoading,
    error,
    updateFilters,
    resetFilters,
    refreshReports,
  };
}
