#!/usr/bin/env node

import crypto from "node:crypto";
import {spawnSync} from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import process from "node:process";
import {validate} from "../validate-requirements-intake-alignment.mjs";

const root = process.cwd();
const configSource = "requirements/intake-governance-config.json";
const manifestSource = "requirements/intakes/series/tinycalc-delivery/manifest.json";
const coverageSource = "requirements/traceability/requirements-coverage.json";
const fixtureSource = "scripts/tests/linked-intake-evidence";
const temp = fs.mkdtempSync(path.join(os.tmpdir(), "tinycalc-requirements-"));
const normalize = (value) => value.replace(/^\uFEFF/, "").replace(/\r\n?/g, "\n");
const digest = (value) => crypto.createHash("sha256").update(normalize(value)).digest("hex");

function fixture(name, source, mutate) {
  const value = JSON.parse(fs.readFileSync(path.join(root, source), "utf8"));
  mutate(value);
  const target = path.join(temp, `${name}.json`);
  fs.writeFileSync(target, JSON.stringify(value, null, 2) + "\n");
  return target;
}

function expectFailure(name, options, pattern) {
  const errors = validate({root, ...options});
  if (!errors.some((error) => pattern.test(error))) {
    throw new Error(`${name} did not fail as expected: ${errors.join("; ")}`);
  }
}

if (validate({root}).length !== 0) throw new Error("positive fixture failed");
expectFailure("duplicate target", {
  manifestPath: fixture("duplicate-target", manifestSource, (value) =>
    value.orderedTargets.push({...value.orderedTargets[0]})),
}, /unique active targets/);
expectFailure("archive target", {
  manifestPath: fixture("archive-target", manifestSource, (value) => {
    value.orderedTargets[8].path = "requirements/intakes/archive/Missing.md";
  }),
}, /directory and series targets differ|archive or backlog/);
expectFailure("multiple eligible", {
  manifestPath: fixture("multiple-eligible", manifestSource, (value) => {
    const candidates = value.orderedTargets.filter((target) => target.status !== "Completed");
    if (candidates.length < 2) throw new Error("fixture needs two incomplete targets");
    candidates[0].status = "Eligible";
    candidates[1].status = "Eligible";
  }),
}, /at most one explicitly Eligible/);
expectFailure("schema 1 missing eligible", {
  manifestPath: fixture("schema1-no-eligible-manifest", manifestSource, (value) => {
    value.orderedTargets.forEach((target) => {if (target.status === "Eligible") target.status = "Pending";});
  }),
  configPath: fixture("schema1-missing-eligible-config", configSource, (value) => {
    value.schemaVersion = "1.0";
    value.activeIntakeCount = JSON.parse(fs.readFileSync(path.join(root, manifestSource), "utf8"))
      .orderedTargets.length;
    value.archiveIntakeCount = 0;
    value.preferredNext = JSON.parse(fs.readFileSync(path.join(root, manifestSource), "utf8"))
      .orderedTargets.find((target) => target.status !== "Completed").path;
  }),
}, /preferredNext requires exactly one explicitly Eligible/);
expectFailure("schema 1 mismatched eligible", {
  configPath: fixture("schema1-mismatched-eligible-config", configSource, (value) => {
    const manifest = JSON.parse(fs.readFileSync(path.join(root, manifestSource), "utf8"));
    const candidates = manifest.orderedTargets.filter((target) => target.status !== "Completed");
    if (candidates.length < 2) throw new Error("fixture needs two incomplete targets");
    value.schemaVersion = "1.0";
    value.activeIntakeCount = manifest.orderedTargets.length;
    value.archiveIntakeCount = 0;
    value.preferredNext = candidates[0].path;
  }),
  manifestPath: fixture("schema1-mismatched-eligible-manifest", manifestSource, (value) => {
    value.orderedTargets.forEach((target) => {if (target.status === "Eligible") target.status = "Pending";});
    const candidates = value.orderedTargets.filter((target) => target.status !== "Completed");
    if (candidates.length < 2) throw new Error("fixture needs two incomplete targets");
    candidates[1].status = "Eligible";
  }),
}, /preferredNext must match the explicitly Eligible target/);
expectFailure("stale hash", {
  manifestPath: fixture("stale-hash", manifestSource, (value) => {
    value.orderedTargets[0].normalizedSha256 = "0".repeat(64);
  }),
}, /target hash drift/);
expectFailure("cycle", {
  manifestPath: fixture("cycle", manifestSource, (value) => {
    value.dependencies.push({
      from: value.orderedTargets[5].path,
      to: value.orderedTargets[0].path,
      kind: "HardCompletionGate",
      binding: true,
    });
    value.roots = value.roots.filter((item) => item !== value.orderedTargets[0].path);
  }),
}, /cycle/);
expectFailure("dangling target", {
  manifestPath: fixture("dangling", manifestSource, (value) => {
    value.orderedTargets[8].path = "requirements/intakes/active/Missing.md";
  }),
}, /directory and series targets differ|target is missing/);
// Die Zuordnung muss den geprüften Text binden. / Bind coverage to reviewed content.
expectFailure("coverage hash drift", {
  coveragePath: fixture("coverage-drift", coverageSource, (value) => {
    value.requirements[0].sourceNormalizedSha256 = "0".repeat(64);
  }),
}, /coverage target mismatch/);
expectFailure("duplicate requirement", {
  coveragePath: fixture("duplicate-requirement", coverageSource, (value) => {
    value.requirements[1].requirementId = value.requirements[0].requirementId;
  }),
}, /unique requirement IDs/);
expectFailure("missing owner", {
  coveragePath: fixture("missing-owner", coverageSource, (value) => {
    const openRequirement = value.requirements.find((item) =>
      ["Open", "PartiallySatisfied"].includes(item.status));
    if (!openRequirement) throw new Error("fixture has no open requirement to clear");
    openRequirement.proposedOwnerGroup = "N/A";
  }),
}, /lacks owner/);

// Abgeschlossene Mitglieder und historische Receipts duerfen die aktive Menge nicht aufblasen.
// Completed members and historical receipts must not inflate the active inventory.
expectFailure("completed member active", {
  manifestPath: fixture("completed-active", manifestSource, (value) => {
    value.orderedTargets.find((target) => target.status === "Eligible").status = "Completed";
  }),
}, /lifecycle collection mismatch/);
expectFailure("pending member archived", {
  manifestPath: fixture("pending-archived", manifestSource, (value) => {
    value.orderedTargets.find((target) => target.status === "Completed").status = "Pending";
  }),
}, /lifecycle collection mismatch/);
expectFailure("unknown lifecycle", {
  manifestPath: fixture("unknown-lifecycle", manifestSource, (value) => {
    value.orderedTargets[0].status = "Finished";
  }),
}, /unknown lifecycle/);
expectFailure("missing eligible", {
  manifestPath: fixture("missing-eligible", manifestSource, (value) => {
    value.orderedTargets.forEach((target) => {if (target.status === "Eligible") target.status = "Pending";});
  }),
}, /requires exactly one explicitly Eligible/);

const lifecycleRoot = path.join(temp, "lifecycle");
const liveManifest = JSON.parse(fs.readFileSync(path.join(root, manifestSource), "utf8"));
const receiptPaths = fs.readdirSync(path.join(root, "specs/intake-authoring-receipts"))
  .filter((name) => name.endsWith(".json")).map((name) => `specs/intake-authoring-receipts/${name}`);
for (const relativePath of [configSource, manifestSource, coverageSource, "Pflichtenheft.md",
  "Lastenheft_Abarbeitungsreihenfolge.md", ...liveManifest.orderedTargets.map((target) => target.path),
  ...receiptPaths, "requirements/baseline/PLAN_MICROCALC_CSHARP_DOTNET10.pre-intake-split.2026-07-26.md"]) {
  writeFixtureFile(lifecycleRoot, relativePath, fs.readFileSync(path.join(root, relativePath)));
}
if (validate({root: lifecycleRoot}).length) throw new Error("mixed lifecycle fixture failed");
const historicalPath = receiptPaths.find((relativePath) => {
  const receipt = JSON.parse(fs.readFileSync(path.join(lifecycleRoot, relativePath), "utf8"));
  return !fs.existsSync(path.join(lifecycleRoot, receipt.target.path));
});
if (!historicalPath) throw new Error("historical receipt fixture missing");
const originalReceipt = fs.readFileSync(path.join(lifecycleRoot, historicalPath));
for (const mutation of ["foreign-series", "wrong-hash"]) {
  const receipt = JSON.parse(originalReceipt);
  if (mutation === "foreign-series") receipt.series.seriesId = "00000000-0000-4000-8000-000000000001";
  else receipt.target.normalizedSha256 = "0".repeat(64);
  writeFixtureFile(lifecycleRoot, historicalPath, JSON.stringify(receipt));
  if (!validate({root: lifecycleRoot}).some((error) => /receipts and series targets differ/.test(error))) {
    throw new Error(`historical ${mutation} was accepted`);
  }
}
writeFixtureFile(lifecycleRoot, historicalPath, originalReceipt);
const archivedTarget = liveManifest.orderedTargets.find((target) => target.status === "Completed");
const archivedBytes = fs.readFileSync(path.join(lifecycleRoot, archivedTarget.path));
writeFixtureFile(lifecycleRoot, archivedTarget.path, normalize(archivedBytes.toString()).replaceAll("\n", "\r\n"));
if (validate({root: lifecycleRoot}).length) throw new Error("CRLF archive parity failed");
writeFixtureFile(lifecycleRoot, archivedTarget.path, archivedBytes);
const duplicateManifest = structuredClone(liveManifest);
duplicateManifest.orderedTargets.push({...archivedTarget});
writeFixtureFile(lifecycleRoot, manifestSource, JSON.stringify(duplicateManifest));
if (!validate({root: lifecycleRoot}).some((error) => /receipts and series targets differ/.test(error))) {
  throw new Error("ambiguous archive successor accepted");
}
writeFixtureFile(lifecycleRoot, manifestSource, JSON.stringify(liveManifest));
fs.unlinkSync(path.join(lifecycleRoot, archivedTarget.path));
if (!validate({root: lifecycleRoot}).some((error) => /receipts and series targets differ/.test(error))) {
  throw new Error("missing archive successor accepted");
}

const protectedPaths = [manifestSource, ...receiptPaths,
  "requirements/intakes/series/tinycalc-delivery/receipt.json",
  "requirements/intakes/series/tinycalc-delivery/operation.json"];
const beforeRender = new Map(protectedPaths.map((relativePath) =>
  [relativePath, fs.readFileSync(path.join(root, relativePath))]));
const renderRun = spawnSync(process.execPath, ["scripts/render-requirements-intake-governance.mjs", "--write"],
  {cwd: root, encoding: "utf8"});
if (renderRun.status !== 0) throw new Error(`renderer write failed: ${renderRun.stderr}`);
for (const [relativePath, bytes] of beforeRender) {
  if (!bytes.equals(fs.readFileSync(path.join(root, relativePath)))) throw new Error(`renderer changed ${relativePath}`);
}
console.log("PASS: mixed lifecycle, four state negatives, four archive-resolution negatives, CRLF and renderer preservation");

const linkedFixtureRoot = path.join(root, "scripts/tests/linked-intake-evidence");
for (const fixturePath of [
  "positive/cases.json",
  "positive/expected-root.md",
  "positive/expected-series.md",
  "negative/cases.json",
  "dependency-cases.json",
  "feature-proof-matrix.json",
]) {
  if (!fs.existsSync(path.join(linkedFixtureRoot, fixturePath))) {
    throw new Error(`RED: linked-intake fixture is missing: ${fixturePath}`);
  }
}
const rendererModule = await import("../render-requirements-intake-governance.mjs");
if (typeof rendererModule.renderLinkedIntakeViews !== "function" ||
    typeof rendererModule.assertLinkedIntakeViewParity !== "function") {
  throw new Error("RED: linked-intake renderer and parity exports are not implemented");
}

const {renderLinkedIntakeViews, assertLinkedIntakeViewParity} = rendererModule;
const executedLinkedCases = new Map();

function writeFixtureFile(fixtureRoot, relativePath, content) {
  const target = path.join(fixtureRoot, relativePath);
  fs.mkdirSync(path.dirname(target), {recursive: true});
  fs.writeFileSync(target, content);
}

function createLinkedFixture(name) {
  const fixtureRoot = path.join(temp, name);
  const definition = JSON.parse(
    fs.readFileSync(path.join(root, fixtureSource, "positive/cases.json"), "utf8"),
  );
  const contents = new Map();
  for (const entry of definition.entries) {
    const content = `# ${path.basename(entry.intakePath)}\n\n**Reihenfolge:** sichtbare Position ${entry.displayPosition}\n`;
    writeFixtureFile(fixtureRoot, entry.intakePath, content);
    contents.set(entry.intakePath, content);
  }
  const dependencies = definition.entries.flatMap((entry) => entry.incomingDependencies);
  const manifest = {
    schemaVersion: "1.0",
    documentType: "IntakeSeriesManifest",
    seriesId: "tinypl0-linked-fixture",
    title: "TinyPl0 Linked Fixture",
    policy: "fixture",
    status: "Active",
    orderedTargets: definition.entries.map((entry) => ({
      path: entry.intakePath,
      role: entry.role,
      status: entry.status,
      displayPosition: entry.displayPosition,
      normalizedSha256: digest(contents.get(entry.intakePath)),
    })),
    roots: definition.entries
      .filter((entry) => entry.incomingDependencies.length === 0)
      .map((entry) => entry.intakePath),
    dependencies,
    evidencePaths: [],
  };
  const manifestPath = "requirements/intakes/series/example/manifest.json";
  writeFixtureFile(fixtureRoot, manifestPath, JSON.stringify(manifest, null, 2) + "\n");
  const linkedEntry = definition.entries.find((entry) => entry.featureState === "Linked");
  const featurePath = linkedEntry.featureDirectory;
  writeFixtureFile(fixtureRoot, `${featurePath}/autonomous-run-state.json`, JSON.stringify({
    schemaVersion: "1.1",
    featurePath,
    status: "Completed",
    acceptedArtifacts: [{
      path: linkedEntry.intakePath,
      sha256: digest(contents.get(linkedEntry.intakePath)),
    }],
    closeout: {
      mergeOrPublication: "Completed",
      defaultBranchSync: "Completed",
      postMergeActions: "Completed",
      finalValidation: "Completed",
    },
  }, null, 2) + "\n");
  return {
    fixtureRoot,
    definition,
    manifest,
    manifestPath,
    outputs: [
      "Lastenheft_Abarbeitungsreihenfolge.md",
      "requirements/intakes/series/example/order.md",
    ],
  };
}

function renderOptions(fixtureData, overrides = {}) {
  return {
    root: fixtureData.fixtureRoot,
    manifestPath: fixtureData.manifestPath,
    outputPaths: fixtureData.outputs,
    write: false,
    ...overrides,
  };
}

function expectLinkedFailure(name, fixtureData, mutate, expectedCode, overrides = {}) {
  mutate(fixtureData);
  const absent = fixtureData.outputs.filter(
    (output) => !fs.existsSync(path.join(fixtureData.fixtureRoot, output)),
  );
  const before = new Map(
    fixtureData.outputs
      .filter((output) => fs.existsSync(path.join(fixtureData.fixtureRoot, output)))
      .map((output) => [output, fs.readFileSync(path.join(fixtureData.fixtureRoot, output))]),
  );
  let actual = "";
  try {
    renderLinkedIntakeViews(renderOptions(fixtureData, overrides));
  } catch (error) {
    actual = error?.code ?? "";
  }
  if (actual !== expectedCode) {
    throw new Error(`${name} expected ${expectedCode}, got ${actual || "success"}`);
  }
  for (const [output, content] of before) {
    if (!fs.readFileSync(path.join(fixtureData.fixtureRoot, output)).equals(content)) {
      throw new Error(`${name} changed output despite failure: ${output}`);
    }
  }
  if (absent.some((output) => fs.existsSync(path.join(fixtureData.fixtureRoot, output)))) {
    throw new Error(`${name} created output despite failure`);
  }
  executedLinkedCases.set(name, {expectedDiagnostic: actual, writes: 0});
}

// DocFX benötigt ein Dateiziel. / DocFX needs a file target.
const documented = createLinkedFixture("documented-feature");
const linked = documented.definition.entries.find(entry => entry.featureState === "Linked");
writeFixtureFile(documented.fixtureRoot, linked.featureDirectory + "/spec.md", "# Spec\n");
renderLinkedIntakeViews(renderOptions(documented, {write: true}));
for (const output of documented.outputs) {
  const view = fs.readFileSync(path.join(documented.fixtureRoot, output), "utf8");
  if (!view.includes("/spec.md)")) throw new Error("Missing direct specification link in " + output);
}

const positive = createLinkedFixture("linked-positive");
const firstWrite = renderLinkedIntakeViews(renderOptions(positive, {write: true}));
if (firstWrite.writes !== 2) throw new Error("write mode did not publish both linked views");
const rootOutput = fs.readFileSync(path.join(positive.fixtureRoot, positive.outputs[0]), "utf8");
const seriesOutput = fs.readFileSync(path.join(positive.fixtureRoot, positive.outputs[1]), "utf8");
const expectedRoot = normalize(
  fs.readFileSync(path.join(root, fixtureSource, "positive/expected-root.md"), "utf8"),
);
const expectedSeries = normalize(
  fs.readFileSync(path.join(root, fixtureSource, "positive/expected-series.md"), "utf8"),
);
if (rootOutput !== expectedRoot || seriesOutput !== expectedSeries) {
  throw new Error("five-field linked intake projection differs from expected bytes");
}
assertLinkedIntakeViewParity([
  {outputPath: positive.outputs[0], content: rootOutput},
  {outputPath: positive.outputs[1], content: seriesOutput},
]);
const cleanCheck = renderLinkedIntakeViews(renderOptions(positive));
if (cleanCheck.writes !== 0 || cleanCheck.status !== "Current") {
  throw new Error("check mode did not report current output with zero writes");
}
const beforeSecondWrite = positive.outputs.map((output) =>
  digest(fs.readFileSync(path.join(positive.fixtureRoot, output), "utf8")));
const secondWrite = renderLinkedIntakeViews(renderOptions(positive, {write: true}));
const afterSecondWrite = positive.outputs.map((output) =>
  digest(fs.readFileSync(path.join(positive.fixtureRoot, output), "utf8")));
if (secondWrite.writes !== 0 ||
    JSON.stringify(beforeSecondWrite) !== JSON.stringify(afterSecondWrite)) {
  throw new Error("second unchanged write was not idempotent");
}

const generation = createLinkedFixture("generation-marker");
renderLinkedIntakeViews(renderOptions(generation, {
  write: true,
  decorateOutput: ({table, generationSha256}) =>
    `<!-- linked-intake-generation: ${generationSha256} -->\n${table}`,
}));
const generationMarkers = generation.outputs.map((output) => {
  const content = fs.readFileSync(path.join(generation.fixtureRoot, output), "utf8");
  return content.match(/linked-intake-generation: ([0-9a-f]{64})/)?.[1] ?? "";
});
if (!generationMarkers[0] || generationMarkers[0] !== generationMarkers[1]) {
  throw new Error("paired views do not share one deterministic generation marker");
}

const portable = createLinkedFixture("portable-feature-proof");
const portableLinked = portable.definition.entries.find(
  (entry) => entry.featureState === "Linked",
);
fs.rmSync(path.join(
  portable.fixtureRoot,
  portableLinked.featureDirectory,
  "autonomous-run-state.json",
));
writeFixtureFile(
  portable.fixtureRoot,
  `${portableLinked.featureDirectory}/tasks.md`,
  `# Tasks\n\n- [x] Bind \`${portableLinked.intakePath}\`\n`,
);
const portablePreMergePath = `${portableLinked.featureDirectory}/evidence/accepted-premerge.json`;
const portablePreMerge = "{}\n";
writeFixtureFile(portable.fixtureRoot, portablePreMergePath, portablePreMerge);
writeFixtureFile(
  portable.fixtureRoot,
  `${portableLinked.featureDirectory}/evidence/postmerge.json`,
  JSON.stringify({
    schemaVersion: "2.0",
    snapshotType: "PostMerge",
    reviewedHead: "1".repeat(40),
    acceptedPreMergePath: portablePreMergePath,
    acceptedPreMergeSha256: digest(portablePreMerge),
    mergeCommit: "2".repeat(40),
    changedPaths: [],
    entries: [{
      headSha: "1".repeat(40),
      result: "Pass",
      evidenceReference: `git:${"1".repeat(40)}:${portableLinked.featureDirectory}/tasks.md`,
    }],
  }, null, 2) + "\n",
);
renderLinkedIntakeViews(renderOptions(portable, {write: true}));
const portableRoot = fs.readFileSync(
  path.join(portable.fixtureRoot, portable.outputs[0]),
  "utf8",
);
if (!portableRoot.includes(
  `[${path.basename(portableLinked.featureDirectory)}](${portableLinked.featureDirectory}/)`,
)) {
  throw new Error("tracked portable post-merge evidence did not preserve the feature link");
}

// Ein erwaehntes Folge-Intake ist kein angenommener Feature-Scope.
// A mentioned successor intake is not accepted feature scope.
const contextualIntake = portable.definition.entries.find((entry) => entry.status === "Eligible");
const directProofPath = `${portableLinked.featureDirectory}/evidence/postmerge.json`;
const directProof = JSON.parse(fs.readFileSync(path.join(portable.fixtureRoot, directProofPath), "utf8"));
directProof.acceptedPreMergePath = portableLinked.intakePath;
directProof.acceptedPreMergeSha256 = digest(
  fs.readFileSync(path.join(portable.fixtureRoot, portableLinked.intakePath), "utf8"),
);
writeFixtureFile(portable.fixtureRoot, directProofPath, JSON.stringify(directProof));
writeFixtureFile(portable.fixtureRoot, `${portableLinked.featureDirectory}/tasks.md`,
  `# Tasks\n\nBinding: ${portableLinked.intakePath}\nContext only: ${contextualIntake.intakePath}\n`);
renderLinkedIntakeViews(renderOptions(portable, {write: true}));
for (const output of portable.outputs) {
  const lines = fs.readFileSync(path.join(portable.fixtureRoot, output), "utf8").split("\n");
  const bound = lines.find((line) => line.startsWith(`| ${portableLinked.displayPosition} |`));
  const context = lines.find((line) => line.startsWith(`| ${contextualIntake.displayPosition} |`));
  if (!bound?.includes(path.basename(portableLinked.featureDirectory)) ||
      !context?.includes("no Spec Kit feature")) {
    throw new Error("RED: contextual intake mention received another intake's portable feature proof");
  }
}
directProof.acceptedPreMergeSha256 = "0".repeat(64);
writeFixtureFile(portable.fixtureRoot, directProofPath, JSON.stringify(directProof));
let directHashCode = "";
try { renderLinkedIntakeViews(renderOptions(portable)); }
catch (error) { directHashCode = error.code; }
if (directHashCode !== "LIE008") throw new Error("direct portable intake hash drift was accepted");
directProof.acceptedPreMergeSha256 = digest(
  fs.readFileSync(path.join(portable.fixtureRoot, portableLinked.intakePath), "utf8"),
);
writeFixtureFile(portable.fixtureRoot, directProofPath, JSON.stringify(directProof));
// Auch bytegleicher Inhalt macht ein anderes Intake nicht zur gleichen Identitaet.
// Identical bytes do not turn a different intake into the same identity.
writeFixtureFile(portable.fixtureRoot, contextualIntake.intakePath,
  fs.readFileSync(path.join(portable.fixtureRoot, portableLinked.intakePath)));
portable.manifest.orderedTargets.find((entry) => entry.path === contextualIntake.intakePath)
  .normalizedSha256 = directProof.acceptedPreMergeSha256;
writeFixtureFile(portable.fixtureRoot, portable.manifestPath, JSON.stringify(portable.manifest));
renderLinkedIntakeViews(renderOptions(portable, {write: true}));
for (const output of portable.outputs) {
  const context = fs.readFileSync(path.join(portable.fixtureRoot, output), "utf8").split("\n")
    .find((line) => line.startsWith(`| ${contextualIntake.displayPosition} |`));
  if (!context?.includes("no Spec Kit feature")) throw new Error("same-content foreign intake received proof");
}
console.log("PASS: direct portable intake identity, contextual mention, hash drift and same-content foreign intake");

const importOnly = createLinkedFixture("import-only");
const importResult = spawnSync(process.execPath, [
  "--input-type=module",
  "--eval",
  `import(${JSON.stringify(new URL("../render-requirements-intake-governance.mjs", import.meta.url).href)})`,
  "--",
  "--write",
], {cwd: importOnly.fixtureRoot, encoding: "utf8"});
if (importResult.status !== 0 || importOnly.outputs.some((output) =>
  fs.existsSync(path.join(importOnly.fixtureRoot, output)))) {
  throw new Error(`renderer import executed CLI publication: ${importResult.stderr}`);
}

expectLinkedFailure("missing-required-field", createLinkedFixture("missing-required"), (data) => {
  delete data.manifest.schemaVersion;
  writeFixtureFile(data.fixtureRoot, data.manifestPath, JSON.stringify(data.manifest) + "\n");
}, "LIE002");
expectLinkedFailure("non-string-target-field", createLinkedFixture("non-string-target"), (data) => {
  data.manifest.orderedTargets[0].status = 7;
  writeFixtureFile(data.fixtureRoot, data.manifestPath, JSON.stringify(data.manifest) + "\n");
}, "LIE002");
expectLinkedFailure("null-manifest", createLinkedFixture("null-manifest"), (data) => {
  writeFixtureFile(data.fixtureRoot, data.manifestPath, "null\n");
}, "LIE002");
expectLinkedFailure("control-character-status", createLinkedFixture("control-status"), (data) => {
  data.manifest.orderedTargets[0].status = "Completed\n| injected |";
  writeFixtureFile(data.fixtureRoot, data.manifestPath, JSON.stringify(data.manifest) + "\n");
}, "LIE002");
expectLinkedFailure("absolute-path", createLinkedFixture("absolute-path"), (data) => {
  data.manifest.orderedTargets[0].path = "/etc/passwd";
  writeFixtureFile(data.fixtureRoot, data.manifestPath, JSON.stringify(data.manifest) + "\n");
}, "LIE003");
expectLinkedFailure("parent-traversal", createLinkedFixture("parent-traversal"), (data) => {
  data.manifest.orderedTargets[0].path = "../outside.md";
  writeFixtureFile(data.fixtureRoot, data.manifestPath, JSON.stringify(data.manifest) + "\n");
}, "LIE003");
expectLinkedFailure("embedded-nul-path", createLinkedFixture("nul-path"), (data) => {
  data.manifest.orderedTargets[0].path = "requirements/intakes/active/NUL\0.md";
  writeFixtureFile(data.fixtureRoot, data.manifestPath, JSON.stringify(data.manifest) + "\n");
}, "LIE003");
expectLinkedFailure("missing-target", createLinkedFixture("missing-target"), (data) => {
  fs.rmSync(path.join(data.fixtureRoot, data.manifest.orderedTargets[0].path));
}, "LIE004");
expectLinkedFailure("symlink-escape", createLinkedFixture("symlink-escape"), (data) => {
  const target = data.manifest.orderedTargets[0];
  const outside = path.join(temp, "outside-intake.md");
  fs.writeFileSync(outside, "outside\n");
  fs.rmSync(path.join(data.fixtureRoot, target.path));
  fs.symlinkSync(outside, path.join(data.fixtureRoot, target.path));
}, "LIE005");
expectLinkedFailure("output-symlink", createLinkedFixture("output-symlink"), (data) => {
  const outside = path.join(temp, "outside-output.md");
  fs.writeFileSync(outside, "outside output\n");
  const output = path.join(data.fixtureRoot, data.outputs[0]);
  fs.mkdirSync(path.dirname(output), {recursive: true});
  fs.symlinkSync(outside, output);
}, "LIE005");
expectLinkedFailure("feature-state-symlink", createLinkedFixture("state-symlink"), (data) => {
  const statePath = path.join(
    data.fixtureRoot,
    "specs/032-linked-intake-evidence/autonomous-run-state.json",
  );
  const outside = path.join(temp, "outside-state.json");
  fs.writeFileSync(outside, fs.readFileSync(statePath));
  fs.rmSync(statePath);
  fs.symlinkSync(outside, statePath);
}, "LIE005");
expectLinkedFailure("duplicate-identity", createLinkedFixture("duplicate-identity"), (data) => {
  data.manifest.orderedTargets.push({...data.manifest.orderedTargets[0]});
  writeFixtureFile(data.fixtureRoot, data.manifestPath, JSON.stringify(data.manifest) + "\n");
}, "LIE006");
expectLinkedFailure("output-overlap", createLinkedFixture("output-overlap"), () => {}, "LIE006", {
  outputPaths: [
    "requirements/intakes/series/example/manifest.json",
    "requirements/intakes/series/example/order.md",
  ],
});
expectLinkedFailure("unknown-endpoint", createLinkedFixture("unknown-endpoint"), (data) => {
  data.manifest.dependencies[0].from = "requirements/intakes/active/Missing.md";
  writeFixtureFile(data.fixtureRoot, data.manifestPath, JSON.stringify(data.manifest) + "\n");
}, "LIE007");
expectLinkedFailure("self-edge", createLinkedFixture("self-edge"), (data) => {
  data.manifest.dependencies.push({
    from: data.manifest.orderedTargets[0].path,
    to: data.manifest.orderedTargets[0].path,
    kind: "HardCompletionGate",
    binding: true,
  });
  writeFixtureFile(data.fixtureRoot, data.manifestPath, JSON.stringify(data.manifest) + "\n");
}, "LIE007");
expectLinkedFailure("dependency-cycle", createLinkedFixture("cycle"), (data) => {
  data.manifest.dependencies.push({
    from: data.manifest.orderedTargets[0].path,
    to: data.manifest.orderedTargets[1].path,
    kind: "HardCompletionGate",
    binding: true,
  });
  data.manifest.roots = data.manifest.roots.filter(
    (entry) => entry !== data.manifest.orderedTargets[1].path,
  );
  writeFixtureFile(data.fixtureRoot, data.manifestPath, JSON.stringify(data.manifest) + "\n");
}, "LIE007");
expectLinkedFailure("incorrect-root-set", createLinkedFixture("roots"), (data) => {
  data.manifest.roots = [data.manifest.orderedTargets[0].path];
  writeFixtureFile(data.fixtureRoot, data.manifestPath, JSON.stringify(data.manifest) + "\n");
}, "LIE007");
expectLinkedFailure("ambiguous-feature-proof", createLinkedFixture("ambiguous-feature"), (data) => {
  const target = data.manifest.orderedTargets[0];
  writeFixtureFile(data.fixtureRoot, "specs/099-second/autonomous-run-state.json", JSON.stringify({
    schemaVersion: "1.1",
    featurePath: "specs/099-second",
    status: "Completed",
    acceptedArtifacts: [{path: target.path, sha256: target.normalizedSha256}],
    closeout: {
      mergeOrPublication: "Completed",
      defaultBranchSync: "Completed",
      postMergeActions: "Completed",
      finalValidation: "Completed",
    },
  }) + "\n");
}, "LIE008");
expectLinkedFailure("null-feature-state", createLinkedFixture("null-state"), (data) => {
  const statePath = path.join(
    data.fixtureRoot,
    "specs/032-linked-intake-evidence/autonomous-run-state.json",
  );
  fs.writeFileSync(statePath, "null\n");
}, "LIE008");
expectLinkedFailure("feature-path-mismatch", createLinkedFixture("invalid-feature"), (data) => {
  const statePath = path.join(
    data.fixtureRoot,
    "specs/032-linked-intake-evidence/autonomous-run-state.json",
  );
  const state = JSON.parse(fs.readFileSync(statePath, "utf8"));
  state.featurePath = "specs/404-missing";
  fs.writeFileSync(statePath, JSON.stringify(state) + "\n");
}, "LIE008");
expectLinkedFailure("target-hash-mismatch", createLinkedFixture("hash-mismatch"), (data) => {
  data.manifest.orderedTargets[0].normalizedSha256 = "0".repeat(64);
  writeFixtureFile(data.fixtureRoot, data.manifestPath, JSON.stringify(data.manifest) + "\n");
}, "LIE009");

const invalidUtf8 = createLinkedFixture("invalid-utf8");
fs.writeFileSync(path.join(invalidUtf8.fixtureRoot, invalidUtf8.manifestPath), Buffer.from([0xc3, 0x28]));
expectLinkedFailure("invalid-utf8", invalidUtf8, () => {}, "LIE001");
const embeddedNul = createLinkedFixture("embedded-nul");
fs.writeFileSync(
  path.join(embeddedNul.fixtureRoot, embeddedNul.manifestPath),
  Buffer.from('{"schemaVersion":"1.0",\u0000"orderedTargets":[]}'),
);
expectLinkedFailure("embedded-nul", embeddedNul, () => {}, "LIE001");

const stale = createLinkedFixture("stale-output");
renderLinkedIntakeViews(renderOptions(stale, {write: true}));
fs.appendFileSync(path.join(stale.fixtureRoot, stale.outputs[0]), "stale\n");
expectLinkedFailure("stale-check-output", stale, () => {}, "LIE009");

const transaction = createLinkedFixture("transaction");
writeFixtureFile(transaction.fixtureRoot, transaction.outputs[0], "old root\n");
writeFixtureFile(transaction.fixtureRoot, transaction.outputs[1], "old series\n");
expectLinkedFailure("simulated-publish-failure", transaction, () => {}, "LIE010", {
  write: true,
  beforeCommit: () => {
    throw new Error("simulated");
  },
});

let parityCode = "";
try {
  assertLinkedIntakeViewParity([
    {outputPath: positive.outputs[0], content: rootOutput},
    {outputPath: positive.outputs[1], content: seriesOutput.replace("| 40 |", "| 41 |")},
  ]);
} catch (error) {
  parityCode = error?.code ?? "";
}
if (parityCode !== "LIE011") throw new Error("root/series semantic drift was not rejected");
executedLinkedCases.set("root-series-drift", {expectedDiagnostic: parityCode, writes: 0});

const negativeCases = JSON.parse(
  fs.readFileSync(path.join(root, fixtureSource, "negative/cases.json"), "utf8"),
);
const diagnostics = new Set(negativeCases.cases.map((entry) => entry.expectedDiagnostic));
for (let number = 1; number <= 11; number++) {
  const code = `LIE${String(number).padStart(3, "0")}`;
  if (!diagnostics.has(code)) throw new Error(`negative fixture catalog omits ${code}`);
}
if (executedLinkedCases.size !== negativeCases.cases.length) {
  throw new Error("negative fixture catalog and executed cases differ in cardinality");
}
for (const fixtureCase of negativeCases.cases) {
  const execution = executedLinkedCases.get(fixtureCase.id);
  if (!execution || execution.expectedDiagnostic !== fixtureCase.expectedDiagnostic ||
      execution.writes !== fixtureCase.writes) {
    throw new Error(`negative fixture case is not bound to its execution: ${fixtureCase.id}`);
  }
}
const dependencyCases = JSON.parse(
  fs.readFileSync(path.join(root, fixtureSource, "dependency-cases.json"), "utf8"),
);
if (JSON.stringify(dependencyCases.cases.map((entry) => entry.incomingCount)) !== "[0,1,2]") {
  throw new Error("dependency fixture catalog must cover zero, one, and multiple edges");
}
const featureCases = JSON.parse(
  fs.readFileSync(path.join(root, fixtureSource, "feature-proof-matrix.json"), "utf8"),
);
if (!new Set(featureCases.cases.map((entry) => entry.expectedState)).has("NoEvidence") ||
    !featureCases.cases.some((entry) => entry.id === "similarity-is-not-proof")) {
  throw new Error("feature fixture catalog omits explicit fallback or proof-boundary coverage");
}


const archiveProof = createLinkedFixture("archive-feature-proof");
const oldTarget = archiveProof.manifest.orderedTargets.find((target) =>
  target.status === "Completed" && target.path.startsWith("requirements/intakes/active/"));
const oldTargetPath = oldTarget.path;
const priorManifestPath = "requirements/intakes/series-archive/example/manifest.json";
const priorManifestText = JSON.stringify(archiveProof.manifest);
writeFixtureFile(archiveProof.fixtureRoot, priorManifestPath, priorManifestText);
const featureStatePath = "specs/032-linked-intake-evidence/autonomous-run-state.json";
const featureState = JSON.parse(fs.readFileSync(path.join(archiveProof.fixtureRoot, featureStatePath), "utf8"));
featureState.acceptedArtifacts = [{path: oldTargetPath, sha256: oldTarget.normalizedSha256}];
writeFixtureFile(archiveProof.fixtureRoot, featureStatePath, JSON.stringify(featureState));
oldTarget.path = oldTargetPath.replace("/active/", "/archive/");
writeFixtureFile(archiveProof.fixtureRoot, oldTarget.path,
  fs.readFileSync(path.join(archiveProof.fixtureRoot, oldTargetPath)));
fs.unlinkSync(path.join(archiveProof.fixtureRoot, oldTargetPath));
for (const edge of archiveProof.manifest.dependencies) {
  if (edge.from === oldTargetPath) edge.from = oldTarget.path;
  if (edge.to === oldTargetPath) edge.to = oldTarget.path;
}
oldTarget.archivedFrom = {path: oldTargetPath, manifestPath: priorManifestPath,
  manifestNormalizedSha256: digest(priorManifestText)};
writeFixtureFile(archiveProof.fixtureRoot, archiveProof.manifestPath, JSON.stringify(archiveProof.manifest));
writeFixtureFile(archiveProof.fixtureRoot, "requirements/intake-governance-config.json", JSON.stringify({
  collections: {active: "requirements/intakes/active", archive: "requirements/intakes/archive",
    seriesManifest: archiveProof.manifestPath},
}));
renderLinkedIntakeViews(renderOptions(archiveProof, {write: true}));
const archiveView = fs.readFileSync(path.join(archiveProof.fixtureRoot, archiveProof.outputs[0]), "utf8");
if (!archiveView.split("\n").some((line) => line.includes(oldTarget.path) && line.includes("specs/032-linked-intake-evidence"))) {
  throw new Error("archive relocation lost its proven feature link");
}
for (const mutation of ["wrong-hash", "foreign-series", "wrong-name"]) {
  const changed = structuredClone(archiveProof.manifest);
  const entry = changed.orderedTargets.find((target) => target.path === oldTarget.path);
  writeFixtureFile(archiveProof.fixtureRoot, priorManifestPath, priorManifestText);
  if (mutation === "wrong-hash") entry.archivedFrom.manifestNormalizedSha256 = "0".repeat(64);
  if (mutation === "wrong-name") entry.archivedFrom.path = "requirements/intakes/active/Unrelated.md";
  if (mutation === "foreign-series") {
    const other = JSON.parse(priorManifestText); other.seriesId = "unrelated-series";
    const changedText = JSON.stringify(other);
    writeFixtureFile(archiveProof.fixtureRoot, priorManifestPath, changedText);
    entry.archivedFrom.manifestNormalizedSha256 = digest(changedText);
  }
  let code = "";
  try {renderLinkedIntakeViews(renderOptions(archiveProof, {manifest: changed}));}
  catch (error) {code = error.code;}
  if (code !== "LIE008") throw new Error(`archive feature ${mutation} was not rejected: ${code}`);
}
console.log("PASS: archive feature-link preservation and three lineage negatives");

fs.rmSync(temp, {recursive: true, force: true});
console.log(`requirements/intake fixtures PASS (10 legacy, ${negativeCases.cases.length} linked cases)`);
