function FinishScreen({ points, maxPossible, highscore, dispatch }) {
  const percent = (points / maxPossible) * 100;
  return (
    <>
      <p className="result">
        You scored <strong>{points}</strong> out of {maxPossible} (
        {Math.ceil(percent)}%)
      </p>
      <p className="highscore">(Highscore: {highscore} points)</p>
      <button
        className="btn btn-ui"
        onClick={() => dispatch({ type: "restart" })}
      >
        Restart Quiz
      </button>
    </>
  );
}

export default FinishScreen;
