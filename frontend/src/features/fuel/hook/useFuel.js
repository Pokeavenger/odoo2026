import { useState, useCallback } from 'react';
import {
  getFuelLogsApi,
  createFuelLogApi,
  updateFuelLogApi,
  deleteFuelLogApi
} from '../services/fuel.api.js';
import { toast } from 'react-toastify';

export function useFuel() {
  const [fuelLogs, setFuelLogs] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchFuelLogs = useCallback(async () => {
    try {
      setLoading(true);
      const data = await getFuelLogsApi();
      setFuelLogs(data || []);
    } catch (err) {
      toast.error('Failed to load fuel logs');
    } finally {
      setLoading(false);
    }
  }, []);

  const createFuelLog = useCallback(async (logData) => {
    try {
      setLoading(true);
      const newLog = await createFuelLogApi(logData);
      setFuelLogs((prev) => [newLog, ...prev]);
      toast.success('Fuel usage logged successfully');
      return newLog;
    } catch (err) {
      const errorMsg = err.response?.data?.message || 'Failed to log fuel usage';
      toast.error(errorMsg);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const updateFuelLog = useCallback(async (id, logData) => {
    try {
      setLoading(true);
      const updated = await updateFuelLogApi(id, logData);
      setFuelLogs((prev) => prev.map((l) => (l.fuel_id === id ? updated : l)));
      toast.success('Fuel log updated successfully');
      return updated;
    } catch (err) {
      const errorMsg = err.response?.data?.message || 'Failed to update fuel log';
      toast.error(errorMsg);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const deleteFuelLog = useCallback(async (id) => {
    try {
      setLoading(true);
      await deleteFuelLogApi(id);
      setFuelLogs((prev) => prev.filter((l) => l.fuel_id !== id));
      toast.success('Fuel record deleted');
    } catch (err) {
      toast.error('Failed to delete fuel record');
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    fuelLogs,
    loading,
    fetchFuelLogs,
    createFuelLog,
    updateFuelLog,
    deleteFuelLog,
  };
}

export default useFuel;
