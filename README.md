# Cold Bore

[Play Cold Bore](https://drewsephski.github.io/cold-bore/) · Desktop browser • WebGL 2 • Keyboard and mouse or trackpad

![Cold Bore key art](assets/cover.webp)

**Northline** pits two snipers against each other across a snowy gap. A glint exposes a player who stays scoped while facing the opponent. Lead the shot and watch your stamina. On a 160 m shot a stationary target sees impact in about 0.2 seconds, with roughly 20 cm of drop.

**Meridian Bank** pits a robber against a hunter. Stand still within the marked area and hold E for four seconds at the vault. Carry the cash back to the exit and hold E for 1.5 seconds. A kill wins the round for either side. The hunter also wins on timeout. Roles alternate each round. First to three wins the match.

Choose a starting weapon before a solo heist or in the private lobby. Your browser remembers the selection. Heist weapons have independent magazines, and switching cancels an unfinished reload. A new round replenishes every weapon. Northline always uses the M-24.

The slow-motion replay follows the final projectile between its recorded origin and impact. The camera reconstructs its arc and interpolates enemy movement over the flight. Turn replays off in Settings. At match end, check your accuracy and damage, or request a rematch in the same room.

Choose a solo mode and difficulty, or use **Private match → Host match**. Send the invite link to a friend. They choose **Join match** and both players ready up. Keep the host tab active. Play with trusted friends only. Direct connections can reveal network addresses to the other player. Closing a tab ends the session.

| Input | Action |
| --- | --- |
| Trackpad, mouse or arrow keys | Look around |
| WASD | Move |
| Tap Space or hold right click | Aim. Switch Space to hold in settings. |
| F or left click | Fire. Hold for automatic fire with the Draco. |
| 1, 2, 3, 4 | AR-15, pistol, M-24 sniper, Draco in Bank Heist |
| Enter | Skip the shot replay locally |
| Shift | Sprint forward or hold breath while scoped |
| C | Hold to crouch |
| R | Reload |
| E | Hold to open the vault or extract |
| Escape | Release mouse and open menu. Online play continues. |

## Development

Use Node 22+ and npm. Run `npm ci`, then `npm start` and open http://localhost:4173. Run `npm test` for simulation tests. Run `npm run build` to regenerate the GitHub Pages build in docs and the portable HTML in dist. Commit docs alongside source changes. Pages serves main from /docs. The offline file includes Three.js and both game assets. Private rooms require internet.

Three.js renders procedural geometry. The 60 Hz simulation handles movement, aim, projectiles, hit zones and round state. Distances are meters. The model uses constant horizontal velocity and gravity, without drag, wind or penetration. The bot uses line of sight, reaction delays and grid navigation. Direct multiplayer uses PeerJS (loaded on demand from jsDelivr) and its free cloud signaling service. The host simulates both players. This is a prototype for friendly matches, with no dedicated server, ranked anti-cheat, lag compensation or mid-match reconnect. A failed initial connection gets one retry while the host keeps its code. Restrictive networks may prevent joining.

Original menu artwork and field sound effects were generated for this game. Three.js is distributed under the MIT license included in the bundled script.

## LAN fallback

If your network blocks WebRTC, start a single copy with `npm start`. On both computers open the same server using its LAN address, for example `http://192.168.1.10:4173/` if that is the host’s address. Both players should use that address instead of localhost for shareable invitations. Use **Private match** as usual. The included server relays WebSocket messages between two clients, and the host browser still simulates the match. Use it on a trusted private network. The hosted and LAN lobby systems are separate.

If mouse capture is unavailable, moving the mouse within the window still aims. Use the arrow keys for larger turns. Escape opens the in-game menu.
