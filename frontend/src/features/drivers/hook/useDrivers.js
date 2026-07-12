import { useState, useCallback } from 'react';
import {
  getDriversApi,
  createDriverApi,
  updateDriverApi,
  deleteDriverApi
} from '../services/drivers.api.js';
import { toast } from 'react-toastify';

export function useDrivers() {
  const [drivers, setDrivers] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchDrivers = useCallback(async () => {
    try {
      setLoading(true);
      const data = await getDriversApi();
      setDrivers(data || []);
    } catch (err) {
      toast.error('Failed to load company drivers');
    } finally {
      setLoading(false);
    }
  }, []);

  const createDriver = useCallback(async (driverData) => {
    try {
      setLoading(true);
      const newDriver = await createDriverApi(driverData);
      setDrivers((prev) => [newDriver, ...prev]);
      toast.success('Driver registered successfully');
      return newDriver;
    } catch (err) {
      const errorMsg = err.response?.data?.message || 'Failed to add driver';
      toast.error(errorMsg);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const updateDriver = useCallback(async (id, driverData) => {
    try {
      setLoading(true);
      const updated = await updateDriverApi(id, driverData);
      setDrivers((prev) => prev.map((d) => (d.driver_id === id ? updated : d)));
      toast.success('Driver profile updated successfully');
      return updated;
    } catch (err) {
      const errorMsg = err.response?.data?.message || 'Failed to update driver';
      toast.error(errorMsg);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const deleteDriver = useCallback(async (id) => {
    try {
      setLoading(true);
      await deleteDriverApi(id);
      setDrivers((prev) => prev.filter((d) => d.driver_id !== id));
      toast.success('Driver profile deleted successfully');
    } catch (err) {
      toast.error('Failed to delete driver');
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    drivers,
    loading,
    fetchDrivers,
    createDriver,
    updateDriver,
    deleteDriver,
  };
}

export default useDrivers;
