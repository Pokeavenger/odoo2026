import * as tripRepository from '../repository/trip.repository.js';

export async function getAllTrips(req, res, next) {
  try {
    const trips = await tripRepository.findAll();
    return res.status(200).json(trips);
  } catch (error) {
    next(error);
  }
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
    const trip = await tripRepository.updateStatus(req.params.id, {
      status,
      actualDistance: actual_distance,
      fuelConsumed: fuel_consumed
    });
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
