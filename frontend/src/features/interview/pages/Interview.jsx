import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import '../style/interview.scss';
import { useinterview } from '../hooks/useinterview';

// const report = {
//   matchscore: 85,
//   technicalquestions: [
//     {
//       question: 'How do you handle user authentication and authorization using JWT and secure cookies in a Node.js and Express application?',
//       intention: 'To verify the candidate\'s understanding of secure session management, token storage (cookies vs local storage), and Express middleware implementation.',
//       answer: 'Explain the process of generating a JWT upon successful login, setting it inside an HttpOnly, secure, and SameSite cookie on the client side. Mention creating a custom Express middleware to extract the token from the cookies, verify it using a secret key, and attach the decoded user payload to the request object for downstream controllers.'
//     },
//     {
//       question: 'What is the difference between MongoDB and PostgreSQL, and when would you choose one over the other?',
//       intention: 'To assess the candidate\'s database design knowledge across both NoSQL (Document-based) and Relational paradigms, as required by the job description.',
//       answer: 'Explain that MongoDB is a NoSQL document database ideal for unstructured or semi-structured data requiring high scalability and rapid schema evolution. PostgreSQL is a relational database best suited for structured data requiring complex queries, ACID compliance, and strict schema definitions with foreign key relations. Mention using MongoDB for flexible JSON-like documents and PostgreSQL for relational data models.'
//     },
//     {
//       question: 'How do you optimize React application performance for rendering large lists or complex component trees?',
//       intention: 'To evaluate the candidate\'s frontend optimization skills and React lifecycle knowledge.',
//       answer: 'Discuss techniques such as using React.memo for preventing unnecessary re-renders, useCallback and useMemo hooks for memoizing functions and expensive calculations, virtualization libraries for rendering large lists, and lazy loading components using React.lazy and Suspense.'
//     }
//   ],
//   behaviourquestions: [
//     {
//       question: 'Tell me about a time when you had to learn a new technology quickly to complete a project or internship task.',
//       intention: 'To gauge the candidate\'s self-learning capabilities, adaptability, and approach to overcoming knowledge gaps.',
//       answer: 'Use the STAR method (Situation, Task, Action, Result). Describe the project context (e.g., building the RAG chatbot or full-stack messenger), the specific technology you had to learn on the fly (like LangChain or Tailwind CSS), the steps you took to study and implement it, and the successful outcome of the project.'
//     },
//     {
//       question: 'Can you describe a situation where you debugged a difficult issue in a web application?',
//       intention: 'To understand the candidate\'s problem-solving methodology, debugging skills, and patience under pressure.',
//       answer: 'Share a specific scenario involving an elusive bug in a full-stack application (such as an API communication error or state synchronization issue in React). Explain how you reproduced the issue, checked server logs, used browser developer tools or console logging to isolate the root cause, and successfully applied a fix.'
//     }
//   ],
//   skillgap: [
//     { skill: 'Docker', severity: 'medium' },
//     { skill: 'PostgreSQL', severity: 'medium' },
//     { skill: 'TypeScript', severity: 'low' },
//     { skill: 'Automated Testing (Jest)', severity: 'medium' },
//     { skill: 'CI/CD pipelines', severity: 'low' }
//   ],
//   preparationplan: [
//     {
//       day: 1,
//       focus: 'PostgreSQL Fundamentals',
//       task: [
//         'Review PostgreSQL basic queries, joins, and indexing.',
//         'Practice setting up tables, foreign keys, and constraints.',
//         'Integrate PostgreSQL with a basic Express application using a node driver like pg or an ORM like Prisma/Sequelize.'
//       ]
//     },
//     {
//       day: 2,
//       focus: 'Docker Basics',
//       task: [
//         'Learn core Docker concepts: containers, images, Dockerfiles, and Docker Compose.',
//         'Containerize a simple Node.js and MongoDB application.',
//         'Practice running multi-container applications using docker-compose.'
//       ]
//     },
//     {
//       day: 3,
//       focus: 'Automated Testing & Security',
//       task: [
//         'Learn basics of testing Node.js APIs using Jest and Supertest.',
//         'Review JWT authentication flow and best practices for secure HTTP-only cookies.',
//         'Write unit tests for at least two backend endpoints.'
//       ]
//     },
//     {
//       day: 4,
//       focus: 'TypeScript Basics',
//       task: [
//         'Learn basic TypeScript syntax, types, interfaces, and generics.',
//         'Convert a small JavaScript function/module into TypeScript.',
//         'Understand how to use TypeScript with Express and React.'
//       ]
//     },
//     {
//       day: 5,
//       focus: 'Mock Interview & Project Revision',
//       task: [
//         'Review resume projects, specifically focusing on API design, state management in React, and database queries.',
//         'Practice behavioral interview questions using the STAR method.',
//         'Do a final code and portfolio review.'
//       ]
//     }
//   ]
// };

const Interview = () => {
  const [activenav, setactivenav] = useState("technical")
  const { report, loading, generatepdffromhtml } = useinterview()
  const { interviewid } = useParams();
  if (loading || !report) {
    return (<main className="loading-screen">
      <h1>Loading...</h1>
    </main>)
  }


  return (
    <main className='interview-report-page'>
      <div className='report-shell'>
        <header className='report-header'>
          <div className='header-copy'>
            <p className='eyebrow'>Interview report</p>
            <h1>Candidate Evaluation</h1>
            <button className='download-btn' onClick={() => generatepdffromhtml(interviewid)}>
              Download PDF
            </button>
          </div>

          <div className='score-card'>
            <div className='score-info'>
              <span className='score-label'>Match Score</span>
              <small>ID: {interviewid}</small>
            </div>
            <div className='score-badge'>
              <span>{report.matchscore}%</span>
            </div>
          </div>
        </header>

        <section className='report-grid'>
          <div className='left-column'>
            <div className='section-card'>
              <div className='section-header'>
                <h2>Technical Questions</h2>
              </div>

              <div className='question-list'>
                {report.technicalquestions.map((item, index) => (
                  <article key={index} className='question-card'>
                    <p className='question-number'>Q{index + 1}</p>
                    <h3>{item.question}</h3>
                    <div className='answer-block'>
                      <span className='label'>Intention</span>
                      <p>{item.intention}</p>
                    </div>
                    <div className='answer-block'>
                      <span className='label'>Answer</span>
                      <p>{item.answer}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            <div className='section-card'>
              <div className='section-header'>
                <h2>Behavioral Questions</h2>
              </div>

              <div className='question-list'>
                {report.behaviourquestions.map((item, index) => (
                  <article key={index} className='question-card'>
                    <p className='question-number'>B{index + 1}</p>
                    <h3>{item.question}</h3>
                    <div className='answer-block'>
                      <span className='label'>Intention</span>
                      <p>{item.intention}</p>
                    </div>
                    <div className='answer-block'>
                      <span className='label'>Answer</span>
                      <p>{item.answer}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>

          <aside className='right-column'>
            <div className='section-card compact'>
              <div className='section-header'>
                <h2>Skill Gaps</h2>
              </div>

              <ul className='skill-list'>
                {report.skillgap.map((skill, index) => (
                  <li key={index} className={`skill-item ${skill.severity}`}>
                    <span>{skill.skill}</span>
                    <em>{skill.severity}</em>
                  </li>
                ))}
              </ul>
            </div>

            <div className='section-card compact'>
              <div className='section-header'>
                <h2>Preparation Plan</h2>
              </div>

              <div className='plan-list'>
                {report.preparationplan.map((plan) => (
                  <article key={plan.day} className='plan-card'>
                    <div className='day-pill'>Day {plan.day}</div>
                    <h3>{plan.focus}</h3>
                    <ul>
                      {plan.task.map((task, idx) => (
                        <li key={idx}>{task}</li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </div>
          </aside>
        </section>
      </div>
    </main>
  );
};

export default Interview;