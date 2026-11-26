import { inject, Injectable, Type } from "@angular/core";
import { ResolvedPreformsField } from "../models";
import { PreformsRegistry } from "../registry";
import { PREFORMS_LAZY_FIELDS } from "../tokens";

@Injectable({ providedIn: "root" })
export class PreformsLoaderService {
  private cache = new Map<string, ResolvedPreformsField>();
  /** Loads in flight, so fields resolving at the same time share one loader call. */
  private pending = new Map<string, Promise<ResolvedPreformsField>>();
  private readonly lazy = inject(PREFORMS_LAZY_FIELDS, {
    optional: true,
  });

  constructor() {
    this.lazy?.forEach(({ loader, type, ...options }) => {
      PreformsRegistry.register(type, loader, options);
    });
  }

  resolve(type: string): Promise<ResolvedPreformsField> {
    const cached = this.cache.get(type);
    if (cached) return Promise.resolve(cached);

    let load = this.pending.get(type);
    if (!load) {
      load = this.load(type).finally(() => this.pending.delete(type));
      this.pending.set(type, load);
    }
    return load;
  }

  private async load(type: string): Promise<ResolvedPreformsField> {
    const metadata = PreformsRegistry.resolve(type);

    if (!metadata) return { type, component: null };

    let component: Type<any>;

    try {
      component = await metadata.loader();
    } catch (err) {
      console.warn(`Failed to load lazy field: ${type}`, err);
      return { type, component: null };
    }

    const resolved: ResolvedPreformsField = {
      component,
      type,
      validators: metadata.validators ?? [],
      asyncValidators: metadata.asyncValidators ?? [],
    };
    this.cache.set(type, resolved);
    return resolved;
  }
}
