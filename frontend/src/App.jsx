import {
  Table,
  Title,
  Container,
  Card,
  Text,
  SimpleGrid,
  Group,
  Divider,
  Box,
} from "@mantine/core";
import { generateCandidates } from "./utils/generateCandidates";
import { evaluateCandidate } from "./utils/evaluateCandidates";

/* ================= HEATMAP COLOR HELPER ================= */
function getHeatColor(score) {
  if (score >= 8) return "#2f9e44"; // green
  if (score >= 5) return "#fab005"; // yellow
  return "#e03131"; // red
}

export default function App() {
  const candidates = generateCandidates(40).map((candidate) => {
    const evaluation = evaluateCandidate();

    const totalScore =
      evaluation.crisis_management +
      evaluation.sustainability +
      evaluation.team_motivation;

    return {
      ...candidate,
      ...evaluation,
      totalScore,
    };
  });

  const topCandidates = [...candidates]
    .sort((a, b) => b.totalScore - a.totalScore)
    .slice(0, 10);

  return (
    <>
      {/* ================= HEADER ================= */}
      <Box
        px="lg"
        py="sm"
        mb="xl"
        style={{
          borderBottom: "1px solid #e9ecef",
          backgroundColor: "#f8f9fa",
        }}
      >
        <Group justify="space-between">
          <Group>
            <Title order={3} fw={700} c="green">
              VENTU RENEWABLE P.L.
            </Title>
            <Text size="sm" c="dimmed">
              Candidate Evaluation Dashboard
            </Text>
          </Group>

          <Text size="sm" c="dimmed">
            HR Evaluation System
          </Text>
        </Group>
      </Box>

      {/* ================= MAIN CONTENT ================= */}
      <Container size="lg" pb="xl">
        <Title order={2} mb="xs">
          Top Candidates Overview
        </Title>
        <Text mb="md" c="dimmed">
          Data-driven ranking based on leadership, sustainability, and crisis
          management.
        </Text>

        {/* ================= LEADERBOARD ================= */}
        <Table
          striped
          highlightOnHover
          withTableBorder
          mb="xl"
          style={{
            transition: "all 0.2s ease",
          }}
        >
          <Table.Thead>
            <Table.Tr>
              <Table.Th>Rank</Table.Th>
              <Table.Th>Name</Table.Th>
              <Table.Th>Experience (Years)</Table.Th>
              <Table.Th>Total Score</Table.Th>
            </Table.Tr>
          </Table.Thead>

          <Table.Tbody>
            {topCandidates.map((candidate, index) => (
              <Table.Tr
                key={candidate.id}
                style={{
                  transition: "background-color 0.2s ease",
                  cursor: "pointer",
                }}
              >
                <Table.Td>{index + 1}</Table.Td>
                <Table.Td>{candidate.name}</Table.Td>
                <Table.Td>{candidate.experience}</Table.Td>
                <Table.Td fw={700} c="green">
                  {candidate.totalScore}
                </Table.Td>
              </Table.Tr>
            ))}
          </Table.Tbody>
        </Table>

        <Divider my="lg" />

        {/* ================= CANDIDATE CARDS ================= */}
        <Title order={3} mb="sm">
          Candidate Profiles
        </Title>

        <SimpleGrid cols={3} spacing="lg" mb="xl">
          {topCandidates.map((candidate) => (
            <Card
              key={candidate.id}
              shadow="sm"
              padding="lg"
              radius="md"
              withBorder
              style={{
                transition: "transform 0.25s ease, box-shadow 0.25s ease",
                cursor: "pointer",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-6px)";
                e.currentTarget.style.boxShadow =
                  "0 12px 20px rgba(0,0,0,0.08)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "";
              }}
            >
              <Text fw={600} size="lg">
                {candidate.name}
              </Text>

              <Text size="sm" c="dimmed">
                Experience: {candidate.experience} years
              </Text>

              <Text size="sm" mt="xs">
                <strong>Skills:</strong> {candidate.skills}
              </Text>

              <Divider my="sm" />

              <Text size="sm">
                Crisis Management: {candidate.crisis_management}
              </Text>
              <Text size="sm">
                Sustainability: {candidate.sustainability}
              </Text>
              <Text size="sm">
                Team Motivation: {candidate.team_motivation}
              </Text>

              <Text fw={700} mt="sm" c="green">
                Total Score: {candidate.totalScore}
              </Text>
            </Card>
          ))}
        </SimpleGrid>

        <Divider my="lg" />

        {/* ================= SCORE HEATMAP ================= */}
        <Title order={3} mb="sm">
          Score Heatmap
        </Title>

        <Table withTableBorder>
          <Table.Thead>
            <Table.Tr>
              <Table.Th>Name</Table.Th>
              <Table.Th>Crisis</Table.Th>
              <Table.Th>Sustainability</Table.Th>
              <Table.Th>Motivation</Table.Th>
            </Table.Tr>
          </Table.Thead>

          <Table.Tbody>
            {topCandidates.map((candidate) => (
              <Table.Tr key={candidate.id}>
                <Table.Td>{candidate.name}</Table.Td>

                {[candidate.crisis_management,
                  candidate.sustainability,
                  candidate.team_motivation].map((score, idx) => (
                  <Table.Td
                    key={idx}
                    style={{
                      backgroundColor: getHeatColor(score),
                      color: "white",
                      textAlign: "center",
                      transition: "transform 0.2s ease",
                      cursor: "default",
                    }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.transform = "scale(1.05)")
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.transform = "scale(1)")
                    }
                  >
                    {score}
                  </Table.Td>
                ))}
              </Table.Tr>
            ))}
          </Table.Tbody>
        </Table>
      </Container>
    </>
  );
}
