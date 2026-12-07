import assert from "node:assert/strict";
import test from "node:test";
import { CLUSTERS } from "../src/data/clusters.ts";
import { MAJORS } from "../src/data/majors.ts";
import { BRANCH_QUESTIONS, CORE_QUESTIONS } from "../src/data/questions.ts";
import { evaluateQuiz, getActiveQuestions } from "../src/lib/scoring.ts";
import type { QuizAnswers } from "../src/types/quiz.ts";

const EXPECTED_CODES = [
  "CN1",
  "CN2",
  "CN3",
  "CN4",
  "CN5",
  "CN6",
  "CN7",
  "CN8",
  "CN9",
  "CN10",
  "CN11",
  "CN12",
  "CN13",
  "CN14",
  "CN15",
  "CN17",
  "CN18",
  "CN19",
  "CN20",
  "CN21",
];

test("covers all 20 UET 2026 majors (no CN16) and 8 UET faculties/institutes", () => {
  assert.equal(MAJORS.length, 20);
  assert.equal(CLUSTERS.length, 8);
  const actualCodes = MAJORS.map((m) => m.code);
  assert.ok(!actualCodes.includes("CN16"), "CN16 must not be present");
  for (const code of EXPECTED_CODES) {
    assert.ok(actualCodes.includes(code), `Missing major code ${code}`);
  }
  for (const major of MAJORS) {
    assert.ok(major.officialUrl.startsWith("https://"));
    assert.ok(major.admissionCode, `Missing admissionCode on ${major.code}`);
    assert.ok(major.whatYouStudy.length >= 3);
    assert.ok(major.highlights.length >= 2);
  }
  const cn20 = MAJORS.find((m) => m.code === "CN20");
  assert.ok(cn20);
  assert.equal(cn20.faculty, "Viện Trí tuệ nhân tạo");
  assert.equal(cn20.programNote, "Chương trình Khoa học và Kỹ thuật dữ liệu");
  assert.equal(
    MAJORS.filter((m) => m.faculty === "Khoa Công nghệ thông tin").length,
    4,
  );
  assert.equal(
    MAJORS.filter((m) => m.faculty === "Viện Trí tuệ nhân tạo").length,
    2,
  );
});

test("returns low-confidence open explorer state when user picks mostly unsure", () => {
  const answers: QuizAnswers = {};
  for (const q of CORE_QUESTIONS) {
    const unsure = q.options.find((o) => o.isUnsure);
    assert.ok(unsure);
    answers[q.id] = unsure.id;
  }
  const active = getActiveQuestions(answers);
  assert.equal(active.length, 10);
  for (const q of active.slice(8)) {
    const unsure = q.options.find((o) => o.isUnsure);
    assert.ok(unsure);
    answers[q.id] = unsure.id;
  }

  const result = evaluateQuiz(answers);
  assert.equal(result.confidenceLevel, "low");
  assert.equal(result.recommendations.length, 3);
  assert.equal(result.unsureCount, 10);
});

test("handles tie or balanced multi-faculty answers gracefully", () => {
  const answers: QuizAnswers = {
    q1: "q1-a",
    q2: "q2-b",
    q3: "q3-b",
    q4: "q4-d",
    q5: "q5-c",
    q6: "q6-a",
    q7: "q7-d",
    q8: "q8-c",
  };
  const active = getActiveQuestions(answers);
  for (const bq of active.slice(8)) {
    answers[bq.id] = bq.options[0].id;
  }
  const result = evaluateQuiz(answers);
  assert.equal(result.recommendations.length, 3);
  assert.ok(result.confidenceLevel !== "low");
  assert.ok(result.recommendations[0].reasons.length >= 2);
});

test("every single one of the 20 majors can be reached as a recommendation and Rank #1", () => {
  const reachedTop3 = new Set<string>();
  const reachedRank1 = new Set<string>();

  function buildTargetedAnswers(targetCode: string): QuizAnswers {
    const targetMajor = MAJORS.find((m) => m.code === targetCode)!;
    const answers: QuizAnswers = {};

    for (const q of CORE_QUESTIONS) {
      let bestOpt = q.options[0];
      let bestVal = -1;
      for (const opt of q.options) {
        if (opt.isUnsure) continue;
        const val =
          (opt.majorWeights?.[targetCode] ?? 0) * 3 +
          (opt.clusterWeights[targetMajor.clusterId] ?? 0) * 2 +
          (targetMajor.secondaryClusterId
            ? (opt.clusterWeights[targetMajor.secondaryClusterId] ?? 0) * 0.5
            : 0);
        if (val > bestVal) {
          bestVal = val;
          bestOpt = opt;
        }
      }
      answers[q.id] = bestOpt.id;
    }

    const active = getActiveQuestions(answers);
    for (const bq of active.slice(8)) {
      let bestOpt = bq.options[0];
      let bestVal = -1;
      for (const opt of bq.options) {
        if (opt.isUnsure) continue;
        const val =
          (opt.majorWeights?.[targetCode] ?? 0) * 3 +
          (opt.clusterWeights[targetMajor.clusterId] ?? 0) * 2;
        if (val > bestVal) {
          bestVal = val;
          bestOpt = opt;
        }
      }
      answers[bq.id] = bestOpt.id;
    }
    return answers;
  }

  for (const major of MAJORS) {
    const answers = buildTargetedAnswers(major.code);
    const result = evaluateQuiz(answers);
    for (const rec of result.recommendations) {
      reachedTop3.add(rec.major.code);
    }
    reachedRank1.add(result.recommendations[0].major.code);
  }

  for (const code of EXPECTED_CODES) {
    assert.ok(reachedTop3.has(code), `${code} never appeared in Top 3`);
    assert.ok(reachedRank1.has(code), `${code} could not reach Rank #1`);
  }
});

test("branching questions stay deterministic and ignore stale unused branch answers", () => {
  const answers: QuizAnswers = {
    q1: "q1-a",
    q2: "q2-a",
    q3: "q3-a",
    q4: "q4-a",
    q5: "q5-a",
    q6: "q6-a",
    q7: "q7-d",
    q8: "q8-b",
    [BRANCH_QUESTIONS.fat.id]: "bfat-cn10",
  };
  const active = getActiveQuestions(answers);
  assert.equal(active.length, 10);
  assert.equal(active[8].phase, "branch");
  assert.equal(active[9].phase, "branch");
  assert.notEqual(active[8].id, BRANCH_QUESTIONS.fat.id);

  answers[active[8].id] = active[8].options[0].id;
  const activeAfter = getActiveQuestions(answers);
  assert.equal(activeAfter[8].id, active[8].id);
  assert.equal(activeAfter[9].id, active[9].id);

  const result = evaluateQuiz(answers);
  assert.ok(!result.recommendations.some((r) => r.major.code === "CN10"));
});
