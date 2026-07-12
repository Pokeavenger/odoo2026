import { useState, useCallback } from 'react';
import {
  getVehiclesApi,
  createVehicleApi,
  updateVehicleApi,
  deleteVehicleApi
} from '../services/vehicles.api.js';
import { toast } from 'react-toastify';

export function useVehicles() {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchVehicles = useCallback(async () => {
    try {
      setLoading(true);
      const data = await getVehiclesApi();
      setVehicles(data || []);
    } catch (err) {
      toast.error('Failed to load fleet vehicles');
    } finally {
      setLoading(false);
    }
  }, []);

  const createVehicle = useCallback(async (vehicleData) => {
    try {
      setLoading(true);
      const newVehicle = await createVehicleApi(vehicleData);
      setVehicles((prev) => [newVehicle, ...prev]);
      toast.success('Vehicle registered successfully');
      return newVehicle;
    } catch (err) {
      const errorMsg = err.response?.data?.message || 'Failed to add vehicle';
      toast.error(errorMsg);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const updateVehicle = useCallback(async (id, vehicleData) => {
    try {
      setLoading(true);
      const updated = await updateVehicleApi(id, vehicleData);
      setVehicles((prev) => prev.map((v) => (v.vehicle_id === id ? updated : v)));
      toast.success('Vehicle updated successfully');
      return updated;
    } catch (err) {
      const errorMsg = err.response?.data?.message || 'Failed to update vehicle';
      toast.error(errorMsg);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const deleteVehicle = useCallback(async (id) => {
    try {
      setLoading(true);
      await deleteVehicleApi(id);
      setVehicles((prev) => prev.filter((v) => v.vehicle_id !== id));
      toast.success('Vehicle deleted successfully');
    } catch (err) {
      toast.error('Failed to delete vehicle');
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    vehicles,
    loading,
    fetchVehicles,
    createVehicle,
    updateVehicle,
    deleteVehicle,
  };
}

export default useVehicles;
