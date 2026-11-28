# Changesets

Describe each user-facing change with a changeset, in the same PR as the change:

```sh
pnpm changeset
```

Pick the packages and the bump (patch, minor, major), then write one or two lines for
the changelog. Commit the generated `.changeset/*.md` file.

To release, see "Releasing" in the root README: `pnpm version-packages`, review and
merge, then tag with `pnpm release:tag` and push the tags. The tag push publishes.
