import Options from "./Options";

function Questions({ questions, answer, dispatch }) {
  console.log(questions);
  return (
    <div>
      <h3>{questions.question}</h3>
      <Options questions={questions} answer={answer} dispatch={dispatch} />
    </div>
  );
}

export default Questions;
