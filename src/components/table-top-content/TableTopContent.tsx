import { Flex, Button } from "antd";
import { useNavigate } from "react-router-dom";
import BreadCrumb from "@/components/breadcrumb/BreadCrumb";

interface IProps {
  createPath?: string;
  createTitle?: string;
  title: string;
  hideCreateButton?: boolean;
}

export default function TableTopContent({
  title,
  createTitle,
  createPath,
  hideCreateButton = false,
}: IProps) {
  const navigate = useNavigate();

  return (
    <>
      <Flex justify="space-between" align="flex-end">
        <h4 className="card-title">{title}</h4>
        {!hideCreateButton && createPath && (
          <Button
            type="primary"
            size="middle"
            className="btn btn-primary waves-effect waves-light"
            onClick={() => navigate(createPath, { replace: true })}
          >
            {createTitle}
          </Button>
        )}
      </Flex>
      <BreadCrumb />

      <br />
    </>
  );
}
