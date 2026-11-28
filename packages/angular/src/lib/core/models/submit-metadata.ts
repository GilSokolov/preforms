export interface SubmitMetadata {
  action?: string | null;
  method?: string | null;
  enctype?: string | null;
  target?: string | null;
  buttonData?: Record<string, string | boolean>;
}
