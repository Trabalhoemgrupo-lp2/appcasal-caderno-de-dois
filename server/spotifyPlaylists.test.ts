import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const source = readFileSync(
  resolve(process.cwd(), "server/spotifyPlaylists.ts"),
  "utf8"
);

describe("criação privada de playlist Spotify", () => {
  it("solicita somente o escopo de escrita para playlists privadas", () => {
    expect(source).toContain('const PLAYLIST_SCOPE = "playlist-modify-private"');
    expect(source).toContain('public: false');
  });

  it("redireciona apenas para a URL Spotify validada após criar a playlist", () => {
    expect(source).toContain(
      'if (!playlistResponse.ok || !url || !/^https:\\/\\/(open\\.spotify\\.com|spotify\\.link)\\//.test(url))'
    );
    expect(source).toContain("res.redirect(url);");
  });
});
