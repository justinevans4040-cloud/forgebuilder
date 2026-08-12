import http from "node:http";
import { createRequire } from "node:module";
import { createLaunchToken, encodeLaunchUri, verifyLaunchToken } from "../packages/terminal-forge-sdk/dist/index.js";

const require = createRequire(import.meta.url);
const tf = require("../../terminal-forge/electron/tfLaunch.cjs");

const received = [];
const server = http.createServer((req, res) => {
  if (req.method === "OPTIONS") {
    res.writeHead(204, { "Access-Control-Allow-Origin": "*" });
    res.end();
    return;
  }
  if (req.method !== "POST" || req.url !== "/evidence") {
    res.writeHead(404);
    res.end();
    return;
  }
  const chunks = [];
  req.on("data", (c) => chunks.push(c));
  req.on("end", () => {
    received.push(JSON.parse(Buffer.concat(chunks).toString("utf8")));
    res.writeHead(200, { "Content-Type": "application/json", "Access-Control-Allow-Origin": "*" });
    res.end(JSON.stringify({ ok: true }));
  });
});

await new Promise((resolve) => server.listen(17321, "127.0.0.1", resolve));

try {
  const token = await createLaunchToken({
    appId: "ai-ml",
    lessonId: "sample-lesson-01",
    scenarioId: "tf-ai-ml-foundations-01",
    locale: "en",
    learnerId: "roundtrip-learner",
  });
  const uri = encodeLaunchUri(token);
  const sdkClaims = await verifyLaunchToken(token);
  const tfClaims = tf.parseLaunchUri(uri);
  if (tfClaims.scenario_id !== "tf-ai-ml-foundations-01") {
    throw new Error("TF parser scenario mismatch");
  }
  if (tfClaims.launch_id !== sdkClaims.launch_id) {
    throw new Error("launch_id mismatch between SDK and TF");
  }

  const evidence = tf.createLabEvidence({
    launchId: tfClaims.launch_id,
    scenarioId: tfClaims.scenario_id,
    checkId: "complete-practice",
    detail: "roundtrip",
  });
  await tf.postEvidence(evidence);
  await new Promise((r) => setTimeout(r, 100));
  if (received.length !== 1) throw new Error(`expected 1 evidence POST, got ${received.length}`);
  if (received[0].scenario_id !== "tf-ai-ml-foundations-01") throw new Error("evidence scenario mismatch");
  if (!received[0].checks?.[0]?.passed) throw new Error("evidence check not passed");
  console.log("TF evidence round-trip OK");
  console.log(`uri_prefix=${uri.slice(0, 32)}`);
  console.log(`launch_id=${tfClaims.launch_id}`);
} finally {
  server.close();
}
