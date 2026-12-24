# Cold Bore · Zero Hour

[Play v0.3 on GitHub Pages](https://drewsephski.github.io/cold-bore/) · WebGL 2 · Desktop keyboard and mouse or trackpad

![Cold Bore key art](assets/cover.webp)

## Quick start

In **Northline**, watch for lens glint on the far roof. Bullets take roughly 0.2 seconds to cross 160 m, with about 20 cm of drop. A head or torso hit with the M-24 ends the round.

In **Meridian Bank**, follow the marker down the steps to the vault. Stop and hold E for four seconds, then carry the money back to the marked exit and hold E for 1.5 seconds. Either player can also win by elimination. The hunter wins on timeout. Sides alternate until one player wins three rounds. Later rounds use either side exit.

Use the outer ramps to reach the raised galleries. At the east security desk, hold Q for a view of the atrium or press E to cut or restore power. Shutters near the steps toggle with E. Glass dividers and teller screens break when hit.

Play against Ghost, Reaper or Sentinel, or let Wildcard randomly pick a style each round. The bots use sight, sound, short-term memory and a navigation grid. Difficulty changes reaction time, tracking and accuracy.

| Default input | Action |
| --- | --- |
| Trackpad, mouse or arrows | Look |
| WASD | Move |
| Space or right mouse | Toggle aim or hold right mouse. Switch Space to hold in Settings. |
| F or left mouse | Fire. Hold for automatic fire with the Draco. |
| 1 / 2 / 3 / 4 | AR-15 / pistol / M-24 / Draco in Bank Heist |
| Shift | Sprint forward or steady your aim |
| C / R / I | Crouch / reload / inspect |
| E / Q | Interact / view security camera |
| Enter | Skip the replay locally |
| Esc | Open menu. Online play continues. |

The service record stores recent matches, personal stats and cosmetic sleeve unlocks locally in this browser. Older wins and losses are retained, while detailed stats start with v0.3. Settings include graphics quality, field of view, aim speed by weapon, key remapping and a minimal HUD. Some prompts show default bindings.

## Play a friend

Choose **Private match** and enter a nickname. Pick the game, host and copy the invite link. Your friend opens it and selects **Join match**. Both players ready up. Keep both tabs active. Both can request a rematch after the result.

- **Encrypted relay (beta)** uses a shared public EMQX test broker over WSS on port 8084. The 16-character invitation in the URL fragment is a shared secret. Game messages are encrypted before publishing. Participants with the code can read or forge room traffic. The broker can see connection metadata. Share only with a trusted friend, avoid personal information, and expect variable delay, quotas or outages. The client attempts to rejoin after brief socket loss while both tabs stay open.
- **Direct** uses eight-character codes, PeerJS from jsDelivr and WebRTC. This can be faster, but restrictive networks may block it and peers may see each other's network addresses. If a room fails, host a new room using the other mode.
- **LAN** runs from the bundled server. Run `npm start` once and open that computer's LAN URL with port 4173 on both devices. Use only on a trusted network.

The host simulates both players at 60 Hz. The guest predicts movement and interpolates remote poses. Historical target positions compensate for up to 180 ms of delay. This is a prototype for private games. There is no ranked anti-cheat, host migration or recovery after closing the tab. The replay combines a short local pose buffer and a reconstructed trajectory from the finishing shot's recorded endpoints.

## Development and verification

Node 22+ and npm. Run `npm ci`, `npm test` and `npm start`. Open http://localhost:4173. Use `npm run build` to update the static docs directory and standalone dist/Cold-Bore.html. Publish main from /docs. The portable file includes graphics and sound. Online matches require internet.

The test suite covers simulation, bots, level interactions, motion, replay, profiles, the relay and two LAN clients. GitHub Actions also runs scripts/pair.mjs on separate host and guest runners. It accelerates the simulation between score checks, drops and reconnects a socket and runs both modes. A separate job starts two Chrome browsers on one runner using the static release files. It checks an invite, opposing roles, ready status, live play, ammo changes on both sides and a guest weapon switch. These checks do not measure frame pacing or home network performance. For a one-machine relay smoke test use `node scripts/online.mjs`.

### Optional dedicated relay

The included Cloudflare Worker is an alternative to the shared test broker. From worker/ run `npx wrangler deploy` with an authorized Workers account. Set the endpoint in src/endpoint.js to the resulting wss:// hostname ending in .workers.dev without a trailing slash, rebuild, and publish docs. The Worker restricts browser origins to this game's GitHub Pages site. Each Durable Object admits one host and one guest socket and forwards only bounded frames. This changes the room transport. Match simulation stays on the host.

## Credits

Original procedural geometry, materials, rig and animation. Menu artwork and sound effects generated for this game. Three.js is distributed under the MIT license in the bundled script.
