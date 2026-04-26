import { useWindowDimensions } from "@/hooks";
import useMenuStore from "@/state/menu";
import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
// import LOGO_BLACK from "@/assets/images/logo_black.png";
import LOGO_WHITE from "@/assets/images/logo.png";

export default function Logo() {
  const location = useLocation();
  const { width } = useWindowDimensions();
  const menuStore: any = useMenuStore();

  function toggleCollapsed() {
    menuStore?.handleCollapsed(!menuStore?.isCollapsed);
  }

  useEffect(() => {
    if (width < 993) {
      toggleCollapsed();
    }
  }, [location.pathname]);

  return (
    <div className="d-flex">
      <div
        className={`navbar-brand-box ${menuStore?.isCollapsed ? "w-70" : "w-240"}`}
      >
        <Link to="/" className="logo logo-dark">
          <span className="logo-sm">
            <img src={localStorage.getItem("theme") === "dark" ? LOGO_WHITE : LOGO_WHITE} alt="" height={menuStore?.isCollapsed ? "22" : "40"} />
          </span>
          <span className="logo-lg">
            <img src={localStorage.getItem("theme") === "dark" ? LOGO_WHITE : LOGO_WHITE} alt="" height={menuStore?.isCollapsed ? "22" : "40"} />
          </span>
          <sub className="text-white font-weight-bold">Admin</sub>
        </Link>

        <Link to="/" className="logo logo-light">
          <span className="logo-sm">
            <img src={localStorage.getItem("theme") === "dark" ? LOGO_WHITE : LOGO_WHITE} alt="" height={menuStore?.isCollapsed ? "22" : "40"} />
          </span>
          <span className="logo-lg">
            <img src={localStorage.getItem("theme") === "dark" ? LOGO_WHITE : LOGO_WHITE} alt="" height={menuStore?.isCollapsed ? "22" : "40"} />
          </span>
          <sub className="text-white font-weight-bold">Admin</sub>
        </Link>
      </div>

      <button
        type="button"
        className="btn btn-sm px-3 font-size-24 header-item waves-effect"
        id="vertical-menu-btn"
        onClick={toggleCollapsed}
      >
        <i className="mdi mdi-menu"></i>
      </button>
    </div>
  );
}
