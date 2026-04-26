export const dummyResponse = {
  companyId: undefined,
  powerSystemAlarm: false,
  environmentalAlarm: false,
  acDcAvailability: false,
  powerSlab: false,
  loadAllocation: false,
  stateOfCharge: false,
  powerDistributionPowerSource: false,
  powerDistributionSiteRunHour: false,
  powerDistributionEnergyUsage: false,
  report: false,
  powerSlabOverUsage: false,
  acPowerAvailability: false,
  dcPowerAvailability: false,
  pgDistribution: false,
};

export const payloadFormat = (values: any) => {
  return {
    companyId: values.companyId,
    powerSystemAlarm: values.powerSystemAlarm,
    environmentalAlarm: values.environmentalAlarm,
    acDcAvailability: values.acDcAvailability,
    powerSlab: values.powerSlab,
    loadAllocation: values.loadAllocation,
    stateOfCharge: values.stateOfCharge,
    powerDistributionPowerSource: values.powerDistributionPowerSource,
    powerDistributionSiteRunHour: values.powerDistributionSiteRunHour,
    powerDistributionEnergyUsage: values.powerDistributionEnergyUsage,
    report: values.report,
    powerSlabOverUsage: values.powerSlabOverUsage,
    acPowerAvailability: values.acPowerAvailability,
    dcPowerAvailability: values.dcPowerAvailability,
    pgDistribution: values.pgDistribution,
  };
};

export const initialValuesForm = (data: any) => {
  return {
    companyId: data ? data?.companyId : dummyResponse.companyId,
    powerSystemAlarm: data
      ? data?.powerSystemAlarm
      : dummyResponse.powerSystemAlarm,
    environmentalAlarm: data
      ? data?.environmentalAlarm
      : dummyResponse.environmentalAlarm,
    acDcAvailability: data
      ? data?.acDcAvailability
      : dummyResponse.acDcAvailability,
    powerSlab: data ? data?.powerSlab : dummyResponse.powerSlab,
    loadAllocation: data ? data?.loadAllocation : dummyResponse.loadAllocation,
    stateOfCharge: data ? data?.stateOfCharge : dummyResponse.stateOfCharge,
    powerDistributionPowerSource: data
      ? data?.powerDistributionPowerSource
      : dummyResponse?.powerDistributionPowerSource,
      powerDistributionSiteRunHour: data
      ? data?.powerDistributionSiteRunHour
      : dummyResponse?.powerDistributionSiteRunHour,
      powerDistributionEnergyUsage: data
      ? data?.powerDistributionEnergyUsage
      : dummyResponse?.powerDistributionEnergyUsage,
    report: data ? data?.report : dummyResponse.report,
    powerSlabOverUsage: data
      ? data?.powerSlabOverUsage
      : dummyResponse.powerSlabOverUsage,
    acPowerAvailability: data
      ? data?.acPowerAvailability
      : dummyResponse.acPowerAvailability,
    dcPowerAvailability: data
      ? data?.dcPowerAvailability
      : dummyResponse.dcPowerAvailability,
    pgDistribution: data ? data?.pgDistribution : dummyResponse.pgDistribution,
  };
};
