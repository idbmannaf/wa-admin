import qs from "query-string";
import { useLocation, useNavigate } from "react-router-dom";
import { Button, message } from "antd";
import { getReportUrl } from "@/pages/reports-download/apis";
import { useMutation } from "@tanstack/react-query";
import { PRIVATE_ROUTERS } from "@/routers/private";

export default function DownloadAlarmListData() {
  const location = useLocation();
  const navigate = useNavigate();

  /** Reports POST */
  const reportUrl = useMutation({
    mutationFn: getReportUrl,
    onSuccess: () => {
      navigate(PRIVATE_ROUTERS.REPORTS_DOWNLOAD_SCREEN.path);
    },
    onError: (error: any) => {
      message.error(error?.response?.data?.error);
    },
  });

  function handleDownload() {
    const currentSearch = qs.parse(location.search);
    delete currentSearch?.tableColumns;

    const searchParams: any = { ...currentSearch };

    if (currentSearch?.startDate) {
      searchParams["fromDate"] = currentSearch?.startDate;
      delete searchParams?.startDate;
    }

    if (currentSearch?.endDate) {
      searchParams["toDate"] = currentSearch?.endDate;
      delete searchParams?.endDate;
    }

    const filters = { ...searchParams };

    if (filters?.isActive) {
      filters.isActive = filters.isActive === "true" ? true : false;
    }

    reportUrl.mutate({
      filters,
      type: "ALARM_HISTORY",
    });
  }

  return (
    <Button
      className="btn btn-primary waves-effect waves-light"
      type="primary"
      onClick={handleDownload}
      loading={reportUrl.isPending}
    >
      Download
    </Button>
  );
}
