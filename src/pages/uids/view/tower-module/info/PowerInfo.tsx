import { Tooltip, Descriptions } from "antd";

interface IProps {
  title: string;
  acPower: any;
  type: string;
  className: any;
}

export default function PowerInfo({ title, acPower, className }: IProps) {
  return (
    <Tooltip
      fresh
      placement="top"
      overlayInnerStyle={{
        width: "600px",
        background: "#A0A0DE",
        padding: "15px",
        color: "#ffffff",
      }}
      title={
        acPower && Object.keys(acPower).length > 0 ? (
          <Descriptions column={3} title={title}>
            <Descriptions.Item label="Current Phase A">
              {acPower?.current_phase_a
                ? acPower?.current_phase_a.toFixed(2)
                : "---"}
            </Descriptions.Item>
            <Descriptions.Item label="Current Phase B">
              {acPower?.current_phase_b
                ? acPower?.current_phase_b.toFixed(2)
                : "---"}
            </Descriptions.Item>
            <Descriptions.Item label="Current Phase C">
              {acPower?.current_phase_c
                ? acPower?.current_phase_c.toFixed(2)
                : "---"}
            </Descriptions.Item>
            <Descriptions.Item label="Voltage Phase A">
              {acPower?.voltage_phase_a
                ? acPower?.voltage_phase_a.toFixed(2)
                : "---"}
            </Descriptions.Item>
            <Descriptions.Item label="Voltage Phase B">
              {acPower?.voltage_phase_b
                ? acPower?.voltage_phase_b.toFixed(2)
                : "---"}
            </Descriptions.Item>
            <Descriptions.Item label="Voltage Phase C">
              {acPower?.voltage_phase_c
                ? acPower?.voltage_phase_c.toFixed(2)
                : "---"}
            </Descriptions.Item>
            <Descriptions.Item label="Frequency">
              {acPower?.frequency ? acPower?.frequency.toFixed(2) : "---"}
            </Descriptions.Item>
            <Descriptions.Item label="Power Factor">
              {acPower?.power_factor ? acPower?.power_factor.toFixed(2) : "---"}
            </Descriptions.Item>
          </Descriptions>
        ) : (
          title
        )
      }
    >
      <div className={className} />
    </Tooltip>
  );
}
