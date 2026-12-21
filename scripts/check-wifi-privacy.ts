// Run: bun scripts/check-wifi-privacy.ts
import { strict as assert } from "node:assert";
import { buildShareUrl, stripWifiPassword } from "../src/lib/qr-privacy";
import { decodeState } from "../src/lib/qr-utils";

const SECRET = "Rahasia-12345!";
const form = { wifiSsid: "Warung", wifiPass: SECRET, wifiEnc: "WPA", wifiHidden: false };
const state = { type: "wifi", form, color: "#000", caption: "Hai" };

// (a) draft as written to storage
const stored = JSON.stringify(stripWifiPassword(state));
assert(!stored.includes(SECRET), "draft leaks password");
assert(stored.includes("Warung"), "draft lost SSID");
// old stored draft scrubbed on load
const old = stripWifiPassword(JSON.parse(JSON.stringify(state)));
assert.equal((old.form as typeof form).wifiPass, "");

// (b) share link
const url = buildShareUrl("https://qr.example/", state);
const enc = url.split("#s=")[1];
assert(enc && !url.includes(SECRET), "url leaks password");
const dec = decodeState<typeof state>(enc)!;
assert.equal(dec.form.wifiPass, "");
assert.equal(dec.form.wifiSsid, "Warung");
assert.equal(dec.caption, "Hai");
// input not mutated
assert.equal(state.form.wifiPass, SECRET);
console.log("OK: draft and share link carry no WiFi password");
