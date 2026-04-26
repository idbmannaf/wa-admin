import { useEffect } from "react";
import { useBreadCrumb } from "@/state/breadcrumb";

const useEditPageTitle = (title: string) => {
  const { addEditPageTitle } = useBreadCrumb((state: any) => {
    return {
      addEditPageTitle: state.addEditPageTitle,
    };
  });

  useEffect(() => {
    addEditPageTitle(title);
  }, [title]);
};

export default useEditPageTitle;
