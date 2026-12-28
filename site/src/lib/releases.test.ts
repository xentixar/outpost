import { strict as assert } from "node:assert";
import { describe, it } from "node:test";
import { classifyAsset, classifyReleaseAssets } from "./releases.ts";

describe("classifyAsset", () => {
  it("maps linux packages", () => {
    assert.equal(classifyAsset("Outpost_1.0.0_amd64.deb"), "linux-deb");
    assert.equal(classifyAsset("Outpost_1.0.0_amd64.AppImage"), "linux-appimage");
  });

  it("maps windows installers", () => {
    assert.equal(classifyAsset("Outpost_1.0.0_x64_en-US.msi"), "windows-msi");
    assert.equal(classifyAsset("Outpost_1.0.0_x64-setup.exe"), "windows-exe");
  });

  it("maps macos by arch", () => {
    assert.equal(classifyAsset("Outpost_1.0.0_aarch64.dmg"), "macos-arm");
    assert.equal(classifyAsset("Outpost_1.0.0_x64.dmg"), "macos-intel");
    assert.equal(classifyAsset("Outpost_1.0.0_x86_64.dmg"), "macos-intel");
    assert.equal(classifyAsset("Outpost_1.0.0.dmg"), "macos-arm");
  });

  it("returns null for unknown assets", () => {
    assert.equal(classifyAsset("checksums.txt"), null);
    assert.equal(classifyAsset("Outpost.app.tar.gz.sig"), null);
  });

  it("ignores .rpm and auto-updater .app.tar.gz artifacts", () => {
    assert.equal(classifyAsset("Outpost-1.1.0-1.x86_64.rpm"), null);
    assert.equal(classifyAsset("Outpost.app_aarch64.tar.gz"), null);
    assert.equal(classifyAsset("Outpost.app_x64.tar.gz"), null);
  });
});

describe("classifyReleaseAssets", () => {
  it("keeps first match per platform", () => {
    const out = classifyReleaseAssets([
      {
        name: "Outpost_1.0.0_amd64.deb",
        browser_download_url: "https://example.com/a.deb",
        size: 10,
      },
      {
        name: "Outpost_1.0.0_amd64-alt.deb",
        browser_download_url: "https://example.com/b.deb",
        size: 20,
      },
    ]);
    assert.equal(out.length, 1);
    assert.equal(out[0].url, "https://example.com/a.deb");
  });
});
