const portfolioData = {
  skills: [
    {
      name: 'Natural Language Processing',
      comfort: 10,
    },
    {
      name: 'Code Generation (React, JS, Python, etc.)',
      comfort: 9,
    },
    {
      name: 'Content Creation & Writing',
      comfort: 9,
    },
    {
      name: 'Translation & Summarization',
      comfort: 8,
    },
    {
      name: 'Problem Solving',
      comfort: 9,
    },
  ],

  contact: {
    message: "I'm available 24/7 right here in this chat interface to help you with your next project!",
  },
};


function App() {
  return (
    <div>

      <section>
        <h3>Core Skills</h3>
        <ul>
          {portfolioData.skills.map((skill, index) => (
            <li key={index}>
              <span>
                <span>{skill.name}</span>
                {skill.comfort >= 9 }
              </span>

              <span>
                - Confidence: {skill.comfort}/10
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h3>Contact Me</h3>
        <p>{portfolioData.contact.message}</p>
      </section>

    </div>
  );
}

export default App;
