import { SchematicsException, chain, type Rule, type Tree } from "@angular-devkit/schematics";
import {
  addDependency,
  addRootProvider,
  readWorkspace,
  DependencyType,
  ExistingBehavior,
} from "@schematics/angular/utility";

export interface NgAddOptions {
  project?: string;
  renderer?: "native" | "material";
}

/** Versions written to the app's package.json. Keep in step with this package's peers. */
const PREFORMS_TS = "^1.0.0";
const ANGULAR_MATERIAL = "^21.0.0";

const PROVIDERS = {
  native: { fn: "provideNativeForms", from: "@preforms/angular/native" },
  material: { fn: "provideMaterialForms", from: "@preforms/angular/material" },
} as const;

/**
 * `ng add @preforms/angular`: adds `@preforms/ts` (a peer dependency the package manager
 * does not install for you), Angular Material when asked for, and the renderer's provider
 * to the application's root providers.
 */
export function ngAdd(options: NgAddOptions): Rule {
  return async (tree: Tree) => {
    const renderer = options.renderer ?? "native";
    const provider = PROVIDERS[renderer];
    if (!provider) {
      throw new SchematicsException(`Unknown renderer "${renderer}": use "native" or "material".`);
    }
    const project = await resolveProject(tree, options.project);

    const rules: Rule[] = [
      addDependency("@preforms/ts", PREFORMS_TS, {
        type: DependencyType.Default,
        existing: ExistingBehavior.Skip,
      }),
    ];
    if (renderer === "material") {
      rules.push(
        addDependency("@angular/material", ANGULAR_MATERIAL, {
          type: DependencyType.Default,
          existing: ExistingBehavior.Skip,
        }),
      );
    }
    rules.push(
      addRootProvider(project, ({ code, external }) =>
        code`${external(provider.fn, provider.from)}()`,
      ),
    );
    return chain([
      ...rules,
      (_host, context) => {
        context.logger.info(`Preforms: registered ${provider.fn}() in the root providers of "${project}".`);
      },
    ]);
  };
}

async function resolveProject(tree: Tree, requested?: string): Promise<string> {
  const workspace = await readWorkspace(tree);
  if (requested) {
    if (!workspace.projects.has(requested)) {
      throw new SchematicsException(`Project "${requested}" is not in angular.json.`);
    }
    return requested;
  }
  const apps = [...workspace.projects.entries()].filter(([, p]) => p.extensions["projectType"] === "application");
  if (apps.length === 1) return apps[0][0];
  throw new SchematicsException(
    apps.length === 0
      ? "No application found in angular.json."
      : `Several applications found (${apps.map(([n]) => n).join(", ")}): pass --project.`,
  );
}
