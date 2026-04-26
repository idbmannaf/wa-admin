import { getReportUrl } from "@/pages/reports-download/apis";
import { PRIVATE_ROUTERS } from "@/routers/private";
import { useMutation } from "@tanstack/react-query";
import { Button, message } from "antd";
import qs from "query-string";
import { useLocation, useNavigate } from "react-router-dom";
interface IProps {
    filters?: {
        companyId?: string;
        startDate?: string;
        endDate?: string;
        timezone?: string;
    };
}

export default function DownloadOfflineHistoryList({ filters }: IProps) {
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
        // Get filters from props or URL
        const currentSearch = qs.parse(location.search);
        delete currentSearch?.tableColumns;

        const searchParams: any = { ...currentSearch };

        // Transform date field names (startDate -> fromDate, endDate -> toDate)
        if (currentSearch?.startDate) {
            searchParams["fromDate"] = currentSearch?.startDate;
            delete searchParams?.startDate;
        }

        if (currentSearch?.endDate) {
            searchParams["toDate"] = currentSearch?.endDate;
            delete searchParams?.endDate;
        }

        // Use passed filters or fallback to URL params
        const finalFilters = filters || { ...searchParams };

        // Ensure timezone is included
        if (!finalFilters?.timezone) {
            finalFilters.timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
        }

        // Transform the filters for API
        const transformedFilters = transformFiltersForAPI(finalFilters);

        reportUrl.mutate({
            filters: transformedFilters,
            type: "TOWER_OFFLINE_HISTORY",
        });
    }

    // Function to transform filters for API
    function transformFiltersForAPI(filters: any) {
        const transformed: any = { ...filters };

        // Transform date field names (startDate -> fromDate, endDate -> toDate)
        if (transformed.startDate) {
            transformed.fromDate = transformed.startDate;
            delete transformed.startDate;
        }

        if (transformed.endDate) {
            transformed.toDate = transformed.endDate;
            delete transformed.endDate;
        }

        // Ensure timezone is included
        if (!transformed.timeZone) {
            transformed.timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
        }

        // Remove undefined/null values
        Object.keys(transformed).forEach(key => {
            if (transformed[key] === undefined || transformed[key] === null || transformed[key] === "") {
                delete transformed[key];
            }
        });

        return transformed;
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
