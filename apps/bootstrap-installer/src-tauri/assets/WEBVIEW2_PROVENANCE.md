# Microsoft Edge WebView2 Evergreen Standalone Installer (x64)

- Official source: <https://msedge.sf.dl.delivery.mp.microsoft.com/filestreamingservice/files/dce095bb-66f3-4fd6-b0f0-fe4592ee7bc4/MicrosoftEdgeWebView2RuntimeInstallerX64.exe> (Microsoft WebView2 x64 standalone download)
- Official guidance: <https://learn.microsoft.com/microsoft-edge/webview2/concepts/distribution>
- Retrieved: 2026-12-28
- Build-only file: `MicrosoftEdgeWebView2RuntimeInstallerX64.exe`
- Size: 295,200,992 bytes
- SHA-256: `3676000D661EF2532B384D985C4E508862F3F7C0426A9E7C66895C28D9F0C8AC`
- Windows Authenticode: `Valid`, `Microsoft Corporation`, signer thumbprint `1C74821BF8D0EC04326C05EAED18ADB3841B44F9`

`npm run tauri:build` fetches and verifies these exact bytes on the Windows build machine before Tauri builds the app-target Setup. The large build input is ignored by Git; an absent, changed, or unsigned input fails the build. Rust embeds the pinned bytes into the single Windows x64 Setup EXE and verifies their SHA-256 again before installing WebView2 on a clean host. Customer Setup does not download WebView2 from Microsoft. The online common Setup still downloads the authenticated Youtab Runtime release from its configured Youtab release endpoint. The separate offline Runtime edition has its own delivery and qualification path.

The Tauri `offlineInstaller` configuration covers future MSI/NSIS bundling; the shipped app-target EXE uses the pre-Tauri embedded prerequisite path.
