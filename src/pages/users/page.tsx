import { Tabs, Card, Button, Col, Row } from "antd";
import type { TabsProps } from "antd";
import { useNavigate } from "react-router-dom";
import { PRIVATE_ROUTERS } from "@/routers/private";
import PageFormat from "@/components/page-format/PageFormat";
import SendInvitation from "./send-invitation/SendInvitation";

const items: TabsProps["items"] = [
  {
    key: "1",
    label: "List of Members",
    children: "List of Members",
  },
  {
    key: "2",
    label: "List of Invitation",
    children: "List of Invitation",
  },
];

export default function MemberPage() {
  const navigate = useNavigate();
  const onChange = (key: string) => {
    console.log(key);
  };

  return (
    <PageFormat title="Member | Sarbs" description="Member Page">
      <Card>
        <Row>
          <Col span={8}>
            <Tabs defaultActiveKey="1" items={items} onChange={onChange} />
          </Col>
          <Col span={1} offset={13}>
            <Button
              type="primary"
              className="btn btn-primary waves-effect waves-light"
              onClick={() =>
                navigate(PRIVATE_ROUTERS.USER_INVITATION_SCREEN.path)
              }
            >
              Send Invitation
            </Button>
          </Col>
        </Row>
        <SendInvitation />
      </Card>
    </PageFormat>
  );
}
