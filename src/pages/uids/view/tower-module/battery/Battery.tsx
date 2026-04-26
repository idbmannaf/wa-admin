import { Tooltip } from "antd";
import styles from "./Battery.module.scss";
import TowerInfo from "../info/TowerInfo";
import BatteryInfo from "../info/BatteryInfo";
import SolarInfo from "../info/SolarInfo";
import Video from "@/assets/video/battery.mp4";

interface IProps {
  data: any;
}

export default function Battery({ data }: IProps) {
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

      {/* <Tooltip
        overlayInnerStyle={{
          background: "#A0A0DE",
        }}
        fresh
        placement="top"
        title="Solar"
      >
        <div className={styles.solar} />
      </Tooltip> */}

      <SolarInfo className={styles.solar} solar={data?.solar} />

      <Tooltip
        overlayInnerStyle={{
          background: "#A0A0DE",
          color: "black",
        }}
        fresh
        placement="top"
        title="Genrator, DG information"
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

      <Tooltip
        overlayInnerStyle={{
          background: "#A0A0DE",
        }}
        fresh
        placement="top"
        title={<div>AC MDB, AC power information</div>}
      >
        <div className={styles.acPower} />
      </Tooltip>

      <TowerInfo className={styles.tower} tenants={data?.tenants} />

      <BatteryInfo batteries={data?.batteries} className={styles.battery} />
    </div>
  );
}
