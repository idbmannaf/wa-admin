import { useParams } from "react-router-dom";
import { getPowerSummary } from "../../apis";
import { useQuery } from "@tanstack/react-query";
import { QueryResult, useData } from "@/hooks";
import Battery from "./battery/Battery";
import Generator from "./generator/Generator";
import Grid from "./grid/Grid";
import Solar from "./solar/Solar";
import None from "./none/None";
import useTowerDetailsStore from "@/state/towerDetails";

export default function TowerModule() {
  const { id } = useParams();
  const tower: any = useTowerDetailsStore();
  const towerDetails = tower?.towerDetails;

  const powerSummary: QueryResult = useQuery({
    queryKey: ["tower-power-summary"],
    queryFn: () => getPowerSummary(id),
    enabled: !!id,
  });
  const { data } = useData(powerSummary);

  if (!towerDetails?.isActive) {
    return <None data={data} />;
  } else {
    if (data && data.powerSource === 1) {
      return <Grid data={data} />;
    }
    if (data && data.powerSource === 2) {
      return <Generator data={data} />;
    }
    if (data && data.powerSource === 3) {
      return <Battery data={data} />;
    }
    if (data && data.powerSource === 4) {
      return <Solar data={data} />;
    }
  }
}
