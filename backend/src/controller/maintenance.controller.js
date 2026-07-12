import * as maintenanceRepository from '../repository/maintenance.repository.js';
import pool from '../config/database.js';

async function updateVehicleMaintenanceStatus(vehicleId, maintenanceStatus) {
  if (!vehicleId) return;
  const inShop = maintenanceStatus?.toLowerCase() === 'active' || maintenanceStatus?.toLowerCase() === 'in shop';
  const vehicleStatus = inShop ? 'In Shop' : 'Available';
  
  await pool.query("UPDATE vehicles SET status = $1 WHERE vehicle_id = $2", [vehicleStatus, vehicleId]);
}

export async function getAllMaintenance(req, res, next) {
  try {
    const logs = await maintenanceRepository.findAll();
    return res.status(200).json(logs);
  } catch (error) {
    next(error);
  }
}

export async function getMaintenanceById(req, res, next) {
  try {
    const log = await maintenanceRepository.findById(req.params.id);
    if (!log) {
      return res.status(404).json({ message: 'Maintenance log not found' });
    }
    return res.status(200).json(log);
  } catch (error) {
    next(error);
  }
}

export async function createMaintenance(req, res, next) {
  try {
    const { vehicle_id, description, cost, status } = req.body;
    const normalizedStatus = (status === 'Completed' || status === 'Archive' || status === 'Closed') ? 'Closed' : 'Active';
    const log = await maintenanceRepository.create({
      vehicleId: vehicle_id,
      description,
      cost: cost !== undefined ? cost : 0,
      status: normalizedStatus
    });

    // Auto-update vehicle status based on maintenance log status
    await updateVehicleMaintenanceStatus(vehicle_id, normalizedStatus);

    return res.status(201).json(log);
  } catch (error) {
    next(error);
  }
}

export async function updateMaintenance(req, res, next) {
  try {
    const existing = await maintenanceRepository.findById(req.params.id);
    if (!existing) {
      return res.status(404).json({ message: 'Maintenance log not found' });
    }
    const { vehicle_id, description, cost, status } = req.body;
    const normalizedStatus = (status === 'Completed' || status === 'Archive' || status === 'Closed') ? 'Closed' : 'Active';
    const log = await maintenanceRepository.update(req.params.id, {
      vehicleId: vehicle_id,
      description,
      cost: cost !== undefined ? cost : existing.cost,
      status: normalizedStatus
    });

    // Auto-update vehicle status based on updated maintenance log status
    await updateVehicleMaintenanceStatus(vehicle_id || existing.vehicle_id, normalizedStatus);

    return res.status(200).json(log);
  } catch (error) {
    next(error);
  }
}

export async function deleteMaintenance(req, res, next) {
  try {
    const log = await maintenanceRepository.remove(req.params.id);
    if (!log) {
      return res.status(404).json({ message: 'Maintenance log not found' });
    }
    return res.status(200).json({ message: 'Maintenance log deleted successfully', maintenance_id: log.maintenance_id });
  } catch (error) {
    next(error);
  }
}
