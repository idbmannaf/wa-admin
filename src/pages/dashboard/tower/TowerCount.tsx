import { useQuery } from "@tanstack/react-query";
import { getTowerInfo } from "../apis";
import MiniStat from "../mini-stat/MiniStat";
import { Card, Skeleton } from "antd";
import { Link } from "react-router-dom";
import { PRIVATE_ROUTERS } from "@/routers/private";

export default function TowerCount() {
  const getTowerResponse = useQuery({
    queryKey: ["tower-count"],
    queryFn: getTowerInfo,
    refetchInterval: 60000,
  });

  const towerInfo = getTowerResponse.data?.data;

  return (
    <Card title="Tower">
      <div className="row">
        <div className="col-md-6 col-xl-6">
          {getTowerResponse.isFetching ? (
            <Skeleton.Input active style={{ height: 90, width: 260 }} />
          ) : (
            <Link
              className="colorBlack"
              to={`${PRIVATE_ROUTERS.TOWERS_SCREEN.path}`}
            >
              <MiniStat title="Total Towers" count={towerInfo?.total ?? 0}>
                <span className="mini-stat-icon bg-success me-0 float-end">
                  <i className="fas fa-broadcast-tower"></i>
                </span>
              </MiniStat>
            </Link>
          )}
        </div>

        <div className="col-md-6 col-xl-6">
          {getTowerResponse.isFetching ? (
            <Skeleton.Input active style={{ height: 90, width: 260 }} />
          ) : (
            <Link
              className="colorBlack"
              to={`${PRIVATE_ROUTERS.TOWERS_SCREEN.path}?isOnline=false`}
            >
              <MiniStat title="Offline Towers" count={towerInfo?.offline ?? 0}>
                <span className="mini-stat-icon bg-danger me-0 float-end">
                  <i className="fas fa-broadcast-tower"></i>
                </span>
              </MiniStat>
            </Link>
          )}
        </div>

        <div className="col-md-6 col-xl-6">
          {getTowerResponse.isFetching ? (
            <Skeleton.Input className="mt-8" active style={{ height: 90, width: 260 }} />
          ) : (
            <Link
              className="colorBlack"
              to={`${PRIVATE_ROUTERS.TOWERS_SCREEN.path}?isOnline=true`}
            >
              <MiniStat title="Online Towers" count={towerInfo?.online ?? 0}>
                <span className="mini-stat-icon bg-warning me-0 float-end">
                  <i className="fas fa-broadcast-tower"></i>
                </span>
              </MiniStat>
            </Link>
          )}
        </div>
      </div>
    </Card>
  );
}
