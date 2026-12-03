/* How the game finds its server. You normally never edit this.
   "auto" (default): looks for server.json next to index.html (written by `exam-drill publish`
                     when the site is on GitHub Pages), otherwise uses /api on the same website
                     (when the Node server hosts the site itself).
   ""               : no server. Everything stays on the player's device.
   "https://x/api"  : always use this address. */
window.CONFIG = { API: "auto" };
