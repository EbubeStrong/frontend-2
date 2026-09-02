export interface AxiosServerOptions<TParams = Record<string, unknown>, TData = unknown> {
  params?: TParams;
  data?: TData;
  headers?: Record<string, string>;
}
