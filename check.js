/* Optional: run `node check.js` to test questions.js before uploading. */
global.window = {}; require("./js/build.js"); require("./js/questions.js");
const B = require("./js/build.js"), r = B.validate(window.EXAM);
console.log(r.count + " questions built.");
if (r.errors.length) { console.log("PROBLEMS:\n" + r.errors.join("\n")); process.exit(1); } else console.log("All good.");
