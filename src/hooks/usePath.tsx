import { useLocation } from "react-router-dom";

const usePath = (path: string) => {
  const location = useLocation();

  return path === location.pathname;
};

export default usePath;
