export type UidStatusType =
  | "active"
  | "inactive"
  | "blocked"
  | "expired"
  | "lost";

export interface UidsType {
  id: number;
  uid: string;
  cardHolderName: string;
  cardHolderNid?: string;
  cardHolderMobile?: string;
  cardHolderEmail?: string;
  cardHolderAddress?: string;
  status?: UidStatusType;
  createdById?: number;
  createdAt?: string | Date;
  updatedAt?: string | Date;
  [key: string]: any;
}

export interface UidPayloadType {
  uid: string;
  cardHolderName: string;
  cardHolderNid?: string;
  cardHolderMobile?: string;
  cardHolderEmail?: string;
  cardHolderAddress?: string;
  status?: UidStatusType;
}

export interface UidCountsType {
  total: number;
  online: number;
  offline: number;
}

export type TransactionStatusType = 
  | "Paid"
  | "Pending"
  | "Processing";

export interface CreateTransactionPayloadType {
  paymentMethod: string;
  amount: number;
  uidId: number;
  status?: TransactionStatusType;
}

export interface TransactionType {
  id: number;
  paymentMethod: string;
  amount: number;
  status: TransactionStatusType;
  uidId: number;
  createdById?: number;
  createdAt?: string | Date;
  uid?: UidsType;
  [key: string]: any;
}

export type DispenseStatusType = "Processing" | "Procced";

export interface DispenseType {
  id: number;
  uid?: string;
  deviceId: string;
  companyId: number;
  uidId: number;
  requestId: string;
  dispensedWater: number;
  amount: number;
  waterBalance: number;
  startTime?: string | Date;
  endTime?: string | Date;
  status: DispenseStatusType;
  createdAt?: string | Date;
  uidRef?: UidsType;
  [key: string]: any;
}

export interface UidSummaryType {
  totalDispensesWater: number;
  totalTransactions: number;
  totalAmount: number;
  currentBalance: number;
  uid: string;
  createdBy?: {
    id?: number;
    name?: string;
    email?: string;
    [key: string]: any;
  };
  createdAt?: string | Date;
  cardHolderName: string;
  cardHolderNid?: string;
  cardHolderMobile?: string;
  cardHolderEmail?: string;
  cardHolderAddress?: string;
  status?: UidStatusType;
}
