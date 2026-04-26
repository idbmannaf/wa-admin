import { Pagination } from "antd";
import type { PaginationProps } from "antd";

interface IProps {
  data:  any;
}

export default function CustomPagination({ data }: IProps) {
  const itemRender: PaginationProps["itemRender"] = (
    _,
    type,
    originalElement
  ) => {
    if (type === "prev") {
      return <a>Previous</a>;
    }
    if (type === "next") {
      return <a>Next</a>;
    }
    return originalElement;
  };
  return <Pagination total={data?.count ?? 1} itemRender={itemRender} />;
}
