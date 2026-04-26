export interface CompaniesType {
  id: number;
  name: string;
  address: string;
  ownerEmail: "string";
  ownerName: "string";
  country: {
    name: string;
    id: number;
    code: string;
  };
  tenants: [
    {
      tenant: number;
    }
  ];
}
