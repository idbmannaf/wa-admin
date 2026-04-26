import * as RouterType from "@/routers/type";
import { UserActions } from "@/identity/scopes";
import HomePage from "./page";

export const ACTIVITY_LOG_SCREEN: RouterType.RouteItemType = {
  path: "/activity-logs",
  title: "Activity Log",
  permissions: [UserActions.ACTIVITY_LOG_VIEW],
  component: HomePage,
  hasAll: false,
};
