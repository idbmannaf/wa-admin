export interface OfflineHistoriesType {
  id: number;
  siteId: string;
  offlineAt: string;
  onlineAt: string;
  duration: string;
  status: string;
  company?: {
    name: string;
  };
  tower?: {
    chipId: string;
    mnoSiteId: string;
  };
}
