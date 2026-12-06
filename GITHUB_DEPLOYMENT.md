# GitHub Pages

Repository: https://github.com/exploit0101/WinnipegTowService

Website: https://exploit0101.github.io/WinnipegTowService/

Pushes to main and manual workflow runs build and deploy the static website with GitHub Actions. The workflow uses official pinned actions, Node.js 22 and the committed npm lockfile.

The build checks TypeScript, exports the production site, verifies the exported URLs/assets and runs phone/desktop browser checks before deployment. The Pages origin and repository path come from Configure Pages, so canonical URLs, sitemap, schema, internal navigation and image paths share the same location.

## Local static verification

```powershell
$env:CANONICAL_DOMAIN = 'https://exploit0101.github.io'
$env:GITHUB_PAGES_BASE_PATH = '/WinnipegTowService'
npm.cmd run build:pages
npm.cmd run test:pages
```

The generated site is pages-out/. Temporary builds are isolated from the normal local preview. Responsive WebP images are generated during export without enlarging the source photos. Windows RSC payload aliases preserve client-side navigation when the export is tested locally.

GitHub Pages serves static content. Phone links open the device dialer; there is no backend form. The legacy request-help URL contains an HTML redirect and a contact link for browsers without JavaScript. No custom domain or EasyTowing configuration is changed.

If a custom domain is added later, update the GitHub Pages domain setting and rebuild so Configure Pages supplies the new origin and base path.
