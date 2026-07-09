# dom-is-weak

A Web Component that fades its text color from a start color to an end color over a configurable duration (default: black → white over 3 minutes).

## Setup

Requires [Node.js](https://nodejs.org/) and [mkcert](https://github.com/FiloSottile/mkcert) (for a browser-trusted local HTTPS certificate).

1. Install mkcert (if not already installed):
   ```
   choco install mkcert
   ```
2. Generate the local certificate:
   ```
   npm run certs
   ```
   This installs mkcert's local CA (if not already trusted on this machine) and writes `certs/localhost.pem` and `certs/localhost-key.pem`. These files are gitignored — each developer generates their own.
3. Start the HTTPS server:
   ```
   npm run serve
   ```
   Serves the repo at `https://localhost:4321`.

## Testing the component

1. With the server running, open `https://localhost:4321` in a browser. `index.html` contains sample usage:
   ```html
   <dom-is-weak duration="4">Default black to white, 4 seconds</dom-is-weak>
   <dom-is-weak start-color="red" end-color="blue" duration="4">Custom red to blue, 4 seconds</dom-is-weak>
   <dom-is-weak>Default timing: 3 minutes, black to white</dom-is-weak>
   <dom-is-weak start-color="green" end-color="yellow" duration="4" cycle>Cycling green to yellow, 4 seconds</dom-is-weak>
   ```
2. Watch the text color transition. To check progress without waiting, open devtools and inspect the computed `color` of a `<dom-is-weak>` element, or check `document.getAnimations()`.
3. To test a specific configuration, add an element to `index.html` (or a scratch HTML file that imports `dom-is-weak.js`) with the attributes you want to verify:
   - `start-color` — CSS color to start from (default `#000000`)
   - `end-color` — CSS color to fade to (default `#ffffff`)
   - `duration` — fade time in seconds (default `180`)
   - `cycle` — boolean attribute; when present, the fade alternates start → end → start indefinitely instead of stopping at `end-color`
4. Reloading the page restarts the fade from `start-color`. Changing an attribute at runtime (e.g. via devtools) restarts the fade from the current `start-color` as well.

## Usage

```html
<script type="module" src="./dom-is-weak.js"></script>

<dom-is-weak>Fades black to white over 3 minutes</dom-is-weak>
<dom-is-weak start-color="navy" end-color="orange" duration="10">Custom fade</dom-is-weak>
<dom-is-weak start-color="navy" end-color="orange" duration="10" cycle>Continuously cycling fade</dom-is-weak>
```
