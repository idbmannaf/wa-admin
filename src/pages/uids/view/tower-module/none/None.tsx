import { Tooltip, Image } from "antd";
import Tower from "@/assets/images/grid.png";
import styles from "./style.module.scss";
import TowerInfo from "../info/TowerInfo";
import PowerInfo from "../info/PowerInfo";
import BatteryInfo from "../info/BatteryInfo";
import SolarInfo from "../info/SolarInfo";

interface IProps {
  data: any;
}

export default function None({ data }: IProps) {
  return (
    <div className={styles.towerModule}>
      <Image src={Tower} className={styles.towerImage} preview={false} />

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
