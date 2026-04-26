import { RouteItemType } from "@/routers/type";
// import { UserActions } from "@/identity/scopes";
import HomePage from "./page";

export const DASHBOARD_SCREEN: RouteItemType = {
  path: "/",
  title: "Dashboard",
  permissions: [],
  component: HomePage,
  hasAll: false,
};
