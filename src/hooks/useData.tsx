export default function UseData(props: any) {
  const { data, error } = props;
  const dataResponse = data?.data?.data;
  const metaResponse = data?.data?.meta;
  const errorResponse: any = error?.response?.data?.error;
  return {
    data: dataResponse,
    meta: metaResponse,
    error: errorResponse,
  };
}
