import { inject, Injectable, Type } from "@angular/core";
import { ResolvedDynamicFormField } from "../models";
import { DynamicFormRegistry } from "../registry";
import { DYNAMIC_FORM_LAZY_FIELDS } from "../tokens";

@Injectable({ providedIn: "root" })
export class LoaderService {
  private cache = new Map<string, ResolvedDynamicFormField>();
  /** Loads in flight, so fields resolving at the same time share one loader call. */
  private pending = new Map<string, Promise<ResolvedDynamicFormField>>();
  private readonly lazy = inject(DYNAMIC_FORM_LAZY_FIELDS, {
    optional: true,
  });

  constructor() {
    this.lazy?.forEach(({ loader, type, ...options }) => {
      DynamicFormRegistry.register(type, loader, options);
    });
  }

  resolve(type: string): Promise<ResolvedDynamicFormField> {
    const cached = this.cache.get(type);
    if (cached) return Promise.resolve(cached);

    let load = this.pending.get(type);
    if (!load) {
      load = this.load(type).finally(() => this.pending.delete(type));
      this.pending.set(type, load);
    }
    return load;
  }

  private async load(type: string): Promise<ResolvedDynamicFormField> {
    const metadata = DynamicFormRegistry.resolve(type);

    if (!metadata) return { type, component: null };

    let component: Type<any>;

    try {
      component = await metadata.loader();
    } catch (err) {
      console.warn(`Failed to load lazy field: ${type}`, err);
      return { type, component: null };
    }

    const resolved: ResolvedDynamicFormField = {
      component,
      type,
      validators: metadata.validators ?? [],
      asyncValidators: metadata.asyncValidators ?? [],
    };
    this.cache.set(type, resolved);
    return resolved;
  }
}
