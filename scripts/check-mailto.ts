import assert from "node:assert/strict";
import { buildMailto } from "../src/lib/qr-utils";
assert.equal(
  buildMailto("a@b.id", " Pesan kue ulang tahun ", "Halo & salam\n1+1"),
  "mailto:a@b.id?subject=Pesan%20kue%20ulang%20tahun&body=Halo%20%26%20salam%0A1%2B1",
);
assert.equal(buildMailto("a@b.id", "", ""), "mailto:a@b.id");
assert.equal(buildMailto("a@b.id", "", "Hai"), "mailto:a@b.id?body=Hai");
console.log("mailto ok");
