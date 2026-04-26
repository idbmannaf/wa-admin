import { useMenus, useWindowDimensions } from "@/hooks";
import { PRIVATE_ROUTERS } from "@/routers/private";
import useMenuStore from "@/state/menu";
import type { MenuProps } from "antd";
import { Menu } from "antd";
import cx from "classnames";
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import styles from "./MenuList.module.scss";

const rootSubmenuKeys = [
  "admin",
  "tenants",
  "towers",
  "setting",
  "alarms",
  "zones",
  "dashboard",
  "roles",
  "activity",
  "offline-histories",
  "devices",
  "uids",
];

export default function MenuList() {
  const location = useLocation();
  const [openKeys, setOpenKeys] = useState([rootSubmenuKeys[0]]);
  const items = useMenus();
  const menuStore: any = useMenuStore();
  const { width } = useWindowDimensions();

  const onOpenChange: MenuProps["onOpenChange"] = (keys) => {
    const latestOpenKey = keys.find((key) => openKeys.indexOf(key) === -1);
    if (latestOpenKey && rootSubmenuKeys.indexOf(latestOpenKey!) === -1) {
      setOpenKeys(keys);
    } else {
      setOpenKeys(latestOpenKey ? [latestOpenKey] : []);
    }
  };

  useEffect(() => {
    if (location.pathname.includes(PRIVATE_ROUTERS.ADMIN_USERS_SCREEN.path)) {
      setOpenKeys([rootSubmenuKeys[1]]);
    }
    if (location.pathname.includes(PRIVATE_ROUTERS.TENANTS_SCREEN.path)) {
      setOpenKeys([rootSubmenuKeys[2]]);
    }
    if (location.pathname.includes(PRIVATE_ROUTERS.TOWERS_SCREEN.path)) {
      setOpenKeys([rootSubmenuKeys[3]]);
    }
    if (location.pathname.includes(PRIVATE_ROUTERS.ALARMS_SCREEN.path || PRIVATE_ROUTERS.TEMPORARY_DISABLED_ALARMS_SCREEN.path)) {
      setOpenKeys([rootSubmenuKeys[4]]);
    }
    if (location.pathname.includes(PRIVATE_ROUTERS.COMPANIES_SCREEN.path)) {
      setOpenKeys([rootSubmenuKeys[5]]);
    }
    if (location.pathname.includes(PRIVATE_ROUTERS.ROLES_SCREEN.path)) {
      setOpenKeys([rootSubmenuKeys[6]]);
    }
    if (location.pathname.includes(PRIVATE_ROUTERS.ACTIVITY_LOG_SCREEN.path)) {
      setOpenKeys([rootSubmenuKeys[7]]);
    }
    if (location.pathname.includes(PRIVATE_ROUTERS.OFFLINE_HISTORIES_SCREEN.path)) {
      setOpenKeys([rootSubmenuKeys[8]]);
    }
    if (location.pathname.includes(PRIVATE_ROUTERS.DEVICES_SCREEN.path)) {
      setOpenKeys([rootSubmenuKeys[9]]);
    }
    if (location.pathname.includes(PRIVATE_ROUTERS.UIDS_SCREEN.path)) {
      setOpenKeys([rootSubmenuKeys[10]]);
    }
  }, [location.pathname]);

  return (
    <div
      className={cx("vertical-menu", {
        "d-none": width < 993 && menuStore?.isCollapsed,
      })}
    >
      <div data-simplebar className="h-100">
        <Menu
          inlineCollapsed={menuStore?.isCollapsed}
          className={cx(menuStore?.isCollapsed ? "w-70" : "w-240", styles.menu)}
          key="app-menus"
          mode="inline"
          selectedKeys={[`/${location.pathname.split("/")[1].toLowerCase()}`]}
          openKeys={openKeys}
          onOpenChange={onOpenChange}
          items={items}
        />
      </div>
    </div>
  );
}
