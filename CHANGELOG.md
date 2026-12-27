# Changelog

## 1.0.6

- Review a simulated public export and retry draft replacement when a Windows preview temporarily holds the file.

## 1.0.5

- Require YYYY-MM-DD dates and HH:MM times for publication and show “DATE TO COME” for invalid calendar dates.
- Keep the initial draft ID stable across reads before the first save.
- Use the draft’s selected paper size for SVG flier exports, including MCP exports.

## 1.0.4

- Clear an earlier save error when the latest draft saves successfully. Keep unrelated alerts visible.

## 1.0.3

- Keep newer edits marked unsaved when an earlier save finishes.
- Ask before replacing a draft with a backup and show details when a backup cannot be opened.
- Use the same editable draft fields for the local MCP create and update tools.

## 1.0.2

- Guide first-time users through offline editing and flier export, and confirm when a project backup has been restored.
- Link fictional examples to the local editor and reserve calendar and map actions for real drafts.

## 1.0.1

- Update Vite to 7.3.8 for the [upstream development-server advisory](https://github.com/vitejs/vite/security/advisories/GHSA-p4f5-76q4-ffq7).
- Apply a 128-element ceiling to local stdio tool arguments and verify the complete supported nested input through the actual SDK.
- Report the source package version during MCP initialization and check the extracted portable package's matching version.
- Mark both read-only generated-page tools as returning untrusted organizer-provided content.

## 1.0.0

- Define the v1 local-editor, generated-material, reviewed-publishing and assistant-tool contract with installation, upgrade, backup recovery and extension guides.
- Apply the available MCP SDK and source-map-js dependency fixes with a frozen lockfile.
- Verify invalid import, failed-save recovery, exact draft persistence across a server restart, backup restoration, all material downloads and a freshly generated public page.
- Execute both real native WebMCP tools and all six real local MCP stdio tools.
- Build and verify separate source and Windows x64 portable ZIPs, checksums and fresh consumer installations before release publication.

The publication protocol and version-1 project schema remain compatible with 0.1.1. Current publication tests use controlled GitHub responses; the October 2 authenticated Pages run remains historical evidence.

## 0.1.1

Preserve cancellation/postponement/completion notices in fictional exports and revoke QR-bearing new downloads after failed live-site verification.

## 0.1.0

Initial local editor, printable materials, reviewed GitHub Pages publisher and assistant tools.

