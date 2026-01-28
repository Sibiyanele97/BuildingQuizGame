const questions = [
    {
      category: "JavaScript",
      question: "Which keyword is used to declare a variable in JavaScript?",
      choices: ["var", "int", "string"],
      answer: "var"
    },
    {
      category: "Math",
      question: "What is 5 + 7?",
      choices: ["10", "12", "14"],
      answer: "12"
    },
    {
      category: "Geography",
      question: "Which continent is South Africa located in?",
      choices: ["Asia", "Africa", "Europe"],
      answer: "Africa"
    },
    {
      category: "Science",
      question: "What gas do humans breathe in to survive?",
      choices: ["Oxygen", "Carbon Dioxide", "Nitrogen"],
      answer: "Oxygen"
    },
    {
      category: "Computers",
      question: "What does CPU stand for?",
      choices: ["Central Processing Unit", "Computer Personal Unit", "Central Program Utility"],
      answer: "Central Processing Unit"
    }
  ];
  
  
 
  function getRandomQuestion(questionsArray) {
    const randomIndex = Math.floor(Math.random() * questionsArray.length);
    return questionsArray[randomIndex];
  }
  
  
 
  function getRandomComputerChoice(choicesArray) {
    const randomIndex = Math.floor(Math.random() * choicesArray.length);
    return choicesArray[randomIndex];
  }
  
  
  
  function getResults(questionObj, computerChoice) {
    if (computerChoice === questionObj.answer) {
      return "The computer's choice is correct!";
    } else {
      return `The computer's choice is wrong. The correct answer is: ${questionObj.answer}`;
    }
  }
  
  

  const randomQuestion = getRandomQuestion(questions);
  const computerChoice = getRandomComputerChoice(randomQuestion.choices);
  const result = getResults(randomQuestion, computerChoice);
  
  console.log("Category:", randomQuestion.category);
  console.log("Question:", randomQuestion.question);
  console.log("Choices:", randomQuestion.choices);
  console.log("Computer chose:", computerChoice);
  console.log(result);
  