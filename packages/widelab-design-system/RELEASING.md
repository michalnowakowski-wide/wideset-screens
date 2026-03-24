### Publishing

#### Prerequisites

**Create GitHub Personal Access Token**

1. Go to [GitHub Settings](https://github.com/settings/tokens) → Developer settings → Personal access tokens → Tokens (classic)
2. Click "Generate new token (classic)"
3. Name it (e.g., "npm-publish")
4. Select scopes:
   - `write:packages` (required to publish)
   - `read:packages` (required to install)
   - `delete:packages` (optional, to delete packages)
5. Generate and **copy the token** (you won't see it again!)

#### Publishing Steps

1. Authenticate with GitHub Packages:

   ```bash
   npm login --scope=@widelab-development --registry=https://npm.pkg.github.com
   ```

   When prompted:
   - **Username**: Your GitHub username
   - **Password**: Paste your personal access token (NOT your GitHub password)
   - **Email**: Your GitHub email address

2. Publish the package:

   ```bash
   npm publish
   ```

   The package will be published to: `https://github.com/widelab-development/widelab-design-system/packages`

   **Note**: The package is automatically private when published to GitHub Packages (free for private packages).

### Versioning

Before publishing the package, you can use:

- `npm version patch` - for bug fixes (1.0.0 → 1.0.1)
- `npm version minor` - for new features (1.0.0 → 1.1.0)
- `npm version major` - for breaking changes (1.0.0 → 2.0.0)

This automatically updates `package.json` and creates a git tag.

**For now, until we develop all components from Figma:**

- keep the major version 0.x.x
- update the minor version when adding a new component
- update the patch version when updating/fixing some component