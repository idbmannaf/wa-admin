export interface TemporaryDisabledAlarmType {
  id: number;
  closedAt: string;
  isActive: boolean;
  towerId: number;
  alarm: {
    id: number;
    name: string;
    source: string;
    uniqueName: string;
    type: string;
    severityType: string;
  };

  tower: {
    chipId: string;
    mnoSiteId: string;
    company:{
        name: string
    }
  }
  closedByUser:{
    name: string,
    username: string
  }
}
