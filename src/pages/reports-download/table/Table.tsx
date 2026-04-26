import ReportTable from "@/components/sortable-table/SortableTable";
import TableTopContent from "@/components/table-top-content/TableTopContent";
import { QueryResult, useData } from "@/hooks";
import { UtilDateHelper } from "@/utils";
import { useQuery } from "@tanstack/react-query";
import { Button, Spin, Table } from "antd";
import qs from "query-string";
import { useLocation } from "react-router-dom";
import { getAllReportsDownloadUrl } from "../apis";
import { signedUrlDownload } from "../helpers";

export default function ReportsDownloadTable() {
  const location = useLocation();
  const currentSearch: any = qs.parse(location.search);

  const reports: QueryResult = useQuery({
    queryKey: ["downloadReports", currentSearch],
    queryFn: ({ queryKey }) => getAllReportsDownloadUrl(queryKey[1]),
    refetchInterval: 30000,
  });

  const { data, meta } = useData(reports);

  function handleDownload(url: string, type: string) {
    signedUrlDownload(url, type);
  }

  return (
    <div className="card">
      <div className="card-body">
        <TableTopContent title="Reports Download Table" />

        <ReportTable
          dataSource={data ?? []}
          loading={reports.isLoading}
          showSizeChanger
          meta={meta}
          scroll={1100}
        >
          <Table.Column
            key="status"
            title="Status"
            render={(_, item: any) => <>{item?.status}</>}
            align="center"
          />
          <Table.Column
            key="type"
            title="Type"
            render={(_, item: any) => <>{item?.type}</>}
            align="center"
          />
          <Table.Column
            key="createdAt"
            title="Created At"
            align="center"
            render={(_, item: any) => (
              <>
                {UtilDateHelper.fullDataTimeHandler(item?.createdAt) ?? "N/A"}
              </>
            )}
          />
          <Table.Column
            key="updatedAt"
            title="Updated At"
            align="center"
            render={(_, item: any) => (
              <>
                {UtilDateHelper.fullDataTimeHandler(item?.updatedAt) ?? "N/A"}
              </>
            )}
          />
          <Table.Column
            key="download"
            title="Download Link"
            align="center"
            render={(_, item: any) => (
              <>
                {item.url ? (
                  <Button
                    type="link"
                    onClick={() => handleDownload(item.url, item.type)}
                  >
                    Click Here
                  </Button>
                ) : (
                  <>{item?.status === "FAILED" ? "---" : <Spin />}</>
                )}
              </>
            )}
          />
        </ReportTable>
      </div>
    </div>
  );
}
