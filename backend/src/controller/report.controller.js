import * as reportRepository from '../repository/report.repository.js';

export async function getDashboardKPIs(req, res, next) {
  try {
    const kpis = await reportRepository.getDashboardKPIs();
    return res.status(200).json(kpis);
  } catch (error) {
    next(error);
  }
}

export async function getVehicleOperationalCosts(req, res, next) {
  try {
    const costs = await reportRepository.getVehicleOperationalCosts();
    return res.status(200).json(costs);
  } catch (error) {
    next(error);
  }
}

export async function getFuelEfficiency(req, res, next) {
  try {
    const efficiency = await reportRepository.getFuelEfficiency();
    return res.status(200).json(efficiency);
  } catch (error) {
    next(error);
  }
}

export async function getVehicleROI(req, res, next) {
  try {
    const roi = await reportRepository.getVehicleROI();
    return res.status(200).json(roi);
  } catch (error) {
    next(error);
  }
}
