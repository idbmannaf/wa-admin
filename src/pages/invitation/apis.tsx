import { api } from "@/api/apiHelper";
import { Endpoints } from "@/api/apiConst";
import { InvitationType } from "./type";

/**
 * Send Invitation
 * @returns {Send Invitation Response}
 */
export const sendInvitation = async (user: InvitationType): Promise<any> =>
  await api.post(Endpoints.ADMIN_INVITATIONS + "/accept", user);
