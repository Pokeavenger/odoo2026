import { useState, useCallback } from 'react';
import {
  getTripsApi,
  createTripApi,
  updateTripApi,
  updateTripStatusApi,
  deleteTripApi
} from '../services/trips.api.js';
import { toast } from 'react-toastify';

export function useTrips() {
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchTrips = useCallback(async () => {
    try {
      setLoading(true);
      const data = await getTripsApi();
      setTrips(data || []);
    } catch (err) {
      toast.error('Failed to load trips data');
    } finally {
      setLoading(false);
    }
  }, []);

  const createTrip = useCallback(async (tripData) => {
    try {
      setLoading(true);
      const newTrip = await createTripApi(tripData);
      setTrips((prev) => [newTrip, ...prev]);
      toast.success('Trip created and scheduled successfully');
      return newTrip;
    } catch (err) {
      const errorMsg = err.response?.data?.message || 'Failed to create trip';
      toast.error(errorMsg);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const updateTrip = useCallback(async (id, tripData) => {
    try {
      setLoading(true);
      const updated = await updateTripApi(id, tripData);
      setTrips((prev) => prev.map((t) => (t.trip_id === id ? updated : t)));
      toast.success('Trip updated successfully');
      return updated;
    } catch (err) {
      const errorMsg = err.response?.data?.message || 'Failed to update trip';
      toast.error(errorMsg);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const updateTripStatus = useCallback(async (id, statusData) => {
    try {
      setLoading(true);
      const updated = await updateTripStatusApi(id, statusData);
      setTrips((prev) => prev.map((t) => (t.trip_id === id ? updated : t)));
      toast.success(`Trip status updated to ${statusData.status}`);
      return updated;
    } catch (err) {
      const errorMsg = err.response?.data?.message || 'Failed to update status';
      toast.error(errorMsg);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const deleteTrip = useCallback(async (id) => {
    try {
      setLoading(true);
      await deleteTripApi(id);
      setTrips((prev) => prev.filter((t) => t.trip_id !== id));
      toast.success('Trip deleted successfully');
    } catch (err) {
      toast.error('Failed to delete trip');
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    trips,
    loading,
    fetchTrips,
    createTrip,
    updateTrip,
    updateTripStatus,
    deleteTrip,
  };
}

export default useTrips;
