# Cold Bore · Deadfall

[Play v0.5 on GitHub Pages](https://drewsephski.github.io/cold-bore/) · WebGL 2 · Desktop keyboard and mouse or trackpad

![Cold Bore key art](assets/cover.webp)

## New in 0.5

**Deadfall** is the default arena. Leave your spawn to cross the frozen creek, move through the timber lodges or take cover in the garages. Windows shatter when struck. All three competitive formats share the same slopes, cover and sight lines. The other three arenas still use separate decks.

Press **V** for 4×, 8× or 12× magnification and **B** to rotate through MRAD, Duplex and Chevron. Settings remembers your preferences. The rifle comes off the shoulder to cycle the bolt. Hold Shift while scoped to keep sight of your target or choose Stay scoped under Bolt action.

Start with **Balanced** on a laptop. Enable Performance display under Settings to see frame rate and internal rendering width. Performance disables shadows. High adds a second camera for the view outside the optic. Cinematic raises the resolution ceiling and adds moving shadows at Deadfall. The renderer reduces internal resolution during sustained slow frames, switches to single-camera magnification at low resolution and gradually recovers when there is headroom.

## Quick start

Open **Private match** to host a sniper battle on the encrypted relay. Pick 1v1, 2v2 or free-for-all and copy the invite link from the lobby. Anyone with the link can join an open seat. Friends select **Join match**, vote for an arena and ready up. Click once inside the match for mouse capture.

- **1v1** starts with two players. **2v2** starts with four, alternating Alpha and Bravo in join order. Teammates share their score and cannot hurt one another.
- **Free-for-all** starts once all connected players are ready, with a minimum of two. Wait for everyone to join before readying up. Each sniper starts in an independent sector.
- **Elimination** gives each player one life per 65-second round. First to five wins. **Respawn** gives you another life after 2.5 seconds, with brief protection until you fire. First to 15 eliminations wins. **Hardcore** gives you one life per 150-second round, ten spare rounds and no hip-fire crosshair. First to three wins.
- **Northline**, **Blackridge** and **Afterhours** share the same basic deck proportions with different cover, scenery and lighting. Look for glint on opposing roofs. Bullets take roughly 0.2 seconds to cross 160 m, with about 20 cm of drop. A head or torso hit with the M-24 eliminates a player.

### Tune your aim

Under **Sniper duel**, select **Practice range**. You can also warm up from a private sniper lobby. If you are ready, the match takes over when all players are ready. Press Esc to leave the range. No practice results enter your service record.

Use the backslash key to switch mouse and trackpad profiles. Minus and plus adjust look speed. The square bracket keys adjust sniper zoom sensitivity. Settings are saved on this device. With the scope multiplier at 1, screen travel at the center stays consistent through zoom. Wait for the scope to settle. Breath, recoil, bullet flight and drop still apply.

### Bank Heist · 1v1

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

## Connections and rematches

Use a nickname and keep the host tab active. After an online sniper match, vote to return to the same lobby. When a guest leaves, the remaining players can use the same link to invite a replacement. A new room is required to change the match format. Bank and direct duels offer a two-player rematch.

- **Encrypted relay (beta)** uses a shared public EMQX test broker over WSS on port 8084. The 20-character sniper or 16-character bank invitation in the URL fragment is a shared secret. Game messages are encrypted before publishing. Participants with the code can read or forge room traffic. The broker can see connection metadata. Share only with a trusted friend, avoid personal information, and expect variable delay, quotas or outages. The client attempts to rejoin after brief socket loss while the tabs stay open.
- **Direct (1v1)** uses eight-character codes, PeerJS from jsDelivr and WebRTC. This can be faster, but restrictive networks may block it and peers may see each other's network addresses. If a room fails, host a new room using the other mode.
- **LAN (1v1)** runs from the bundled server. Run `npm start` once and open that computer's LAN URL with port 4173 on both devices. Use only on a trusted network.

The host simulates all players at 60 Hz. Guests predict local movement and interpolate remote poses. Each trigger press has a sequence number and is retried briefly until the simulation acknowledges it. Historical target positions compensate for up to 180 ms of delay. This is a prototype for private games. There is no ranked anti-cheat, host migration or recovery after closing the tab. The replay combines a short local pose buffer and a reconstructed trajectory from the finishing shot's recorded endpoints.

## Development and verification

Node 22+ and npm. Run `npm ci`, `npm test` and `npm start`. Open http://localhost:4173. Use `npm run build` to update the static docs directory and standalone dist/Cold-Bore.html. To test larger internet rooms locally, serve docs with a static server on localhost instead of the LAN server. Publish main from /docs. The portable file includes graphics and sound. Online matches require internet.

The test suite covers simulation, bots, level interactions, motion, replay, profiles, the relay and two LAN clients. GitHub Actions also runs scripts/pair.mjs on separate host and guest runners. It accelerates the simulation between score checks, drops and reconnects a socket and runs both modes. A separate job starts two Chrome browsers on one runner using the static release files. It checks an invite, opposing roles, ready status, live play, ammo changes on both sides and a guest weapon switch. The macOS job captures the rendered operator, Deadfall range, zoom settings and bolt sequence using Chrome with software WebGL. It does not measure performance on a physical Apple GPU. The sniper jobs use two, three and four Chrome sessions to follow clipboard invites and confirm a guest shot in each format. A simulated broker also tests room capacity, voting and rematches. These checks do not measure frame pacing or home network performance. For a one-machine relay smoke test use `node scripts/online.mjs`.

### Optional dedicated relay

The included Cloudflare Worker is an alternative to the shared test broker. From worker/ run `npx wrangler deploy` with an authorized Workers account. Set the endpoint in src/endpoint.js to the resulting wss:// hostname ending in .workers.dev without a trailing slash, rebuild, and publish docs. The Worker restricts browser origins to this game's GitHub Pages site. Each Durable Object admits one host and up to three guest sockets and forwards only bounded frames. This changes the room transport. Match simulation stays on the host.

## Credits

The compressed Blender model pack includes independently animated weapon parts, a skinned operator and a first-person glove rig. Run `blender -b -t 2 -P art/kit.py` with Blender 4.3 from the project root to regenerate it, then rebuild. Runtime motion uses procedural joint poses and two-bone arm reach. Lightweight original models remain available if asset loading fails.

Original geometry and animation. Menu art, terrain materials, mountain panoramas, spruce foliage, wind, snow steps and other effects generated for this game. Three.js is distributed under the MIT license in the bundled script.
