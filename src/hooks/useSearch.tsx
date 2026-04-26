import { useSearch } from "@/state/search";
import { useLocation } from "react-router-dom";
import qs from "query-string";

export default function useSearchParams() {
  const location = useLocation();

  const { search } = useSearch((state: any) => {
    return {
      search: state.search,
    };
  });

  const searchQueries = { ...qs.parse(location.search), ...qs.parse(search) };
  delete searchQueries.tableColumns;

  return searchQueries;
}
