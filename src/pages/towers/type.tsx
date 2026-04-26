export interface TowersType {
  id: number;
  isActive: boolean;
  name: string;
  address: string;
  companyId: number;
  simNumber: string;
  chipId: string | number;
  mnoSiteId: string | number;
  ftbSiteId: string | number;
  isSmuLock: true;
  isBms: true;
  clusterId: number;
  dcVoltage: number;
  llvdVoltage: number;
  company: {
    id: number;
    name: string;
  };
  region: {
    id: number;
    title: string;
  };
  zone: {
    id: number;
    title: string;
  };
  cluster: {
    id: number;
    title: string;
  };
  tenantsLoad: [
    {
      tenantId: number;
      maxLoadValue: number;
    }
  ];
  alarms: [
    {
      id: number;
      alarm: {
        id: number;
        name: string;
        source: string;
        uniqueName: string;
      };
    }
  ];
  activeAlarms: [
    {
      id: number;
      alarm: {
        id: number;
        name: string;
        source: string;
        uniqueName: string;
      };
    }
  ]
}
