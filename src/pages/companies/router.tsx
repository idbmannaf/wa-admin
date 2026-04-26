import * as RouterType from "@/routers/type";
import { RouterParameters } from "@/routers/constant";
import { UserActions } from "@/identity/scopes";
import HomePage from "./page";

export const COMPANIES_SCREEN: RouterType.RouteItemType = {
  path: "/companies",
  title: "Companies",
  permissions: [UserActions.COMPANY_CREATE, UserActions.COMPANY_DASHBOARD_ACCESS],
  component: HomePage,
  hasAll: false,
};

export const COMPANIES_EDIT_SCREEN: RouterType.RouteItemType = {
  path: COMPANIES_SCREEN.path + RouterParameters.ID,
  title: "Edit Companies",
  permissions: [UserActions.COMPANY_CREATE],
  component: HomePage,
  hasAll: false,
};

export const COMPANIES_CREATE_SCREEN: RouterType.RouteItemType = {
  path: COMPANIES_SCREEN.path + RouterParameters.CREATE,
  title: "Create Companies",
  permissions: [UserActions.COMPANY_CREATE],
  component: HomePage,
  hasAll: false,
};
