export interface PreformsSubmitEvent<T = unknown> {
  data: FormData;
  raw: T;
  action?: string | null;
  method?: string | null;
}
