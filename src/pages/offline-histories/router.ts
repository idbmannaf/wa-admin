import { UserActions } from "@/identity/scopes";
import * as RouterType from "@/routers/type";
import HomePage from "./page";

export const OFFLINE_HISTORIES_SCREEN: RouterType.RouteItemType = {
  path: "/offline-histories",
  title: "Offline Histories",
  permissions: [UserActions.ACTIVITY_LOG_VIEW],
  component: HomePage,
  hasAll: false,
};
