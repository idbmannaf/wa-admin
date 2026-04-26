import { ContextApi } from "@/context-api";
import { UserRoles } from "@/identity/scopes";
import { PRIVATE_ROUTERS } from "@/routers/private";
import { RoutePermission } from "@/routers/private/PrivateRouteRender";
import { useSearch } from "@/state/search";
import type { MenuProps } from "antd";
import { useContext } from "react";
import { Link } from "react-router-dom";

type MenuItem = Required<MenuProps>["items"][number];

/**
 * Hook for making menus items
 * @dynamic
 * @hook {function}
 */

function getItem(
  roles: string[] | [],
  label: React.ReactNode,
  key: React.Key,
  icon?: React.ReactNode,
  children?: MenuItem[],
  type?: "group"
): MenuItem {
  if (roles && Array.isArray(roles) && roles?.length === 0)
    return {
      key,
      icon,
      children,
      label,
      type,
    } as MenuItem;

  const isPermission = RoutePermission(roles, false);
  if (!isPermission) return null;

  return {
    key,
    icon,
    children,
    label,
    type,
  } as MenuItem;
}

const useMenus = () => {
  const layoutContext = useContext(ContextApi);

  const { clearAll } = useSearch((state: any) => {
    return {
      clearAll: state.clearAll,
    };
  });

  const handleGotoPath = (title: string) => {
    clearAll();
    layoutContext?.setPageTitle(title);
  };

  const items: MenuItem[] | any[] = [
    getItem(
      PRIVATE_ROUTERS.DASHBOARD_SCREEN.permissions || [],
      <Link
        onClick={() => handleGotoPath(PRIVATE_ROUTERS.DASHBOARD_SCREEN.title)}
        to={PRIVATE_ROUTERS.DASHBOARD_SCREEN.path}
      >
        Dashboard
      </Link>,
      PRIVATE_ROUTERS.DASHBOARD_SCREEN.path.toLowerCase(),
      <i className="mdi mdi-desktop-mac-dashboard" />
    ),
    getItem(
      PRIVATE_ROUTERS.COMPANIES_SCREEN.permissions || [],
      <Link
        onClick={() => handleGotoPath(PRIVATE_ROUTERS.COMPANIES_SCREEN.title)}
        to={PRIVATE_ROUTERS.COMPANIES_SCREEN.path}
      >
        Zones
      </Link>,
      PRIVATE_ROUTERS.COMPANIES_SCREEN.path.toLowerCase(),
      <i className="mdi mdi-factory" />
    ),
    // getItem(
    //   PRIVATE_ROUTERS.ADMIN_USERS_SCREEN.permissions || [],
    //   <Link
    //     onClick={() => handleGotoPath(PRIVATE_ROUTERS.ADMIN_USERS_SCREEN.title)}
    //     to={PRIVATE_ROUTERS.ADMIN_USERS_SCREEN.path}
    //   >
    //     Admin Users
    //   </Link>,
    //   PRIVATE_ROUTERS.ADMIN_USERS_SCREEN.path.toLowerCase(),
    //   <i className="mdi mdi-account-multiple-outline" />
    // ),
    // getItem(
    //   PRIVATE_ROUTERS.TENANTS_SCREEN.permissions || [],
    //   <Link
    //     onClick={() => handleGotoPath(PRIVATE_ROUTERS.TENANTS_SCREEN.title)}
    //     to={PRIVATE_ROUTERS.TENANTS_SCREEN.path}
    //   >
    //     Tenants
    //   </Link>,
    //   PRIVATE_ROUTERS.TENANTS_SCREEN.path.toLowerCase(),
    //   <i className="fas fa-home" />
    // ),

    // getItem(
    //   PRIVATE_ROUTERS.TOWERS_SCREEN.permissions || [],
    //   <Link
    //     onClick={() => handleGotoPath(PRIVATE_ROUTERS.TOWERS_SCREEN.title)}
    //     to={PRIVATE_ROUTERS.TOWERS_SCREEN.path}
    //   >
    //     Towers
    //   </Link>,
    //   PRIVATE_ROUTERS.TOWERS_SCREEN.path.toLowerCase(),
    //   <i className="mdi mdi-transmission-tower" />
    // ),
    // getItem([UserRoles.ADMIN], "Alarm Management", "alarms", <i className="ion ion-md-notifications" />, [
    //   getItem(
    //     PRIVATE_ROUTERS.ALARMS_SCREEN.permissions || [],
    //     <Link
    //       onClick={() => handleGotoPath(PRIVATE_ROUTERS.ALARMS_SCREEN.title)}
    //       to={PRIVATE_ROUTERS.ALARMS_SCREEN.path}
    //     >
    //       Alarms
    //     </Link>,
    //     PRIVATE_ROUTERS.ALARMS_SCREEN.path.toLowerCase(),
    //   ),
    //   getItem(
    //     PRIVATE_ROUTERS.TEMPORARY_DISABLED_ALARMS_SCREEN.path || [],
    //     <Link
    //       onClick={() => handleGotoPath(PRIVATE_ROUTERS.TEMPORARY_DISABLED_ALARMS_SCREEN.title)}
    //       to={PRIVATE_ROUTERS.TEMPORARY_DISABLED_ALARMS_SCREEN.path}
    //     >
    //       Temporary Disabled Alarms
    //     </Link>,
    //     PRIVATE_ROUTERS.TEMPORARY_DISABLED_ALARMS_SCREEN.path.toLowerCase(),
    //   ),
    // ]),
    // getItem(
    //   PRIVATE_ROUTERS.SETTING_SCREEN.permissions || [],
    //   <Link
    //     onClick={() => handleGotoPath(PRIVATE_ROUTERS.SETTING_SCREEN.title)}
    //     to={PRIVATE_ROUTERS.SETTING_SCREEN.path}
    //   >
    //     Setting
    //   </Link>,
    //   PRIVATE_ROUTERS.SETTING_SCREEN.path.toLowerCase(),
    //   <i className="ion ion-md-settings" />
    // ),
    // getItem(
    //   PRIVATE_ROUTERS.ROLES_SCREEN.permissions || [],
    //   <Link
    //     onClick={() => handleGotoPath(PRIVATE_ROUTERS.ROLES_SCREEN.title)}
    //     to={PRIVATE_ROUTERS.ROLES_SCREEN.path}
    //   >
    //     Roles
    //   </Link>,
    //   PRIVATE_ROUTERS.ROLES_SCREEN.path.toLowerCase(),
    //   <i className=" fas fa-users-cog" />
    // ),
    // getItem(
    //   PRIVATE_ROUTERS.ACTIVITY_LOG_SCREEN.permissions || [],
    //   <Link
    //     onClick={() =>
    //       handleGotoPath(PRIVATE_ROUTERS.ACTIVITY_LOG_SCREEN.title)
    //     }
    //     to={PRIVATE_ROUTERS.ACTIVITY_LOG_SCREEN.path}
    //   >
    //     Activity Log
    //   </Link>,
    //   PRIVATE_ROUTERS.ACTIVITY_LOG_SCREEN.path.toLowerCase(),
    //   <i className="mdi mdi-file-table" />
    // ),
    // getItem(
    //   PRIVATE_ROUTERS.OFFLINE_HISTORIES_SCREEN.permissions || [],
    //   <Link
    //     onClick={() =>
    //       handleGotoPath(PRIVATE_ROUTERS.OFFLINE_HISTORIES_SCREEN.title)
    //     }
    //     to={PRIVATE_ROUTERS.OFFLINE_HISTORIES_SCREEN.path}
    //   >
    //     Offline Histories
    //   </Link>,
    //   PRIVATE_ROUTERS.OFFLINE_HISTORIES_SCREEN.path.toLowerCase(),
    //   <i className="mdi mdi-file-table" />
    // ),
    getItem(
      PRIVATE_ROUTERS.DEVICES_SCREEN.permissions || [],
      <Link
        onClick={() => handleGotoPath(PRIVATE_ROUTERS.DEVICES_SCREEN.title)}
        to={PRIVATE_ROUTERS.DEVICES_SCREEN.path}
      >
        Devices
      </Link>,
      PRIVATE_ROUTERS.DEVICES_SCREEN.path.toLowerCase(),
      <i className="mdi mdi-file-table" />
    ),
    getItem(
      PRIVATE_ROUTERS.UIDS_SCREEN.permissions || [],
      <Link
        onClick={() => handleGotoPath(PRIVATE_ROUTERS.UIDS_SCREEN.title)}
        to={PRIVATE_ROUTERS.UIDS_SCREEN.path}
      >
        Uids
      </Link>,
      PRIVATE_ROUTERS.UIDS_SCREEN.path.toLowerCase(),
      <i className="mdi mdi-file-table" />
    ),
  ];

  return items;
};

export default useMenus;
