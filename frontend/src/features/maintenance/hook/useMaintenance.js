import { useState, useCallback } from 'react';
import {
  getMaintenanceLogsApi,
  createMaintenanceLogApi,
  updateMaintenanceLogApi,
  deleteMaintenanceLogApi
} from '../services/maintenance.api.js';
import { toast } from 'react-toastify';

export function useMaintenance() {
  const [maintenanceLogs, setMaintenanceLogs] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchMaintenanceLogs = useCallback(async () => {
    try {
      setLoading(true);
      const data = await getMaintenanceLogsApi();
      setMaintenanceLogs(data || []);
    } catch (err) {
      toast.error('Failed to load maintenance logs');
    } finally {
      setLoading(false);
    }
  }, []);

  const createMaintenanceLog = useCallback(async (logData) => {
    try {
      setLoading(true);
      const newLog = await createMaintenanceLogApi(logData);
      setMaintenanceLogs((prev) => [newLog, ...prev]);
      toast.success('Service record logged successfully');
      return newLog;
    } catch (err) {
      const errorMsg = err.response?.data?.message || 'Failed to log service record';
      toast.error(errorMsg);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const updateMaintenanceLog = useCallback(async (id, logData) => {
    try {
      setLoading(true);
      const updated = await updateMaintenanceLogApi(id, logData);
      setMaintenanceLogs((prev) => prev.map((l) => (l.maintenance_id === id ? updated : l)));
      toast.success('Service log updated successfully');
      return updated;
    } catch (err) {
      const errorMsg = err.response?.data?.message || 'Failed to update service log';
      toast.error(errorMsg);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const deleteMaintenanceLog = useCallback(async (id) => {
    try {
      setLoading(true);
      await deleteMaintenanceLogApi(id);
      setMaintenanceLogs((prev) => prev.filter((l) => l.maintenance_id !== id));
      toast.success('Service record deleted');
    } catch (err) {
      toast.error('Failed to delete service record');
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    maintenanceLogs,
    loading,
    fetchMaintenanceLogs,
    createMaintenanceLog,
    updateMaintenanceLog,
    deleteMaintenanceLog,
  };
}

export default useMaintenance;
