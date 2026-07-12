import * as driverRepository from '../repository/driver.repository.js';

export async function getAllDrivers(req, res, next) {
  try {
    const drivers = await driverRepository.findAll();
    return res.status(200).json(drivers);
  } catch (error) {
    next(error);
  }
}

export async function getDriverById(req, res, next) {
  try {
    const driver = await driverRepository.findById(req.params.id);
    if (!driver) {
      return res.status(404).json({ message: 'Driver not found' });
    }
    return res.status(200).json(driver);
  } catch (error) {
    next(error);
  }
}

export async function createDriver(req, res, next) {
  try {
    const { full_name, license_number, license_category, license_expiry_date, contact_number, safety_score, status } = req.body;
    const driver = await driverRepository.create({
      fullName: full_name,
      licenseNumber: license_number,
      licenseCategory: license_category,
      licenseExpiryDate: license_expiry_date,
      contactNumber: contact_number,
      safetyScore: safety_score,
      status
    });
    return res.status(201).json(driver);
  } catch (error) {
    next(error);
  }
}

export async function updateDriver(req, res, next) {
  try {
    const existing = await driverRepository.findById(req.params.id);
    if (!existing) {
      return res.status(404).json({ message: 'Driver not found' });
    }
    const { full_name, license_number, license_category, license_expiry_date, contact_number, safety_score, status } = req.body;
    const driver = await driverRepository.update(req.params.id, {
      fullName: full_name,
      licenseNumber: license_number,
      licenseCategory: license_category,
      licenseExpiryDate: license_expiry_date,
      contactNumber: contact_number,
      safetyScore: safety_score !== undefined ? safety_score : existing.safety_score,
      status: status || existing.status
    });
    return res.status(200).json(driver);
  } catch (error) {
    next(error);
  }
}

export async function deleteDriver(req, res, next) {
  try {
    const driver = await driverRepository.remove(req.params.id);
    if (!driver) {
      return res.status(404).json({ message: 'Driver not found' });
    }
    return res.status(200).json({ message: 'Driver deleted successfully', driver_id: driver.driver_id });
  } catch (error) {
    next(error);
  }
}
