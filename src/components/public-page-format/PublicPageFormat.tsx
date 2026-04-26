import { Helmet, HelmetProvider } from "react-helmet-async";
import { useNavigate } from "react-router-dom";
import ErrorFallbackUI from "@/components/error-boundary/ErrorBoundary";
import Particles from "@/components/particles/Particles";
import LOGO from "@/assets/images/logo_black.png";
interface IProps {
  title: string;
  description: string;
  children: React.ReactNode;
}

export default function PublicPageFormat({
  children,
  title,
  description,
}: IProps) {
  const navigate = useNavigate();

  return (
    <HelmetProvider>
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={description} />
      </Helmet>

      <Particles />

      <div className="wrapper-page account-page-full">
        <div className="card shadow-none">
          <div className="card-block">
            <div className="account-box">
              <div className="card-box shadow-none p-4">
                <div className="p-2">
                  <div className="text-center mt-4">
                    <a onClick={() => navigate("/", { replace: true })}>
                      <img src={LOGO} height="60" alt="logo" />
                      <sub className=" font-weight-bold">Admin</sub>
                    </a>
                  </div>
                  <ErrorFallbackUI>{children}</ErrorFallbackUI>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </HelmetProvider>
  );
}
