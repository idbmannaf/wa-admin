import { RouteItemType } from "@/routers/type";
import HomePage from "./page";

export const REPORTS_DOWNLOAD_SCREEN: RouteItemType = {
  path: "/reports",
  title: "Reports Download",
  permissions: [],
  component: HomePage,
  hasAll: false,
};
