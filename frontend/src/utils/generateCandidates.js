import { faker } from "@faker-js/faker";

const skillsPool = [
  "Operations Management",
  "Sustainability Practices",
  "Team Leadership",
  "Safety Compliance",
  "Process Optimization",
  "Waste Management"
];

export function generateCandidates(count = 40) {
  return Array.from({ length: count }).map((_, index) => ({
    id: index + 1,
    name: faker.person.fullName(),
    experience: faker.number.int({ min: 1, max: 15 }),
    skills: faker.helpers.arrayElements(skillsPool, 3).join(", "),
  }));
}
