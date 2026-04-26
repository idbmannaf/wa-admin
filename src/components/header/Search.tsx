export default function Search() {
  return (
    <div className="search-wrap" id="search-wrap">
      <div className="search-bar">
        <input className="search-input form-control" placeholder="Search" />
        <a
          href="#"
          className="close-search toggle-search"
          data-target="#search-wrap"
        >
          <i className="mdi mdi-close-circle"></i>
        </a>
      </div>
    </div>
  );
}
