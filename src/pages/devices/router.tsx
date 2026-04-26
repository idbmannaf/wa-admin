import * as RouterType from "@/routers/type";
import { RouterParameters } from "@/routers/constant";
import { UserActions } from "@/identity/scopes";
import HomePage from "./page";

export const DEVICES_SCREEN: RouterType.RouteItemType = {
  path: "/devices",
  title: "Devices",
  permissions: [UserActions.DEVICE_CREATE],
  component: HomePage,
  hasAll: false,
};

export const DEVICES_EDIT_SCREEN: RouterType.RouteItemType = {
  path: DEVICES_SCREEN.path + RouterParameters.ID,
  title: "Edit Devices",
  permissions: [UserActions.DEVICE_CREATE],
  component: HomePage,
  hasAll: false,
};

export const DEVICES_CREATE_SCREEN: RouterType.RouteItemType = {
  path: DEVICES_SCREEN.path + RouterParameters.CREATE,
  title: "Create Devices",
  permissions: [UserActions.DEVICE_CREATE],
  component: HomePage,
  hasAll: false,
};
