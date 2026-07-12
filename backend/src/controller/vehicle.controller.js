import * as vehicleRepository from '../repository/vehicle.repository.js';

export async function getAllVehicles(req, res, next) {
  try {
    const vehicles = await vehicleRepository.findAll();
    return res.status(200).json(vehicles);
  } catch (error) {
    next(error);
  }
}

export async function getVehicleById(req, res, next) {
  try {
    const vehicle = await vehicleRepository.findById(req.params.id);
    if (!vehicle) {
      return res.status(404).json({ message: 'Vehicle not found' });
    }
    return res.status(200).json(vehicle);
  } catch (error) {
    next(error);
  }
}

export async function createVehicle(req, res, next) {
  try {
    const { registration_number, vehicle_name, vehicle_type, max_load_capacity, odometer, acquisition_cost, region, status } = req.body;
    const vehicle = await vehicleRepository.create({
      registrationNumber: registration_number,
      vehicleName: vehicle_name,
      vehicleType: vehicle_type,
      maxLoadCapacity: max_load_capacity,
      odometer: odometer !== undefined ? odometer : 0,
      acquisitionCost: acquisition_cost,
      region,
      status
    });
    return res.status(201).json(vehicle);
  } catch (error) {
    next(error);
  }
}

export async function updateVehicle(req, res, next) {
  try {
    const existing = await vehicleRepository.findById(req.params.id);
    if (!existing) {
      return res.status(404).json({ message: 'Vehicle not found' });
    }
    const { registration_number, vehicle_name, vehicle_type, max_load_capacity, odometer, acquisition_cost, region, status } = req.body;
    const vehicle = await vehicleRepository.update(req.params.id, {
      registrationNumber: registration_number,
      vehicleName: vehicle_name,
      vehicleType: vehicle_type,
      maxLoadCapacity: max_load_capacity,
      odometer: odometer !== undefined ? odometer : existing.odometer,
      acquisitionCost: acquisition_cost,
      region,
      status: status || existing.status
    });
    return res.status(200).json(vehicle);
  } catch (error) {
    next(error);
  }
}

export async function deleteVehicle(req, res, next) {
  try {
    const vehicle = await vehicleRepository.remove(req.params.id);
    if (!vehicle) {
      return res.status(404).json({ message: 'Vehicle not found' });
    }
    return res.status(200).json({ message: 'Vehicle deleted successfully', vehicle_id: vehicle.vehicle_id });
  } catch (error) {
    next(error);
  }
}
