import { Tooltip } from "antd";
import styles from "./Grid.module.scss";
import TowerInfo from "../info/TowerInfo";
import PowerInfo from "../info/PowerInfo";
import BatteryInfo from "../info/BatteryInfo";
import SolarInfo from "../info/SolarInfo";
import Video from "@/assets/video/grid.mp4";

interface IProps {
  data: any;
}

export default function Grid({ data }: IProps) {
  return (
    <div className={styles.towerModule}>
      <div>
        <video
          height={"500px"}
          autoPlay
          loop
          muted
          className={styles.towerImage}
        >
          <source src={Video} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </div>

      <SolarInfo className={styles.solar} solar={data?.solar} />

      <Tooltip
        overlayInnerStyle={{
          background: "#A0A0DE",
        }}
        fresh
        placement="top"
        title={<div>Genrator, DG information</div>}
      >
        <div className={styles.generator} />
      </Tooltip>

      <Tooltip
        overlayInnerStyle={{
          background: "#A0A0DE",
        }}
        fresh
        placement="top"
        title={<div>Rectifier</div>}
      >
        <div className={styles.rectifier} />
      </Tooltip>

      <Tooltip
        overlayInnerStyle={{
          background: "#A0A0DE",
        }}
        fresh
        placement="top"
        title={<div>BTS Rack</div>}
      >
        <div className={styles.btsRack} />
      </Tooltip>

      <PowerInfo
        title="AC MDB, AC power information"
        acPower={data?.acPower}
        type="grid"
        className={styles.acPower}
      />

      <TowerInfo tenants={data?.tenants} className={styles.tower} />

      <BatteryInfo batteries={data?.batteries} className={styles.battery} />
    </div>
  );
}
