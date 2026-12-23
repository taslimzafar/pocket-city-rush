# Pocket City Rush · Skyline 1.0 web

Open index.html for offline play. Tap a symbol or use the left, up and right arrow keys. Escape pauses. Red signals briefly close a road, so wait or swap the next car. Freeze buys time. Upgrade buildings for a campaign bonus.

In Rush Hour, choose a lane with A, B or C or tap a lane, then select a destination. Each queue has its own seven-second front-car deadline. Clearing a full lane earns a bonus. Unlock styles at 10, 35 and 100 deliveries. City contracts pay once per local save.

Campaign progresses through ten layouts. Zen offers untimed route practice. Endless tracks a personal best. Daily offers a UTC challenge. The hosted edition also supports manual cloud backups, profile deletion and a timed weekly race.

## Development

Use Node 22.14 or newer. Run node --test and node build.mjs. The standalone client is in index.html. worker.mjs serves the compiled page and requires a DB binding and trusted platform identity headers. Never expose it behind an unauthenticated identity proxy. The web game is published separately through Sites. Android builds use SDK 35 in Actions. The debug APK includes the offline client and links to the hosted game for online play.

## Release gates

Test on real devices and authenticated accounts. Race scoring checks answers and timestamps but does not prevent automation. Cloud saves are player-controlled. No advertising SDK, store purchases or production signing credentials are bundled. The optional showRewardedAd callback must only be registered after consent and a provider reward signal. No cash rewards.

## Distribution

For browser portals, run node portal.cjs and ZIP only dist/portal/index.html at the archive root. The portable edition runs without a server and links to the official web game for online features. Use #daily to open the UTC challenge. The Android workflow produces an offline debug APK and an unsigned store preparation bundle. APK signing keys are temporary. Do not rely on in-place updates across debug builds.
