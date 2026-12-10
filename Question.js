import React from 'react'

export const Question = ({question, correctAnswer, answers, selectedAnswer, onSelect, isGameDone}) => {
    function buttonClass(answer) {
        if (!isGameDone) return answer === selectedAnswer ? "selected" : "unselected"
        if (answer === correctAnswer) return "correct"
        if (answer === selectedAnswer) return "wrong low-opacity-buttons"
        return "unselected low-opacity-buttons"
    }

    return (
        <div className="question-div">
            <p className="question">{question}</p>
            {answers.map(answer => (
                <button key={answer} onClick={() => onSelect(answer)} className={buttonClass(answer)}>
                    {answer}
                </button>
            ))}
        </div>
    )
}