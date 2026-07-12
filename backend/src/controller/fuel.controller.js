import * as fuelRepository from '../repository/fuel.repository.js';

export async function getAllFuelLogs(req, res, next) {
  try {
    const logs = await fuelRepository.findAll();
    return res.status(200).json(logs);
  } catch (error) {
    next(error);
  }
}

export async function getFuelLogById(req, res, next) {
  try {
    const log = await fuelRepository.findById(req.params.id);
    if (!log) {
      return res.status(404).json({ message: 'Fuel log not found' });
    }
    return res.status(200).json(log);
  } catch (error) {
    next(error);
  }
}

export async function createFuelLog(req, res, next) {
  try {
    const { vehicle_id, liters, cost, log_date } = req.body;
    const log = await fuelRepository.create({
      vehicleId: vehicle_id,
      liters,
      cost,
      logDate: log_date
    });
    return res.status(201).json(log);
  } catch (error) {
    next(error);
  }
}

export async function updateFuelLog(req, res, next) {
  try {
    const existing = await fuelRepository.findById(req.params.id);
    if (!existing) {
      return res.status(404).json({ message: 'Fuel log not found' });
    }
    const { vehicle_id, liters, cost, log_date } = req.body;
    const log = await fuelRepository.update(req.params.id, {
      vehicleId: vehicle_id,
      liters,
      cost,
      logDate: log_date || existing.log_date
    });
    return res.status(200).json(log);
  } catch (error) {
    next(error);
  }
}

export async function deleteFuelLog(req, res, next) {
  try {
    const log = await fuelRepository.remove(req.params.id);
    if (!log) {
      return res.status(404).json({ message: 'Fuel log not found' });
    }
    return res.status(200).json({ message: 'Fuel log deleted successfully', fuel_log_id: log.fuel_log_id });
  } catch (error) {
    next(error);
  }
}
