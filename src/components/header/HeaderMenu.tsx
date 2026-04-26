import { logout } from "@/identity/helpers";
import { Link } from "react-router-dom";
import { UtilHelper } from "@/utils/helpers";
import { useEffect } from "react"

const DARK_THEME = "dark";

export default function HeaderMenu() {
  function toggleTheme() {
    const theme =
      localStorage.getItem("theme") === DARK_THEME ? "" : DARK_THEME;
    localStorage.setItem("theme", theme);
    setTimeout(() => {
      UtilHelper.handleTheme();
      window.location.reload();
    }, 500);
  }

  useEffect(() => {
    UtilHelper.handleTheme();
  }, []);

  return (
    <div className="d-flex">
      <div className="dropdown d-inline-block">
        <button
          type="button"
          className="btn header-item waves-effect"
          id="page-header-user-dropdown"
          data-bs-toggle="dropdown"
          aria-haspopup="true"
          aria-expanded="false"
        >
          <i className="ion ion-ios-settings font-size-24"></i>
        </button>
        <div className="dropdown-menu dropdown-menu-end">
          {/* <Link className="dropdown-item" to="/profile">
            Profile
          </Link> */}
          <Link className="dropdown-item" to="/change-password">
            Change Password
          </Link>
          <a
            onClick={() => toggleTheme()}
            className="dropdown-item cursor-pointer"
          >
            Toggle Theme
          </a>
          <div className="dropdown-divider"></div>
          <button
            className="dropdown-item text-danger"
            onClick={() => logout()}
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}
