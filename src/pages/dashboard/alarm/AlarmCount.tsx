import { useQuery } from "@tanstack/react-query";
import { getCriticalAlarms, getMajorAlarms, getMinorAlarms } from "../apis";
import MiniStat from "../mini-stat/MiniStat";
import { Link } from "react-router-dom";
import { PRIVATE_ROUTERS } from "@/routers/private";
import { Card, Skeleton } from "antd";
import { useData } from "@/hooks";

export default function AlarmCount() {
  const criticalAlarms = useQuery({
    queryKey: ["alarms-critical"],
    queryFn: getCriticalAlarms,
    refetchInterval: 60000,
  });

  const { meta: criticalMeta } = useData(criticalAlarms);

  const majorAlarms = useQuery({
    queryKey: ["alarms-major"],
    queryFn: getMajorAlarms,
    refetchInterval: 60000,
  });

  const { meta: majorMeta } = useData(majorAlarms);

  const minorAlarms = useQuery({
    queryKey: ["alarms-minor"],
    queryFn: getMinorAlarms,
    refetchInterval: 60000,
  });

  const { meta: minorMeta } = useData(minorAlarms);

  return (
    <Card title="Alarms">
      <div className="row">
        <div className="col-md-6 col-xl-6">
          {criticalAlarms.isFetching ? (
            <Skeleton.Input active style={{ height: 90, width: 260 }} />
          ) : (
            <Link
              className="colorBlack"
              to={`${PRIVATE_ROUTERS.ALARMS_SCREEN.path}?isActive=true&severityType=critical`}
            >
              <MiniStat
                title="Critical Alarms"
                count={criticalMeta?.count ?? 0}
              >
                <span className="mini-stat-icon bg-danger me-0 float-end">
                  <i className="ion ion-md-notifications"></i>
                </span>
              </MiniStat>
            </Link>
          )}
        </div>

        <div className="col-md-6 col-xl-6">
          {majorAlarms.isFetching ? (
            <Skeleton.Input active style={{ height: 90, width: 260 }} />
          ) : (
            <Link
              className="colorBlack"
              to={`${PRIVATE_ROUTERS.ALARMS_SCREEN.path}?isActive=true&severityType=major`}
            >
              <MiniStat title="Major Alarms" count={majorMeta?.count ?? 0}>
                <span className="mini-stat-icon bg-warning me-0 float-end">
                  <i className="ion ion-md-notifications"></i>
                </span>
              </MiniStat>
            </Link>
          )}
        </div>

        <div className="col-md-6 col-xl-6">
          {minorAlarms.isFetching ? (
            <Skeleton.Input className="mt-8" active style={{ height: 90, width: 260 }} />
          ) : (
            <Link
              className="colorBlack"
              to={`${PRIVATE_ROUTERS.ALARMS_SCREEN.path}?isActive=true&severityType=minor`}
            >
              <MiniStat title="Minor Alarms" count={minorMeta?.count ?? 0}>
                <span className="mini-stat-icon bg-success me-0 float-end">
                  <i className="ion ion-md-notifications"></i>
                </span>
              </MiniStat>
            </Link>
          )}
        </div>
      </div>
    </Card>
  );
}
