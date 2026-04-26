import * as RouterType from "@/routers/type";
import { RouterParameters } from "@/routers/constant";
import { UserActions } from "@/identity/scopes";
import HomePage from "./page";
import EditCreatePage from "./create-edit/page";
import TowerDetails from "./details/page";

export const TOWERS_SCREEN: RouterType.RouteItemType = {
  path: "/towers",
  title: "Towers",
  component: HomePage,
  permissions: [UserActions.TOWER_CREATE],
  hasAll: false,
};

export const TOWERS_EDIT_SCREEN: RouterType.RouteItemType = {
  path: TOWERS_SCREEN.path + RouterParameters.ID,
  title: "Edit Towers",
  component: EditCreatePage,
  permissions: [UserActions.TOWER_CREATE],
  hasAll: false,
};

export const TOWERS_CREATE_SCREEN: RouterType.RouteItemType = {
  path: TOWERS_SCREEN.path + RouterParameters.CREATE,
  title: "Create Towers",
  component: EditCreatePage,
  permissions: [UserActions.TOWER_CREATE],
  hasAll: false,
};


export const TOWERS_DETAILS_SCREEN: RouterType.RouteItemType = {
  path: `${TOWERS_SCREEN.path}/:id/tabs/:tab`,
  title: "View Tower Details",
  component: TowerDetails,
  permissions: [],
  hasAll: false,
};



