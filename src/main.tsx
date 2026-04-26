import { disableReactDevTools } from "@fvilers/disable-react-devtools";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { message } from "antd";
import { StrictMode } from "react";
import ReactDOM from "react-dom/client";
import App from "./App.tsx";

import "@/assets/css/app.min.scss";
import "@/assets/css/bootstrap.min.scss";
import "@/assets/css/c3.min.scss";
import "@/assets/css/icons.min.scss";
import "@/index.scss";
import "@/theme.scss";
import "@/utils.scss";

if (import.meta.env.PROD) {
  disableReactDevTools();
}

// Create a client
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // @ts-ignore err: unknown -> err: AxiosError
      retry: (failureCount, err: AxiosError) => {
        if (err.response?.status === 401) {
          return false; // do not retry, trigger error
        }

        // otherwise, restore default
        const defaultRetry = new QueryClient().getDefaultOptions().queries?.retry;

        return Number.isSafeInteger(defaultRetry)
          ? failureCount < (defaultRetry as number ?? 0)
          : false;
      },
      // @ts-ignore err: unknown -> err: AxiosError
      onError: (err: AxiosError) => {
        if (err.response?.status === 401) {
          // clean up session state and prompt for login
          message.error(err?.message);
        }
      },
    },
  },
});

ReactDOM.createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <App />
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  </StrictMode>
);
