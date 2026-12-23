# Pocket City Rush · Rush Hour beta

Open index.html for offline play. Tap a symbol or use the left, up and right arrow keys. Escape pauses. Red signals briefly close a road, so wait or swap the next car. Freeze buys time. Upgrade buildings for a campaign bonus.

Campaign progresses through ten layouts. Zen offers untimed route practice. Endless tracks a personal best. Daily offers a UTC challenge. The hosted edition also supports manual cloud backups, profile deletion and a timed weekly race.

## Development

Use Node 22.14 or newer. Run node --test and node build.mjs. The standalone client is in index.html. worker.mjs serves the compiled page and requires a DB binding and trusted platform identity headers. Never expose it behind an unauthenticated identity proxy. The web game is published separately through Sites. Android builds use SDK 35 in Actions. The debug APK includes the offline client and links to the hosted game for online play.

## Release gates

Test on real devices and authenticated accounts. Race scoring checks answers and timestamps but does not prevent automation. Cloud saves are player-controlled. No advertising SDK, store purchases or production signing credentials are bundled. The optional showRewardedAd callback must only be registered after consent and a provider reward signal. No cash rewards.
