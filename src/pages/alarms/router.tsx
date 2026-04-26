import { RouteItemType } from "@/routers/type";
import { UserActions } from "@/identity/scopes";
import HomePage from "./page";

export const ALARMS_SCREEN: RouteItemType = {
  path: "/alarms",
  title: "Alarms",
  permissions: [UserActions.TOWER_CREATE],
  component: HomePage,
  hasAll: false,
};
