import * as RouterType from "@/routers/type";
import { RouterParameters } from "@/routers/constant";
import { UserActions } from "@/identity/scopes";
import HomePage from "./page";

export const ADMIN_USERS_SCREEN: RouterType.RouteItemType = {
  path: "/admin-users",
  title: "Admin Users",
  permissions: [UserActions.ADMIN_MEMBER_MANAGE],
  component: HomePage,
  hasAll: false,
};

export const ADMIN_USERS_EDIT_SCREEN: RouterType.RouteItemType = {
  path: ADMIN_USERS_SCREEN.path + RouterParameters.ID,
  title: "Edit Admin Users",
  permissions: [UserActions.ADMIN_MEMBER_MANAGE],
  component: HomePage,
  hasAll: false,
};

export const ADMIN_USERS_CREATE_SCREEN: RouterType.RouteItemType = {
  path: ADMIN_USERS_SCREEN.path + RouterParameters.CREATE,
  title: "Create Admin Users",
  permissions: [UserActions.ADMIN_MEMBER_MANAGE],
  component: HomePage,
  hasAll: false,
};
