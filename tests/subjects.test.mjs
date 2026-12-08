import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const data = JSON.parse(
  readFileSync(path.join(root, "src/app/data/subjects.json"), "utf8"),
);

const EXPECTED_COUNTS = {
  primary_1: 16,
  primary_2: 16,
  primary_3: 16,
  primary_4: 20,
  primary_5: 20,
  primary_6: 20,
  jss_1: 21,
  jss_2: 21,
  jss_3: 21,
  sss_1: 74,
  sss_2: 74,
  sss_3: 74,
};

// Typos fixed in the open-source cleanup. None of these may come back.
const KNOWN_TYPOS = [
  "Animal Husbandary",
  "Carpentary And Joinery",
  "Autopart Merchandizing",
  "Technical Drawings",
  "Radio Television And Repairs",
  "Auto body repair And Spray painting",
  "Air Conditioning And Refrigeration",
];

describe("subject data", () => {
  it("has exactly the 12 expected levels", () => {
    assert.deepEqual(Object.keys(data).sort(), Object.keys(EXPECTED_COUNTS).sort());
  });

  it("has the expected count for every level", () => {
    for (const [level, count] of Object.entries(EXPECTED_COUNTS)) {
      assert.equal(data[level].length, count, `${level} should have ${count} subjects`);
    }
  });

  it("has no duplicate subject inside any level", () => {
    for (const [level, subjects] of Object.entries(data)) {
      assert.equal(new Set(subjects).size, subjects.length, `${level} has duplicates`);
    }
  });

  it("has no known typos", () => {
    const all = Object.values(data).flat();
    for (const typo of KNOWN_TYPOS) {
      assert.ok(!all.includes(typo), `typo still present: ${typo}`);
    }
  });

  it("has no duplicate auto-parts merchandising subject in SSS", () => {
    const sss = data.sss_1;
    const matches = sss.filter((s) => s.toLowerCase().includes("merchandising"));
    assert.deepEqual(matches, ["Automobile Parts Merchandising"]);
  });

  it("uses consistent casing: no capital And and no stray spaces", () => {
    for (const subjects of Object.values(data)) {
      for (const subject of subjects) {
        assert.ok(!subject.includes(" And "), `capital And in: ${subject}`);
        assert.equal(subject, subject.trim(), `stray space in: ${subject}`);
        assert.ok(!subject.includes("  "), `double space in: ${subject}`);
      }
    }
  });

  it("keeps the corrected NERDC names in SSS", () => {
    for (const name of [
      "Animal Husbandry",
      "Carpentry and Joinery",
      "Technical Drawing",
      "Air Conditioning Refrigerator",
      "Auto Body Repair and Spray Painting",
    ]) {
      assert.ok(data.sss_1.includes(name), `missing corrected name: ${name}`);
    }
  });

  it("keeps identical lists inside each band", () => {
    assert.deepEqual(data.primary_1, data.primary_2);
    assert.deepEqual(data.primary_2, data.primary_3);
    assert.deepEqual(data.primary_4, data.primary_5);
    assert.deepEqual(data.primary_5, data.primary_6);
    assert.deepEqual(data.jss_1, data.jss_2);
    assert.deepEqual(data.jss_2, data.jss_3);
    assert.deepEqual(data.sss_1, data.sss_2);
    assert.deepEqual(data.sss_2, data.sss_3);
  });
});

describe("repo files", () => {
  it("has an MIT license for Mayowa Makinde", () => {
    const license = readFileSync(path.join(root, "LICENSE"), "utf8");
    assert.ok(license.includes("MIT License"));
    assert.ok(license.includes("Mayowa Makinde"));
  });

  it("has a subjects.ts wrapper that imports the JSON data", () => {
    const wrapper = readFileSync(
      path.join(root, "src/app/data/subjects.ts"),
      "utf8",
    );
    assert.ok(wrapper.includes('from "./subjects.json"'));
    assert.ok(wrapper.includes("Pre-2025 NERDC curriculum"));
  });

  it("has a README that documents the endpoints and the live URL", () => {
    const readme = readFileSync(path.join(root, "README.md"), "utf8");
    for (const text of [
      "/api/subjects",
      "/api/subjects/sss_1",
      "contains=math",
      "https://nigeria-subjects-api.vercel.app",
      "Pre-2025 NERDC curriculum",
    ]) {
      assert.ok(readme.includes(text), `README missing: ${text}`);
    }
  });
});

describe("API routes", () => {
  it("level route uses the route param and returns CORS, count and source", () => {
    const route = readFileSync(
      path.join(root, "src/app/api/subjects/[level]/route.ts"),
      "utf8",
    );
    assert.ok(route.includes("params"));
    assert.ok(route.includes("CORS_HEADERS"));
    const cors = readFileSync(
      path.join(root, "src/app/lib/cors.ts"),
      "utf8",
    );
    assert.ok(cors.includes("Access-Control-Allow-Origin"));
    assert.ok(route.includes("OPTIONS"));
    assert.ok(route.includes("count"));
    assert.ok(route.includes("curriculum"));
    assert.ok(route.includes("source"));
    assert.ok(!route.includes("nextUrl.pathname"));
    assert.ok(!route.includes("100_level"));
  });

  it("discovery route exists and lists levels with counts", () => {
    assert.ok(existsSync(path.join(root, "src/app/api/subjects/route.ts")));
    const route = readFileSync(
      path.join(root, "src/app/api/subjects/route.ts"),
      "utf8",
    );
    assert.ok(route.includes("totalLevels"));
    assert.ok(route.includes("CORS_HEADERS"));
    const cors = readFileSync(
      path.join(root, "src/app/lib/cors.ts"),
      "utf8",
    );
    assert.ok(cors.includes("Access-Control-Allow-Origin"));
  });

  it("homepage is API docs, not the create-next-app scaffold", () => {
    const page = readFileSync(path.join(root, "src/app/page.tsx"), "utf8");
    assert.ok(page.includes("Nigeria Subjects API"));
    assert.ok(!page.includes("Get started by editing"));
    assert.ok(!page.includes("next.svg"));
  });
});
