import * as RouterType from "@/routers/type";
import { RouterParameters } from "@/routers/constant";
import { UserActions } from "@/identity/scopes";
import HomePage from "./page";
import UidViewPage from "./view/page";

export const UIDS_SCREEN: RouterType.RouteItemType = {
  path: "/uids",
  title: "Uids",
  permissions: [UserActions.UID_CREATE],
  component: HomePage,
  hasAll: false,
};

export const UIDS_EDIT_SCREEN: RouterType.RouteItemType = {
  path: UIDS_SCREEN.path + RouterParameters.ID,
  title: "Edit Uids",
  permissions: [UserActions.UID_CREATE],
  component: HomePage,
  hasAll: false,
};

export const UIDS_VIEW_SCREEN: RouterType.RouteItemType = {
  path: UIDS_SCREEN.path + "/view" + RouterParameters.ID,
  title: "View Uids",
  permissions: [UserActions.UID_CREATE],
  component: UidViewPage,
  hasAll: false,
};

export const UIDS_CREATE_SCREEN: RouterType.RouteItemType = {
  path: UIDS_SCREEN.path + RouterParameters.CREATE,
  title: "Create Uids",
  permissions: [UserActions.UID_CREATE],
  component: HomePage,
  hasAll: false,
};


