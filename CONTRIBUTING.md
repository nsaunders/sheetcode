# Contributing

Use the Node.js version in [`.nvmrc`](.nvmrc). Run `npm ci` to install the
dependencies and Git hooks. See
[the `next` workflow](.github/workflows/next.yml) for the individual checks and
their commands.

## Commit messages

Use `<type>: brief description of change`. Use `breaking` for incompatible
package changes, `feat` for compatible features, `fix` for defects, and `misc`
for other changes. Write the description in lowercase without ending
punctuation.

Briefly explain the change in the body using complete sentences. Use a bulleted
list only for multiple distinct changes. Match the PR title and description to
the commit header and body.

## Releases

Merge PRs into `next` with merge commits. Only those first-parent merges count
toward the version and release notes. `next` publishes `x.y.z-next.N` to npm’s
`next` dist-tag. Promote through a PR titled `misc: release latest` from `next`
to `latest`, also using a merge commit. `breaking`, `feat`, and `fix` trigger
major, minor, and patch bumps; `misc` alone doesn’t trigger a stable release.
After publishing a stable release, the workflow merges `latest` back into `next`
and restores the preview README. This sync does not publish to npm. The next PR
merged into `next` starts a new preview from the stable version.

### First release setup

1. Push both branches and the seed tag `v0.0.0` to the public GitHub repo. Set
   `next` as the default branch. Enable merge commits with **Pull request
   title** as the default message, and disable squash and rebase merges. The
   seed tag is only for version calculation, not an npm release. Creating either
   branch does not trigger publishing.
2. Install a GitHub App on the repo with write access to Contents and Pull
   requests. Set the repository variable `RELEASE_BOT_APP_ID` and the secret
   `RELEASE_BOT_PRIVATE_KEY`. If rulesets restrict pushes to the release
   branches or tags, allow the app to bypass those restrictions.
3. npm requires the package to exist before configuring trusted publishing. For
   the first preview, run the commands below on `next`, then configure
   `release.yml` as a trusted publisher with direct `npm publish` permission.
   Restore the GitHub README after packing. Push the recorded release commit and
   tag, create its GitHub prerelease, then open the first promotion PR.

```sh
output=$(mktemp)
GITHUB_OUTPUT="$output" npm run calculate-version -- next
version=$(sed -n 's/^NEW_VERSION=//p' "$output")
rm "$output"
npm version "$version" --no-git-tag-version
npm run release-content -- "v$version"
git add package.json package-lock.json README.md
git commit -m "misc: release v$version"
git tag "v$version"
npm run release-content -- "v$version" --npm
npm publish --access public --tag next
git restore README.md
```

If automated publishing stops after pushing a release commit and tag, rerun the
failed publish step manually from the tagged commit rather than calculating a
new version for the same release. Use the same channel and regenerate the npm
README before publishing.
