// Makes TEACHER_HASH for docs/site.js. Run: node docs/tools/teacher_hash.js "the password"
// Never write the password itself in this repo.
const key = require("crypto").pbkdf2Sync(process.argv[2], "dsa-siie-teacher", 200000, 32, "sha256").toString("hex");
// The same mix() as in site.js.
const mix = (text, seed) => {
  let a = 0xdeadbeef ^ seed, b = 0x41c6ce57 ^ seed;
  for (const ch of text) { a = Math.imul(a ^ ch.charCodeAt(0), 2654435761); b = Math.imul(b ^ ch.charCodeAt(0), 1597334677); }
  a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909);
  b = Math.imul(b ^ (b >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909);
  return (b >>> 0).toString(16).padStart(8, "0") + (a >>> 0).toString(16).padStart(8, "0");
};
console.log(mix(key, 1) + mix(key, 2));
