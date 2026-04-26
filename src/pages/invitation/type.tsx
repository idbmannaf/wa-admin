export  interface InvitationType {
    name: "string";
    email: "string";
    code: "string";
    password: "string";
  }

  export interface QueryParams {
    code: string;
    email: string;
    name: string;
  }