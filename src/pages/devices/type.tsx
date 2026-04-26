export interface DevicesType {
  id: number;
  companyId: number;
  deviceId?: string;
  simNumber?: string;
  calibration?: number;
  simExpiresAt?: string | Date;
  address?: string;
  lat?: string;
  lng?: string;
  createdById?: number;
  createdAt?: string | Date;
  updatedAt?: string | Date;
  company?: {
    id: number;
    name: string;
  };
  [key: string]: any;
}

export interface DevicePayloadType {
  companyId: number;
  deviceId?: string;
  simNumber?: string;
  calibration?: number;
  simExpiresAt?: string;
  address?: string;
  lat?: string;
  lng?: string;
  createdById?: number;
}

export interface DeviceCountsType {
  total: number;
  online: number;
  offline: number;
}
