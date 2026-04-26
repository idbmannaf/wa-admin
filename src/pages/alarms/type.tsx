export interface AlarmType {
  id: number;
  alarm_unique_name: string;
  chip_id: string;
  time_at: string;
  isActive: boolean;
  isSeen: boolean;
  startedAt: string;
  endedAt: string;
  source: string;
  alarm: {
    id: number;
    name: string;
    source: string;
    uniqueName: string;
    type: string;
    severityType: string;
  };

  tower: {
    mnoSiteId: string;
  }
}
