import { Tooltip, Descriptions } from "antd";

interface IProps {
  solar: any;
  className: any;
}

export default function SolarInfo({ solar, className }: IProps) {
  return (
    <Tooltip
      fresh
      placement="top"
      overlayInnerStyle={{
        width: "300px",
        background: "#A0A0DE",
        padding: "15px",
      }}
      title={
        solar ? (
          <Descriptions column={1} title="Solar">
            <>
              <Descriptions.Item label="Daily Energy Yield">
                {solar?.daily_energy_yield
                  ? solar?.daily_energy_yield.toFixed(2)
                  : "---"}
              </Descriptions.Item>
              <Descriptions.Item label="Month Generation">
                {solar?.month_generation
                  ? solar?.month_generation.toFixed(2)
                  : "---"}
              </Descriptions.Item>
              <Descriptions.Item label="Pv1 Input power">
                {solar?.pv1_input_power
                  ? solar?.pv1_input_power.toFixed(2)
                  : "---"}
              </Descriptions.Item>
              <Descriptions.Item label="Pv2 Input power">
                {solar?.pv2_input_power
                  ? solar?.pv2_input_power.toFixed(2)
                  : "---"}
              </Descriptions.Item>
              <Descriptions.Item label="Pv3 Input power">
                {solar?.pv3_input_power
                  ? solar?.pv3_input_power.toFixed(2)
                  : "---"}
              </Descriptions.Item>
              <Descriptions.Item label="Total Energy Yield">
                {solar?.total_energy_yield
                  ? solar?.total_energy_yield.toFixed(2)
                  : "---"}
              </Descriptions.Item>
            </>
          </Descriptions>
        ) : (
          "Solar"
        )
      }
    >
      <div className={className} />
    </Tooltip>
  );
}
