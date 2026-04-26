export default function ThemeToggle() {
  return (
    <div className="dropdown d-inline-block">
      <button
        type="button"
        className="btn header-item waves-effect noti-icon"
        id="page-header-user-dropdown"
        data-bs-toggle="dropdown"
        aria-haspopup="true"
        aria-expanded="false"
      >
        <i className="mdi mdi-cog"></i>
      </button>
      <div className="dropdown-menu dropdown-menu-end">
        <a className="dropdown-item" id="toggle-theme-btn" href="#">
          <i className="bx bx-user font-size-16 align-middle me-1"></i>
          Toggle Theme
        </a>
      </div>
    </div>
  );
}
