import * as RouterType from "@/routers/type";
import { RouterParameters } from "@/routers/constant";
import { UserActions } from "@/identity/scopes";
import HomePage from "./page";

export const ROLES_SCREEN: RouterType.RouteItemType = {
  path: "/roles",
  title: "Roles",
  permissions: [UserActions.ADMIN_MEMBER_MANAGE],
  component: HomePage,
  hasAll: false,
};

export const ROLES_EDIT_SCREEN: RouterType.RouteItemType = {
  path: ROLES_SCREEN.path + RouterParameters.ID,
  title: "Edit roles",
  permissions: [UserActions.ADMIN_MEMBER_MANAGE],
  component: HomePage,
  hasAll: false,
};

export const ROLES_CREATE_SCREEN: RouterType.RouteItemType = {
  path: ROLES_SCREEN.path + RouterParameters.CREATE,
  title: "Create roles",
  permissions: [UserActions.ADMIN_MEMBER_MANAGE],
  component: HomePage,
  hasAll: false,
};
