import * as RouterType from "@/routers/type";
// import { UserRoles } from "@/identity/scopes";
import HomePage from "./page";

export const COMPANIES_USERS_SCREEN: RouterType.RouteItemType = {
  path: "/companies-users",
  title: "Companies Users",
  permissions: [],
  component: HomePage,
  hasAll: false,
};

