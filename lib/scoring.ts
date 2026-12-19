import type { Scores } from "../types/index";

export function calculateScore(scores: Scores, weights: Scores) {
  return Math.round(
    (scores.technical * weights.technical +
      scores.experience * weights.experience +
      scores.education * weights.education +
      scores.communication * weights.communication +
      scores.problemSolving * weights.problemSolving) /
      100,
  );
}

export function getRecommendation(score: number) {
  if (score >= 85) return "Highly Recommended";
  if (score >= 70) return "Recommended";
  if (score >= 50) return "Needs Further Review";
  return "Not Recommended";
}
