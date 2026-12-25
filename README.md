<p align="center">
  <a href="https://pocket-city-rush-tz.springycycle8.chatgpt.site/"><img src="./skyline-banner.png" alt="Pocket City Rush · Skyline 1.0 — Three lanes, seven seconds" width="100%"></a>
</p>
<p align="center">
  <a href="https://pocket-city-rush-tz.springycycle8.chatgpt.site/"><img src="./play-now.png" width="260" alt="🎮 Play Now"></a>
</p>
<p align="center">
  <a href="https://pocket-city-rush-tz.springycycle8.chatgpt.site/">🎮 <b>Play Now</b></a> ·
  <a href="https://pocket-city-rush-tz.springycycle8.chatgpt.site/#daily">Daily Sprint</a> ·
  <a href="https://taslimzafar.itch.io/pocket-city-rush">Play on itch.io</a>
</p>
<p align="center">
  <img src="./rush-badges.svg" width="400" alt="5 modes · 10 junctions · Touch and keyboard">
</p>

# Pocket City Rush

Three cars are waiting. One road just turned red. **Which car do you send first?**

Match the symbol on the front car to **◆ Rose**, **● Sun** or **▲ Bay**. Watch the signs as they move. A wrong turn or a timeout costs a heart. Deliver cars to earn coins, then spend them on your waterfront city.

<p align="center">
  <a href="https://pocket-city-rush-tz.springycycle8.chatgpt.site/"><img src="./rush-hour.gif" width="640" alt="Gameplay showing cars leaving the three queues and turning onto matching roads"></a>
</p>

## Pick your shift

| Mode | Objective |
| --- | --- |
| **Rush Hour** | Each lane has its own seven-second deadline. Empty a packed lane for a bonus. |
| **Campaign** | Work through ten junctions and upgrade buildings for a campaign bonus. |
| **Zen** | Practice turns without a timer. |
| **Endless** | Keep the intersection moving and beat your personal best. |
| **Daily Sprint** | Try the challenge for the current UTC day. |

Unlock car styles at **10, 35 and 100 deliveries**. Each city contract pays once per local save.

## Controls

| Action | Keyboard | Touch or mouse |
| --- | --- | --- |
| Choose a Rush Hour lane | <kbd>A</kbd> <kbd>B</kbd> <kbd>C</kbd> | Select the lane |
| Send a car left, up or right | <kbd>←</kbd> <kbd>↑</kbd> <kbd>→</kbd> | Select the matching sign |
| Pause | <kbd>Esc</kbd> | Select Pause |

**Tip** — When a red light blocks your route, wait for green, use **Swap** to change cars or spend **Freeze** to buy time.

| Waterfront junction | Polar Bay |
| :---: | :---: |
| [![Three queues at the waterfront intersection](./junction.png)](./junction.png) | [![Polar Bay gameplay](./polar-bay.png)](./polar-bay.png) |

## Where progress lives

Play immediately in a browser. Local progress stays with that browser and site when storage is available. Clearing site data removes it. The official web edition also supports manual cloud backups, profile deletion and a timed weekly race. The itch.io and offline editions keep separate local saves.

## Run locally

Download the repository and open `index.html` in a modern browser for offline play. No dependencies are needed for the game itself.

For development, use Git and Node.js 22.14 or newer.

```sh
git clone https://github.com/taslimzafar/pocket-city-rush.git
cd pocket-city-rush
node --test
node build.mjs
node portal.cjs
```

| Component | Implementation |
| --- | --- |
| [Browser game](index.html) | HTML, CSS, JavaScript and Canvas |
| [Hosted edition](worker.mjs) | JavaScript worker with a DB binding and trusted platform identity headers |
| [Portal export](portal.cjs) | ZIP only the generated `dist/portal/index.html` at the archive root |
| [Android](android/) | GitHub Actions and SDK 35 produce a debug APK and unsigned bundle |

The official website deploys separately through Sites. Never trust identity headers from an unauthenticated proxy. Race validation checks answers and timestamps but cannot prevent automation. Cloud saves are player-controlled.

<details>
<summary>Release notes for maintainers</summary>

The Android debug build includes the offline client and links to online play. Temporary signing keys mean in-place debug upgrades may fail. No production keys, advertising SDK or store purchases are bundled. Register the optional `showRewardedAd` callback only after consent and a provider reward signal. There are no cash rewards.

</details>

## Ideas for future updates

- Test touch controls on more physical phones and tablets.
- Expand authenticated backup and restore testing across devices.
- Add an optional reduced-motion setting for busy junctions.

**Enjoyed your shift?** Star this repository to find it again, or [start another round](https://pocket-city-rush-tz.springycycle8.chatgpt.site/).
