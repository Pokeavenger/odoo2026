export function useReports() {
  return {
    kpis: null,
    operationalCosts: [],
    fuelEfficiency: [],
    roi: [],
    loading: false,
    fetchKPIs: async () => {},
    fetchOperationalCosts: async () => {},
    fetchFuelEfficiency: async () => {},
    fetchROI: async () => {},
  };
}
export default useReports;
