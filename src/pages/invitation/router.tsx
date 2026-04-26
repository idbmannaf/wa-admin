import { RouteItemType } from "@/routers/type";
import HomePage from "./page";

export const INVITATION_SCREEN: RouteItemType = {
  path: "/admin-invitation",
  title: "Admin Invitation",
  component: HomePage,
  permissions: [],
  hasAll: false,
};
