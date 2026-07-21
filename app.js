const sample = {
  projectName: "CivicSpark Planner",
  pitch:
    "CivicSpark Planner helps a neighborhood volunteer team turn scattered event ideas into a clear launch plan, task checklist, and public-ready project brief.",
  repoLink: "https://github.com/example/civicspark-planner",
  demoLink: "",
  readmeSummary:
    "README explains the project purpose, local setup, Codex role, and sample-data boundary. It still needs a clearer model contribution note before submission.",
  builtWith: "HTML, CSS, JavaScript, GPT-5.6, Codex, OpenAI",
  safetyNote:
    "Sample data only. No accounts, no private storage, and no personal data collection. Human review is recommended before public launch.",
  claimEvidence:
    "Claim: The prototype creates a launch plan from project details.\nEvidence: The demo shows the generated checklist and README explains the workflow.\n\nClaim: GPT-5.6 helped define the readiness criteria.\nEvidence: README explains how GPT-5.6 shaped the project concept, scoring logic, safety boundaries, and launch-readiness language.\n\nClaim: This tool guarantees eligibility.\nEvidence: None."
};

const cleanExample = {
  projectName: "LaunchProof Station",
  pitch:
    "LaunchProof Station helps builders prepare public releases by checking story clarity, evidence alignment, demo links, README setup notes, AI contribution language, and safety boundaries.",
  repoLink: "https://github.com/example/launchproof-station",
  demoLink: "https://youtu.be/example",
  readmeSummary:
    "README explains the project purpose, how to open index.html, what GPT-5.6 helped define, what Codex helped build, and the demo-mode reality boundary.",
  builtWith: "HTML, CSS, JavaScript, GPT-5.6, Codex, OpenAI",
  safetyNote:
    "Sample data only. No accounts, no storage, no personal data collection, no official scoring claim, and human review recommended before launch.",
  claimEvidence:
    "Claim: LaunchProof checks story, evidence, demo, README, AI usage, and safety notes.\nEvidence: The app interface shows each check, the demo walks through the LaunchProof Report, and README documents the checker logic.\n\nClaim: GPT-5.6 helped define the readiness criteria.\nEvidence: README and BUILD_LOG describe GPT-5.6 contribution to criteria, story framing, and guardrails.\n\nClaim: Codex helped build the prototype.\nEvidence: README and BUILD_LOG describe Codex contribution to HTML, CSS, JavaScript, docs, and release checks."
};

const fields = [
  "projectName",
  "pitch",
  "repoLink",
  "demoLink",
  "readmeSummary",
  "builtWith",
  "safetyNote",
  "claimEvidence"
];

const riskyPhrases = [
  "guarantee",
  "guarantees",
  "win predictor",
  "ensures eligibility",
  "official checker",
  "automatically verifies compliance",
  "replace human",
  "no review needed"
];

function getValue(id) {
  return document.getElementById(id).value.trim();
}

function setValue(id, value) {
  document.getElementById(id).value = value;
}

function loadData(data, runAfterLoad = true) {
  fields.forEach((field) => setValue(field, data[field]));
  if (runAfterLoad) {
    runLaunchCheck({ scrollToReport: true });
  } else {
    initializeWaitingState();
  }
}

function hasUrl(value) {
  return /^https?:\/\/\S+\.\S+/.test(value);
}

function hasAny(text, terms) {
  const lower = text.toLowerCase();
  return terms.some((term) => lower.includes(term));
}

function analyzeClaimEvidence(text) {
  const lines = text
    .split(/\n+/)
    .map((line) => line.trim())
    .filter(Boolean);
  const gaps = [];
  let claimCount = 0;
  let supportedCount = 0;

  lines.forEach((line, index) => {
    if (!line.toLowerCase().startsWith("claim:")) return;
    claimCount += 1;
    const evidenceLine = lines[index + 1] || "";
    const hasEvidence =
      evidenceLine.toLowerCase().startsWith("evidence:") &&
      !hasAny(evidenceLine, ["todo", "none", "missing", "unknown"]);

    if (hasEvidence) {
      supportedCount += 1;
    } else {
      gaps.push(`Add evidence for: ${line.replace(/^claim:\s*/i, "")}`);
    }
  });

  return { claimCount, supportedCount, gaps };
}

function buildCheck(label, status, message) {
  return { label, status, message };
}

function runLaunchCheck(options = {}) {
  const pitch = getValue("pitch");
  const repoLink = getValue("repoLink");
  const demoLink = getValue("demoLink");
  const readme = getValue("readmeSummary");
  const builtWith = getValue("builtWith");
  const safety = getValue("safetyNote");
  const claims = getValue("claimEvidence");

  const checks = [];
  const fixes = [];

  checks.push(
    hasUrl(repoLink)
      ? buildCheck("Repo", "pass", "Repository link is present.")
      : buildCheck("Repo", "fail", "Add a public or judge-accessible repository link.")
  );

  checks.push(
    hasUrl(demoLink) && hasAny(demoLink, ["youtu", "vimeo", "facebook", "youku"])
      ? buildCheck("Demo", "pass", "Demo video link looks ready.")
      : buildCheck("Demo", "fail", "Add a public demo video link before launch.")
  );

  if (pitch.length < 80) {
    checks.push(buildCheck("Pitch", "warn", "Pitch may be too short for judge clarity."));
    fixes.push("Expand the pitch so it names the user, outcome, and value.");
  } else {
    checks.push(buildCheck("Pitch", "pass", "Pitch names a clear product outcome."));
  }

  const hasReadmeSetup = hasAny(readme, ["setup", "open index.html", "install", "run locally", "no install"]);
  const hasCodex = hasAny(`${readme} ${builtWith}`, ["codex"]);
  const hasGpt = hasAny(`${readme} ${builtWith}`, ["gpt-5.6", "gpt 5.6", "gpt"]);

  if (hasReadmeSetup && hasCodex && hasGpt) {
    checks.push(buildCheck("README", "pass", "README/setup and AI contribution notes are represented."));
  } else {
    checks.push(buildCheck("README", "warn", "README needs setup and Codex/GPT-5.6 contribution notes."));
    if (!hasReadmeSetup) fixes.push("Add setup or local run instructions to README.");
    if (!hasCodex) fixes.push("Explain what Codex helped build, debug, test, or polish.");
    if (!hasGpt) fixes.push("Explain what GPT-5.6 helped define, reason through, or refine.");
  }

  const claimReport = analyzeClaimEvidence(claims);
  if (claimReport.claimCount === 0) {
    checks.push(buildCheck("Claims", "warn", "No claim/evidence pairs were found."));
    fixes.push("Add at least one claim and the evidence that supports it.");
  } else if (claimReport.gaps.length > 0) {
    checks.push(buildCheck("Claims", "warn", `${claimReport.gaps.length} proof gap found.`));
    fixes.push(...claimReport.gaps);
  } else {
    checks.push(buildCheck("Claims", "pass", "Each listed claim has supporting evidence."));
  }

  const risky = riskyPhrases.filter((phrase) => hasAny(`${pitch} ${readme} ${safety} ${claims}`, [phrase]));
  if (risky.length) {
    checks.push(buildCheck("Risk language", "fail", `Potential overclaiming phrase found: ${risky.join(", ")}.`));
    fixes.push("Replace guarantee language with readiness-helper language and human review language.");
  } else {
    checks.push(buildCheck("Risk language", "pass", "No high-risk guarantee language detected."));
  }

  if (hasAny(safety, ["sample data", "no personal data"]) && hasAny(safety, ["human review", "review recommended"])) {
    checks.push(buildCheck("Safety", "pass", "Safety/privacy boundary is present."));
  } else {
    checks.push(buildCheck("Safety", "warn", "Add sample-data, privacy, and human-review boundaries."));
    fixes.push("State that the prototype uses sample data only, stores no personal data, and recommends human review.");
  }

  const failures = checks.filter((check) => check.status === "fail").length;
  const warnings = checks.filter((check) => check.status === "warn").length;
  const score = Math.max(0, 100 - failures * 26 - warnings * 10);
  const status =
    failures > 0 ? "Missing Critical Pieces" : warnings > 0 ? "Needs Polish" : "Launch Ready";

  renderChecks(checks);
  renderReport({ status, score, gaps: claimReport.gaps, fixes, failures, warnings });

  if (options.scrollToReport) {
    document.getElementById("checks").scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function renderChecks(checks) {
  const list = document.getElementById("checkList");
  list.innerHTML = checks
    .map(
      (check) =>
        `<li class="${check.status}"><strong>${check.label}</strong><span>${check.message}</span></li>`
    )
    .join("");
}

function renderReport(report) {
  const statusTitle = document.getElementById("statusTitle");
  const statusText = document.getElementById("statusText");
  const statusSeal = document.getElementById("statusSeal");
  const readinessStatus = document.getElementById("readinessStatus");

  statusTitle.textContent = report.status;
  const runStamp = new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit", second: "2-digit" });
  statusText.textContent =
    report.status === "Launch Ready"
      ? `Launch check completed at ${runStamp}. Critical launch materials align. Human review should do the final pass.`
      : `Launch check completed at ${runStamp}. LaunchProof found gaps to repair before launch.`;
  statusSeal.className = `status-seal ${
    report.status === "Launch Ready" ? "ready" : report.failures > 0 ? "blocked" : "polish"
  }`;
  statusSeal.textContent = report.status;

  document.getElementById("clarityScore").textContent = report.score;
  document.getElementById("gapCount").textContent = report.gaps.length + report.failures;
  document.getElementById("fixCount").textContent = report.fixes.length;

  readinessStatus.textContent =
    report.status === "Launch Ready"
      ? "Launch Ready. The story, links, README notes, AI contribution language, safety boundary, and claim evidence are aligned enough for final human review."
      : `${report.status}. Repair the items below, then re-run the launch check.`;

  const gapList = document.getElementById("proofGaps");
  const fixList = document.getElementById("suggestedFixes");

  const gaps = report.gaps.length
    ? report.gaps
    : report.failures
      ? ["Critical launch materials are missing."]
      : ["No unsupported claim/evidence pairs remain."];

  gapList.innerHTML = gaps.map((gap) => `<li>${gap}</li>`).join("");

  const fixes = report.fixes.length
    ? report.fixes
    : ["Final human review recommended before public launch."];

  fixList.innerHTML = fixes.map((fix) => `<li>${fix}</li>`).join("");
}

function initializeWaitingState() {
  document.getElementById("statusTitle").textContent = "Ready to inspect";
  document.getElementById("statusText").textContent =
    "Project materials are loaded. Click Run Launch Check to find proof gaps.";
  const seal = document.getElementById("statusSeal");
  seal.className = "status-seal pending";
  seal.textContent = "Launch Pending";
  document.getElementById("checkList").innerHTML = `
    <li><strong>Repo:</strong> waiting for launch check.</li>
    <li><strong>Demo:</strong> waiting for launch check.</li>
    <li><strong>README:</strong> waiting for launch check.</li>
    <li><strong>Claims:</strong> waiting for launch check.</li>
    <li><strong>Safety:</strong> waiting for launch check.</li>
  `;
  document.getElementById("clarityScore").textContent = "--";
  document.getElementById("gapCount").textContent = "--";
  document.getElementById("fixCount").textContent = "--";
  document.getElementById("readinessStatus").textContent =
    "Run the check to generate a launch readiness status.";
  document.getElementById("proofGaps").innerHTML = "<li>No report yet.</li>";
  document.getElementById("suggestedFixes").innerHTML = "<li>No report yet.</li>";
}

document.getElementById("runCheck").addEventListener("click", () => runLaunchCheck({ scrollToReport: true }));
document.getElementById("runCheckTop").addEventListener("click", () => runLaunchCheck({ scrollToReport: true }));
document.getElementById("resetSample").addEventListener("click", () => loadData(sample, false));
document.getElementById("loadCleanExample").addEventListener("click", () => loadData(cleanExample, true));

initializeWaitingState();
