import { RouteItemType } from "@/routers/type";
import { UserActions } from "@/identity/scopes";
import HomePage from "./page";

export const SETTING_SCREEN: RouteItemType = {
  path: "/setting",
  title: "Setting",
  permissions: [UserActions.COMPANY_SETTINGS_EDIT],
  component: HomePage,
  hasAll: false,
};
