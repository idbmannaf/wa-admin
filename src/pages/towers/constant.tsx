export const Columns = {
  name: "Name",
  address: "Address",
  company: "Company",
  region: "Region",
  zone: "Zone",
  cluster: "Cluster",
  isBms: "IS Bms",
  isSmuLock: "IS Smu Lock",
  // alarms: "Alarms",
  chipId: "Chip Id",
  dcVoltage: "DC Voltage",
  ftbSiteId: "Tower Co SiteId",
  llvdVoltage: "llvd Voltage",
  mnoSiteId: "MNO SiteId",
  simNumber: "SIM Number",
};

export const DefaultColumns = [
  Columns.name,
  Columns.address,
  Columns.region,
  Columns.company,
  Columns.cluster,
  Columns.chipId
];

export const TableColumns = Object.values(Columns)
