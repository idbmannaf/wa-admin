import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useSearch } from "@/state/search";
import Logo from "./Logo";
import Search from "./Search";
import HeaderMenu from "./HeaderMenu";

export default function Header() {
  const location = useLocation();
  const { addSearch } = useSearch((state: any) => {
    return {
      addSearch: state.addSearch,
    };
  });

  useEffect(() => {
    if (location.search) {
      addSearch(location.search);
    }
  }, [location.search, addSearch]);

  return (
    <header id="page-topbar">
      <div className="navbar-header">
        <Logo />
        <Search />
        <HeaderMenu />
      </div>
    </header>
  );
}
