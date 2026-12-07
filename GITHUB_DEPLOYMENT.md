# GitHub Pages

Repository: https://github.com/exploit0101/WinnipegTowService

Website: https://winnipegcartowing.com/

Pushes to main and manual workflow runs build and deploy the static website with GitHub Actions. The workflow uses official pinned actions, Node.js 22 and the committed npm lockfile.

The build checks TypeScript, exports the production site, verifies the exported URLs/assets and runs phone/desktop browser checks before deployment. The Pages origin and base path come from Configure Pages. With the custom domain configured, the origin is https://winnipegcartowing.com and the base path is empty. Canonical URLs, sitemap, schema, internal navigation and image paths all use the domain root.

The domain is recorded in public/CNAME. The build rejects a repository-prefixed path or mismatched canonical origin when this file is present. GitHub Pages has HTTPS enforcement enabled for the approved domain certificate.

## Local static verification

```powershell
$env:CANONICAL_DOMAIN = 'https://winnipegcartowing.com'
$env:GITHUB_PAGES_BASE_PATH = ''
npm.cmd run build:pages
npm.cmd run test:pages
```

The generated site is pages-out/. Temporary builds are isolated from the normal local preview. Responsive WebP images are generated during export without enlarging the source photos. Windows RSC payload aliases preserve client-side navigation when the export is tested locally.

GitHub Pages serves static content. Phone links open the device dialer; there is no backend form. The legacy request-help URL contains an HTML redirect and a contact link for browsers without JavaScript. The separate EasyTowing configuration stays unchanged.

When changing the domain, update both public/CNAME and the GitHub Pages domain setting, enable HTTPS after its certificate is ready, then rebuild. Next.js embeds the base path in its HTML and JavaScript at build time; changing DNS or Pages settings alone does not update an existing artifact.
