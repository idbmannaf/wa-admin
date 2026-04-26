import { RouteItemType } from "@/routers/type";
import { UserActions } from "@/identity/scopes";
import TemporaryDisabledAlarmsPage from "./page";

export const TEMPORARY_DISABLED_ALARMS_SCREEN: RouteItemType = {
  path: "/temporary-disabled",
  title: "Temporary Disabled Alarms",
  permissions: [UserActions.TOWER_CREATE],
  component: TemporaryDisabledAlarmsPage,
  hasAll: false,
};
