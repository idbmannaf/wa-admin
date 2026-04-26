import * as RouterType from "@/routers/type";
// import { UserRoles } from "@/identity/scopes";
import HomePage from "./page";
import SendInvitationPage from "./send-invitation/SendInvitation";

export const USER_SCREEN: RouterType.RouteItemType = {
  path: "/member",
  title: "Member",
  component: HomePage,
  permissions: [],
  hasAll: false,
};

export const USER_INVITATION_SCREEN: RouterType.RouteItemType = {
  path: USER_SCREEN.path + "/invitation",
  title: "Invitation",
  component: SendInvitationPage,
  permissions: [],
  hasAll: false,
};
