import { Tooltip, Descriptions } from "antd";

interface IProps {
  batteries: any;
  className: any;
}

export default function BatteryInfo({ batteries, className }: IProps) {
  return (
    <Tooltip
      fresh
      placement="top"
      overlayInnerStyle={{
        width: "500px",
        background: "#A0A0DE",
        padding: "15px",
      }}
      title={
        batteries && batteries.length > 0 ? (
          <Descriptions column={4} title="Battery">
            {batteries &&
              batteries.map((battery: any) => (
                <>
                  <Descriptions.Item label="Number">
                    {battery?.battery_number ? battery?.battery_number : "---"}
                  </Descriptions.Item>
                  <Descriptions.Item label="Current">
                    {battery?.current ? battery?.current.toFixed(2) : "---"}
                  </Descriptions.Item>
                  <Descriptions.Item label="SOC">
                    {battery?.soc ? battery?.soc.toFixed(2) : "---"}
                  </Descriptions.Item>
                  <Descriptions.Item label="SOH">
                    {battery?.soh ? battery?.soh.toFixed(2) : "---"}
                  </Descriptions.Item>
                </>
              ))}
          </Descriptions>
        ) : (
          "Battery"
        )
      }
    >
      <div className={className} />
    </Tooltip>
  );
}
