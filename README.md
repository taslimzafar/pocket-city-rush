# Pocket City Rush

Open index.html in a modern browser. No install, build step or internet connection required.

Match the front car to Rose, Sun or Bay using the three buttons or arrow keys. The timer starts on your first turn. A timeout or wrong turn costs a heart. From level three, routes rotate every four deliveries. Press Escape to pause.

Earn five coins per delivery on level completion plus ten for each spare heart. Spend coins in Build to fill six city lots. Progress is stored in this browser when local storage is available.

## Development

The standalone HTML contains the Canvas renderer, controls and game logic. Run `node --test` with Node 22 to simulate play. For a local web preview run `python -m http.server 8080 --bind 127.0.0.1` and visit http://127.0.0.1:8080.

This prototype has no accounts, tracking, ads or payments.
