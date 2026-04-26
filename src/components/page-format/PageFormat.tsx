import { Helmet, HelmetProvider } from "react-helmet-async";
import ErrorFallbackUI from "@/components/error-boundary/ErrorBoundary";
import useMenuStore from "@/state/menu";

interface IProps {
  title: string;
  description: string;
  children: React.ReactNode;
}

export default function PageFormat({ children, title, description }: IProps) {
  const menuStore: any = useMenuStore();

  return (
    <HelmetProvider>
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={description} />
      </Helmet>
      <div id="layout-wrapper">
        <div
          className={`main-content ${menuStore?.isCollapsed ? "ml-70" : "ml-240"}`}
        >
          <div className="page-content">
            <div className="container-fluid">
              <ErrorFallbackUI>{children}</ErrorFallbackUI>
            </div>
          </div>
        </div>
      </div>
    </HelmetProvider>
  );
}
