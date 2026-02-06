Candidate Ranking System

Project Overview

The Candidate Ranking System is a web-based application created to demonstrate how candidates can be evaluated, compared, and ranked using structured criteria.
The application visually presents rankings, detailed candidate profiles, and score comparisons to support informed decision-making.

This project is built purely for demonstration and learning purposes.

Demonstration Data Disclaimer

All candidate information used in this application is artificially generated.

* Candidate names, experience, and skills are randomly created
* Evaluation scores are programmatically assigned within a fixed range
* No real individuals, resumes, or company hiring data are involved

This approach ensures privacy, safety, and ease of testing while showcasing how such a system would work in a real-world scenario.

Job Role Context

The evaluation logic is designed around leadership and operational roles in the recycling and renewable energy domain, such as:

* Operations Manager
* Sustainability Lead
* Recycling Plant Supervisor
* Process Optimization Specialist

Evaluation Criteria

Each candidate is evaluated based on three core parameters.
Each parameter is scored on a scale of 0 to 10.

1.Crisis Management

Assesses a candidate’s ability to handle unexpected operational challenges, make decisions under pressure, and manage emergencies effectively.

Examples include equipment failure handling, safety incidents, or sudden operational disruptions.

2. Sustainability Awareness

Measures understanding and commitment towards environmentally responsible practices, waste management, regulatory compliance, and sustainability-focused decision-making.

3. Team Motivation

Evaluates leadership and interpersonal skills such as motivating teams, maintaining morale, communication, and collaboration in a work environment.

Score Assignment Logic

* Scores for Crisis Management, Sustainability Awareness, and Team Motivation are randomly generated for demonstration
* Total Score is calculated as the sum of all three evaluation parameters
* Rankings are based on the total score in descending order

The scoring logic is intentionally kept simple to clearly demonstrate the concept.

Visibility of Strengths and Weaknesses

The system clearly highlights each candidate’s strengths and weaknesses through:

* A ranked leaderboard showing top-performing candidates
* Individual candidate profile cards displaying detailed scores
* A color-coded score heatmap that allows quick visual comparison across candidates

This makes it easy to identify strong performers as well as areas where candidates may need improvement.

User Interface and Experience

The interface is designed to be clean, minimal, and professional:

* Structured tables for rankings
* Card-based layouts for profiles
* Color-based score visualization for quick interpretation
* Subtle hover effects and animations for better interactivity

The design is intentionally kept simple to suit HR and non-technical users.

Technologies Used

Frontend:

* React.js
* Vite
* Mantine UI
* JavaScript (ES6)

Development Tools:

* Node.js
* npm

How to Run the Project

Open a terminal in the project directory and follow the steps below.

Step 1: Navigate to the project root

```bash
cd recycling-candidate-ranking
```

Step 2: Move into the frontend folder

```bash
cd frontend
```

Step 3: Install dependencies (run once)

```bash
npm install
```

Step 4: Start the development server

```bash
npm run dev
```

Step 5: Open the application in the browser

```
http://localhost:5173
```

Project Structure Overview

```
recycling-candidate-ranking/
├── frontend/
│   ├── src/
│   │   ├── utils/
│   │   │   ├── generateCandidates.js
│   │   │   └── evaluateCandidates.js
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
├── database/
│   ├── schema.sql
│   └── sample_data.sql
│
├── ai.prompts/
│   └── prompts.md
│
└── screenshots/
```
Future Improvements

* Integration with real candidate data sources
* Resume parsing and skill extraction
* AI-based scoring instead of random values
* Filtering and search options for HR teams
* Exportable evaluation reports

Conclusion

This project demonstrates how structured evaluation and visual comparison can support better hiring decisions, particularly in sustainability-focused and operational roles.
It serves as a foundation that can be extended into a real-world recruitment support system.
