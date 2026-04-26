import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import capitalize from "lodash/capitalize";
import { ContextApi } from "@/context-api";
import { PRIVATE_ROUTERS } from "@/routers/private";

interface IProps {
  children: React.ReactNode;
}

export default function ContextApiLayout({ children }: IProps) {
  const location = useLocation();
  const [collapsed, setCollapsed] = useState<boolean>(false);
  const [pageTitle, setPageTitle] = useState<string>(
    PRIVATE_ROUTERS.COMPANIES_SCREEN.title
  );

  useEffect(() => {
    const paths: string[] = location.pathname.split("/");
    if (paths[1]) setPageTitle(capitalize(paths[1]));
    else setPageTitle(PRIVATE_ROUTERS.COMPANIES_SCREEN.title);
  }, [location.pathname]);

  return (
    <ContextApi.Provider
      value={{
        collapsed,
        setCollapsed,
        pageTitle,
        setPageTitle,
      }}
    >
      {children}
    </ContextApi.Provider>
  );
}
