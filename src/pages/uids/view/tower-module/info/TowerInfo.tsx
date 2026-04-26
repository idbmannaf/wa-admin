import { Tooltip, Descriptions } from "antd";

interface IProps {
  tenants: any;
  className: any;
}

export default function TowerInfo({ tenants, className }: IProps) {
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
        tenants && tenants.length > 0 ? (
          <>
            <Descriptions column={3} title="Tower, Tenant Information" />

            {tenants &&
              tenants.map((tenant: any) => (
                <Descriptions
                  column={3}
                  title={`Tenant - ${tenant.tenant_name}`}
                >
                  <Descriptions.Item label="Tenant Load">
                    {tenant?.tenant_load
                      ? tenant?.tenant_load.toFixed(2)
                      : "---"}
                  </Descriptions.Item>
                  <Descriptions.Item label="DC Power">
                    {tenant?.dc_power ? tenant?.dc_power.toFixed(2) : "---"}
                  </Descriptions.Item>
                  <Descriptions.Item label="DC Voltage">
                    {tenant?.dc_voltage ? tenant?.dc_voltage.toFixed(2) : "---"}
                  </Descriptions.Item>
                </Descriptions>
              ))}
          </>
        ) : (
          "Tower, Tenant Information"
        )
      }
    >
      <div className={className} />
    </Tooltip>
  );
}
