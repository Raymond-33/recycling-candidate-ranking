export function evaluateCandidate() {
  return {
    crisis_management: Math.floor(Math.random() * 11), // 0–10
    sustainability: Math.floor(Math.random() * 11),
    team_motivation: Math.floor(Math.random() * 11),
  };
}
