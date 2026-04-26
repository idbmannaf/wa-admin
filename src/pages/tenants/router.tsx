import * as RouterType from "@/routers/type";
import { RouterParameters } from "@/routers/constant";
import { UserActions } from "@/identity/scopes";
import HomePage from "./page";

export const TENANTS_SCREEN: RouterType.RouteItemType = {
  path: "/tenants",
  title: "Tenants",
  permissions: [UserActions.TENANT_MANAGE],
  component: HomePage,
  hasAll: false,
};

export const TENANTS_EDIT_SCREEN: RouterType.RouteItemType = {
  path: TENANTS_SCREEN.path + RouterParameters.ID,
  title: "Edit tenants",
  permissions: [UserActions.TENANT_MANAGE],
  component: HomePage,
  hasAll: false,
};

export const TENANTS_CREATE_SCREEN: RouterType.RouteItemType = {
  path: TENANTS_SCREEN.path + RouterParameters.CREATE,
  title: "Create tenants",
  permissions: [UserActions.TENANT_MANAGE],
  component: HomePage,
  hasAll: false,
};
