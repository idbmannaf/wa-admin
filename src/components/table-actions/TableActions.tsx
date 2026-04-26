import { Space, Popconfirm, Tooltip } from "antd";
import { Link } from "react-router-dom";
interface IProps {
  title: string;
  editPath?: string;
  detailPath?: string;
  isDeleteBtnShow?: boolean;
  onDelete?: () => void;
}

export default function TableActions({
  editPath,
  onDelete,
  title,
  detailPath,
  isDeleteBtnShow = true,
}: IProps) {
  return (
    <Space>
      {detailPath && (
        <Tooltip title="Details">
          <Link to={detailPath} className="me-1 text-muted">
            <i className="typcn typcn-eye-outline font-size-22"></i>
          </Link>
        </Tooltip>
      )}

      {editPath && (
        <Tooltip title="Edit">
          <Link to={editPath} className="me-1 text-muted">
            <i className="typcn typcn-clipboard font-size-18"></i>
          </Link>
        </Tooltip>
      )}

      {onDelete && isDeleteBtnShow &&(<Popconfirm
        title={`Delete the ${title}`}
        description={`Are you sure to delete this ${title}?`}
        onConfirm={onDelete}
        okText="Yes"
        cancelText="No"
      >
        <Tooltip title="Delete">
          <a title="Delete" className="text-muted">
            <i className="typcn typcn-document-delete font-size-18"></i>
          </a>
        </Tooltip>
      </Popconfirm>)}
    </Space>
  );
}
