import { useState, useEffect } from "react";
import { Form, Input, Select } from "antd";
import { useParams } from "react-router-dom";
import { useQuery, useMutation } from "@tanstack/react-query";
import FromDrawer from "@/components/drawer/FormDrawer";
import { PRIVATE_ROUTERS } from "@/routers/private";
import * as Hooks from "@/hooks";
import * as uidsApi from "../apis";
import * as uidsType from "../type";

const uidStatusOptions: { label: string; value: uidsType.UidStatusType }[] = [
  { label: "Active", value: "active" },
  { label: "Inactive", value: "inactive" },
  { label: "Blocked", value: "blocked" },
  { label: "Expired", value: "expired" },
  { label: "Lost", value: "lost" },
];

export default function UidsDrawer() {
  const [error, setError] = useState<undefined | any>(undefined);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);

  const isCreate = Hooks.usePath(PRIVATE_ROUTERS.UIDS_CREATE_SCREEN.path);

  const { id } = useParams();

  const createEditUid = useMutation({
    mutationFn: isCreate
      ? uidsApi.createUid
      : uidsApi.editUid,
    onSuccess: () => {
      setIsSubmitted(true);
      setError(undefined);
    },
    onError: (error: any) => {
      setError(error?.response?.data?.error);
    },
  });

  const uid: Hooks.QueryResult = useQuery({
    queryKey: ["uid", id],
    queryFn: ({ queryKey }) => uidsApi.getUidById(queryKey[1]),
    enabled: !isNaN(Number(id)),
  });

  console.log(uid);
  const { data: uidData, error: uidError } = Hooks.useData(uid);
  Hooks.useEditPageTitle(uidData?.uid);

  useEffect(() => {
    setError(uidError);
  }, [uidError]);

  const onFinish = (values: any) => {
    createEditUid.mutate(isCreate ? values : { id: Number(id), ...values });
  };

  const onClose = () => {
    setIsSubmitted(false);
  };

  return (
    <FromDrawer
      title={isCreate ? "Create Uid" : "Edit Uid"}
      basePath={PRIVATE_ROUTERS.UIDS_SCREEN}
      error={error}
      buttonLoading={createEditUid.isPending}
      buttonDisabled={uid.isLoading}
      onFinish={onFinish}
      onClose={onClose}
      isSubmitted={isSubmitted}
      isCreate={isCreate}
      data={
        !isCreate && {
          uid: uidData?.uid,
          cardHolderName: uidData?.cardHolderName,
          cardHolderNid: uidData?.cardHolderNid,
          cardHolderMobile: uidData?.cardHolderMobile,
          cardHolderEmail: uidData?.cardHolderEmail,
          cardHolderAddress: uidData?.cardHolderAddress,
          status: uidData?.status || "inactive",
        }
      }
    >
      <Form.Item
        label="UID"
        name="uid"
        rules={[
          {
            required: true,
            message: "Please input UID!",
          },
        ]}
      >
        <Input />
      </Form.Item>
      <Form.Item
        label="Card Holder Name"
        name="cardHolderName"
        rules={[
          {
            required: true,
            message: "Please input card holder name!",
          },
        ]}
      >
        <Input />
      </Form.Item>

      <Form.Item label="NID" name="cardHolderNid">
        <Input />
      </Form.Item>

      <Form.Item label="Mobile" name="cardHolderMobile">
        <Input />
      </Form.Item>

      <Form.Item label="Email" name="cardHolderEmail">
        <Input />
      </Form.Item>

      <Form.Item label="Address" name="cardHolderAddress">
        <Input.TextArea />
      </Form.Item>

      <Form.Item label="Status" name="status">
        <Select options={uidStatusOptions} />
      </Form.Item>

    </FromDrawer>
  );
}
