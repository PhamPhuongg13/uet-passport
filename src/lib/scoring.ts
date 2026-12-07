import { CLUSTER_MAP, CLUSTERS } from "../data/clusters.ts";
import { MAJOR_MAP, MAJORS } from "../data/majors.ts";
import { BRANCH_QUESTIONS, CORE_QUESTIONS } from "../data/questions.ts";
import type {
  ClusterId,
  ClusterSummary,
  Major,
  QuizAnswers,
  QuizOption,
  QuizQuestion,
  QuizResult,
  RecommendedMajor,
} from "../types/quiz.ts";

const GATEWAY_EXPLORER_CODES = ["CN1", "CN17", "CN18"] as const;

function initClusterScores(): Record<ClusterId, number> {
  return {
    fit: 0,
    iai: 0,
    fet: 0,
    fema: 0,
    fcte: 0,
    sae: 0,
    fepn: 0,
    fat: 0,
  };
}

function getMaxPossibleClusterWeights(
  questions: QuizQuestion[],
): Record<ClusterId, number> {
  const maxes = initClusterScores();
  for (const question of questions) {
    const questionMax = initClusterScores();
    for (const option of question.options) {
      for (const [cid, weight] of Object.entries(option.clusterWeights)) {
        const id = cid as ClusterId;
        if (typeof weight === "number" && weight > questionMax[id]) {
          questionMax[id] = weight;
        }
      }
    }
    for (const cluster of CLUSTERS) {
      maxes[cluster.id] += questionMax[cluster.id];
    }
  }
  return maxes;
}

function computeClusterSummaries(
  questions: QuizQuestion[],
  answers: QuizAnswers,
): ClusterSummary[] {
  const raw = initClusterScores();
  const maxPossible = getMaxPossibleClusterWeights(questions);

  for (const question of questions) {
    const chosenId = answers[question.id];
    if (!chosenId) continue;
    const option = question.options.find((opt) => opt.id === chosenId);
    if (!option || option.isUnsure) continue;
    for (const [cid, weight] of Object.entries(option.clusterWeights)) {
      if (typeof weight === "number") {
        raw[cid as ClusterId] += weight;
      }
    }
  }

  return CLUSTERS.map((cluster) => {
    const denom = maxPossible[cluster.id];
    const normalizedScore = denom > 0 ? raw[cluster.id] / denom : 0;
    return {
      cluster,
      normalizedScore,
      rawScore: raw[cluster.id],
    };
  }).sort((a, b) => {
    if (b.normalizedScore !== a.normalizedScore) {
      return b.normalizedScore - a.normalizedScore;
    }
    if (b.rawScore !== a.rawScore) {
      return b.rawScore - a.rawScore;
    }
    return a.cluster.stampCode.localeCompare(b.cluster.stampCode);
  });
}

/**
 * Resolves the active 10-question sequence for the current answers.
 * Q1..Q8 are fixed core questions; Q9 and Q10 branch deterministically from Q1..Q8 answers
 * so going back and changing Q9/Q10 never mutates which questions Q9/Q10 are.
 */
export function getActiveQuestions(answers: QuizAnswers): QuizQuestion[] {
  const coreRankings = computeClusterSummaries(CORE_QUESTIONS, answers);
  const top1 = coreRankings[0];
  const top2 = coreRankings[1];

  const hasSignal = top1 && top1.rawScore > 0;
  const firstBranchKey: ClusterId | "general-explorer" = hasSignal
    ? top1.cluster.id
    : "general-explorer";

  const secondHasSignal = top2 && top2.rawScore > 0;
  const secondBranchKey: ClusterId | "general-explorer" =
    secondHasSignal && top2.cluster.id !== firstBranchKey
      ? top2.cluster.id
      : firstBranchKey === "general-explorer"
        ? "fit"
        : "general-explorer";

  return [
    ...CORE_QUESTIONS,
    BRANCH_QUESTIONS[firstBranchKey],
    BRANCH_QUESTIONS[secondBranchKey],
  ];
}

function collectChosenPairs(
  questions: QuizQuestion[],
  answers: QuizAnswers,
): Array<{ question: QuizQuestion; option: QuizOption }> {
  const chosen: Array<{ question: QuizQuestion; option: QuizOption }> = [];
  for (const question of questions) {
    const optId = answers[question.id];
    if (!optId) continue;
    const option = question.options.find((opt) => opt.id === optId);
    if (option) {
      chosen.push({ question, option });
    }
  }
  return chosen;
}

function buildReasonsForMajor(
  major: Major,
  chosenPairs: Array<{ question: QuizQuestion; option: QuizOption }>,
): string[] {
  const scoredSnippets: Array<{ relevance: number; text: string }> = [];

  for (const { option } of chosenPairs) {
    if (option.isUnsure || !option.reasonSnippet) continue;
    const directMajorWeight = option.majorWeights?.[major.code] ?? 0;
    const primaryClusterWeight = option.clusterWeights[major.clusterId] ?? 0;
    const secondaryClusterWeight = major.secondaryClusterId
      ? (option.clusterWeights[major.secondaryClusterId] ?? 0) * 0.6
      : 0;

    const relevance =
      directMajorWeight * 2 + primaryClusterWeight + secondaryClusterWeight;
    if (relevance > 0) {
      scoredSnippets.push({
        relevance,
        text: option.reasonSnippet,
      });
    }
  }

  scoredSnippets.sort((a, b) => b.relevance - a.relevance);

  const uniqueSnippets: string[] = [];
  for (const item of scoredSnippets) {
    if (!uniqueSnippets.includes(item.text)) {
      uniqueSnippets.push(item.text);
    }
    if (uniqueSnippets.length >= 2) break;
  }

  const reasons: string[] = [];
  if (uniqueSnippets[0]) {
    reasons.push(`Phản ánh sở thích của bạn khi ${uniqueSnippets[0]}.`);
  }
  if (uniqueSnippets[1]) {
    reasons.push(`Kết hợp với xu hướng ${uniqueSnippets[1]}.`);
  }
  if (reasons.length === 0) {
    const groupName = CLUSTER_MAP[major.clusterId].name;
    reasons.push(
      `Thuộc nhóm "${groupName}" tại ${major.faculty}, phù hợp để bạn tìm hiểu thêm.`,
    );
  }

  return reasons;
}

export function evaluateQuiz(answers: QuizAnswers): QuizResult {
  const activeQuestions = getActiveQuestions(answers);
  const chosenPairs = collectChosenPairs(activeQuestions, answers);
  const clusterRankings = computeClusterSummaries(activeQuestions, answers);

  const unsureCount = chosenPairs.filter((p) => p.option.isUnsure).length;
  const answeredCount = chosenPairs.length;
  const totalClusterSignal = clusterRankings.reduce(
    (sum, item) => sum + item.rawScore,
    0,
  );

  const isLowConfidence =
    unsureCount >= 6 || totalClusterSignal <= 3 || answeredCount < 5;

  const top1 = clusterRankings[0];
  const top2 = clusterRankings[1];
  const isCloseTie =
    !isLowConfidence &&
    top1.normalizedScore > 0 &&
    top1.normalizedScore - top2.normalizedScore <= 0.06;

  const clusterNormMap = {} as Record<ClusterId, number>;
  for (const summary of clusterRankings) {
    clusterNormMap[summary.cluster.id] = summary.normalizedScore;
  }

  if (isLowConfidence) {
    const gatewayMajors = GATEWAY_EXPLORER_CODES.map(
      (code) => MAJOR_MAP[code],
    ).filter(Boolean);

    const recommendations: RecommendedMajor[] = gatewayMajors.map(
      (major, idx) => ({
        major,
        rank: (idx + 1) as 1 | 2 | 3,
        badge: `Gợi ý khởi đầu #${idx + 1}`,
        reasons: [
          `Đại diện cho nhóm "${CLUSTER_MAP[major.clusterId].name}" để bạn đọc thử và đối chiếu sở thích.`,
        ],
      }),
    );

    return {
      confidenceLevel: "low",
      isCloseTie: false,
      primaryStamp: top1.rawScore > 0 ? top1.cluster : CLUSTERS[0],
      secondaryStamp: null,
      clusterRankings,
      recommendations,
      answeredCount,
      unsureCount,
      summaryNote:
        "Sở thích của bạn đang ở trạng thái mở. Bạn có thể xem thử 3 ngành gợi ý bên dưới hoặc khám phá toàn bộ 20 ngành học tại UET.",
    };
  }

  const majorMaxDirect: Record<string, number> = {};
  const majorRawDirect: Record<string, number> = {};
  for (const major of MAJORS) {
    majorMaxDirect[major.code] = 0;
    majorRawDirect[major.code] = 0;
  }

  for (const question of activeQuestions) {
    const qMax: Record<string, number> = {};
    for (const opt of question.options) {
      if (!opt.majorWeights) continue;
      for (const [code, w] of Object.entries(opt.majorWeights)) {
        if (w > (qMax[code] ?? 0)) {
          qMax[code] = w;
        }
      }
    }
    for (const [code, w] of Object.entries(qMax)) {
      if (code in majorMaxDirect) {
        majorMaxDirect[code] += w;
      }
    }

    const chosenId = answers[question.id];
    const chosenOpt = question.options.find((opt) => opt.id === chosenId);
    if (chosenOpt && !chosenOpt.isUnsure && chosenOpt.majorWeights) {
      for (const [code, w] of Object.entries(chosenOpt.majorWeights)) {
        if (code in majorRawDirect) {
          majorRawDirect[code] += w;
        }
      }
    }
  }

  const scoredMajors = MAJORS.map((major) => {
    const primaryNorm = clusterNormMap[major.clusterId] ?? 0;
    const secondaryNorm = major.secondaryClusterId
      ? (clusterNormMap[major.secondaryClusterId] ?? 0)
      : 0;
    const directMax = majorMaxDirect[major.code];
    const directNorm = directMax > 0 ? majorRawDirect[major.code] / directMax : 0;

    const branchDirectBonus = chosenPairs.reduce((acc, pair) => {
      if (pair.question.phase !== "branch" || pair.option.isUnsure) return acc;
      const bw = pair.option.majorWeights?.[major.code] ?? 0;
      return acc + (bw >= 2.5 ? 1.5 : bw > 0 ? 0.5 : 0);
    }, 0);

    const totalScore =
      primaryNorm * 5.0 +
      secondaryNorm * 1.8 +
      directNorm * 4.5 +
      branchDirectBonus;

    return {
      major,
      totalScore,
      directRaw: majorRawDirect[major.code],
      primaryNorm,
    };
  }).sort((a, b) => {
    if (Math.abs(b.totalScore - a.totalScore) > 1e-6) {
      return b.totalScore - a.totalScore;
    }
    if (Math.abs(b.directRaw - a.directRaw) > 1e-6) {
      return b.directRaw - a.directRaw;
    }
    if (Math.abs(b.primaryNorm - a.primaryNorm) > 1e-6) {
      return b.primaryNorm - a.primaryNorm;
    }
    return a.major.code.localeCompare(b.major.code);
  });

  const selected: Major[] = [scoredMajors[0].major];
  for (const candidate of scoredMajors.slice(1)) {
    if (selected.length === 3) break;
    const sameClusterCount = selected.filter(
      (m) => m.clusterId === candidate.major.clusterId,
    ).length;
    if (sameClusterCount < 2) {
      selected.push(candidate.major);
    }
  }
  for (const candidate of scoredMajors) {
    if (selected.length === 3) break;
    if (!selected.some((m) => m.code === candidate.major.code)) {
      selected.push(candidate.major);
    }
  }

  const badgeLabels = [
    "Gợi ý #1",
    "Gợi ý #2",
    "Gợi ý #3",
  ] as const;

  const recommendations: RecommendedMajor[] = selected.map((major, idx) => ({
    major,
    rank: (idx + 1) as 1 | 2 | 3,
    badge: badgeLabels[idx],
    reasons: buildReasonsForMajor(major, chosenPairs),
  }));

  const confidenceLevel =
    unsureCount >= 3 || isCloseTie ? "moderate" : "clear";

  const summaryNote = isCloseTie
    ? `Bạn quan tâm khá cân bằng giữa "${top1.cluster.name}" và "${top2.cluster.name}". Dưới đây là 3 ngành học gợi ý để bạn so sánh và tìm hiểu thêm.`
    : `Qua ${answeredCount - unsureCount} tình huống bạn vừa chọn, sở thích nổi bật của bạn nghiêng về nhóm "${top1.cluster.name}".`;

  return {
    confidenceLevel,
    isCloseTie,
    primaryStamp: top1.cluster,
    secondaryStamp: top2 && top2.rawScore > 0 ? top2.cluster : null,
    clusterRankings,
    recommendations,
    answeredCount,
    unsureCount,
    summaryNote,
  };
}
