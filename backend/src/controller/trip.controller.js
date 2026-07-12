import * as tripRepository from '../repository/trip.repository.js';
import pool from '../config/database.js';

async function updateResourceStatuses(vehicleId, driverId, status) {
  if (!vehicleId || !driverId) return;
  const isBusy = status?.toLowerCase() === 'dispatched' || status?.toLowerCase() === 'on trip';
  const resourceStatus = isBusy ? 'On Trip' : 'Available';
  
  await pool.query("UPDATE vehicles SET status = $1 WHERE vehicle_id = $2", [resourceStatus, vehicleId]);
  await pool.query("UPDATE drivers SET status = $1 WHERE driver_id = $2", [resourceStatus, driverId]);
}

export async function getAllTrips(req, res, next) {
  try {
    const trips = await tripRepository.findAll();
    return res.status(200).json(trips);
  } catch (error) {
    next(error);
  }
}

export async function getVehicleById(req, res, next) {
  // Wait, let's keep getTripById intact
}

export async function getTripById(req, res, next) {
  try {
    const trip = await tripRepository.findById(req.params.id);
    if (!trip) {
      return res.status(404).json({ message: 'Trip not found' });
    }
    return res.status(200).json(trip);
  } catch (error) {
    next(error);
  }
}

export async function createTrip(req, res, next) {
  try {
    const { source, destination, vehicle_id, driver_id, cargo_weight, planned_distance, status } = req.body;
    const trip = await tripRepository.create({
      source,
      destination,
      vehicleId: vehicle_id,
      driverId: driver_id,
      cargoWeight: cargo_weight,
      plannedDistance: planned_distance,
      status
    });
    
    // Auto-update vehicle and driver status based on trip status
    await updateResourceStatuses(vehicle_id, driver_id, status);

    return res.status(201).json(trip);
  } catch (error) {
    next(error);
  }
}

export async function updateTrip(req, res, next) {
  try {
    const existing = await tripRepository.findById(req.params.id);
    if (!existing) {
      return res.status(404).json({ message: 'Trip not found' });
    }
    const { source, destination, vehicle_id, driver_id, cargo_weight, planned_distance, actual_distance, fuel_consumed, status } = req.body;
    const trip = await tripRepository.update(req.params.id, {
      source,
      destination,
      vehicleId: vehicle_id,
      driverId: driver_id,
      cargoWeight: cargo_weight,
      plannedDistance: planned_distance,
      actualDistance: actual_distance !== undefined ? actual_distance : existing.actual_distance,
      fuelConsumed: fuel_consumed !== undefined ? fuel_consumed : existing.fuel_consumed,
      status: status || existing.status
    });

    // Auto-update vehicle and driver status based on updated trip status
    await updateResourceStatuses(trip.vehicle_id, trip.driver_id, trip.status);

    return res.status(200).json(trip);
  } catch (error) {
    next(error);
  }
}

export async function updateTripStatus(req, res, next) {
  try {
    const existing = await tripRepository.findById(req.params.id);
    if (!existing) {
      return res.status(404).json({ message: 'Trip not found' });
    }
    const { status, actual_distance, fuel_consumed } = req.body;
    
    // Default actual distance and fuel consumed if completing the trip
    const defaultDistance = actual_distance !== undefined && actual_distance !== null 
      ? actual_distance 
      : (status === 'Completed' ? existing.planned_distance : null);
      
    const defaultFuel = fuel_consumed !== undefined && fuel_consumed !== null 
      ? fuel_consumed 
      : (status === 'Completed' ? Math.round(Number(existing.planned_distance || 100) / 8.4) : null);

    const trip = await tripRepository.updateStatus(req.params.id, {
      status,
      actualDistance: defaultDistance,
      fuelConsumed: defaultFuel
    });

    // Auto-update vehicle and driver status based on new status
    await updateResourceStatuses(existing.vehicle_id, existing.driver_id, status);

    return res.status(200).json(trip);
  } catch (error) {
    next(error);
  }
}

export async function deleteTrip(req, res, next) {
  try {
    const trip = await tripRepository.remove(req.params.id);
    if (!trip) {
      return res.status(404).json({ message: 'Trip not found' });
    }
    return res.status(200).json({ message: 'Trip deleted successfully', trip_id: trip.trip_id });
  } catch (error) {
    next(error);
  }
}
