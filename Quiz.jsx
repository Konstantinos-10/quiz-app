import React from "react"
import he from "he"
import {Question} from "./Question"

export const Quiz = ({setIsGameStarted}) => {
    const [questions, setQuestions] = React.useState([])
    const [isGameDone, setIsGameDone] = React.useState(false)
    
    React.useEffect(() => {
        fetch("https://opentdb.com/api.php?amount=5&category=21")
            .then(res => res.json())
            .then(data => setQuestions(data.results.map(q => {
                const correct = he.decode(q.correct_answer)
                return {
                    question: he.decode(q.question),
                    correct_answer: correct,
                    answers: shuffle([correct, ...q.incorrect_answers.map(a => he.decode(a))]),
                    selected: null,
                }
            })))        
    }, [])
    
    function selectAnswer(questionText, answer) {
        if (isGameDone) return
        setQuestions(prevQuestions => prevQuestions.map(q =>
            q.question === questionText ? { ...q, selected: answer } : q
        ))
    }    
    
    const correctGuesses = questions.filter(q => q.selected === q.correct_answer).length
    
    function shuffle(array) {
        const arr = [...array]
        for (let i = arr.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1))
            ;[arr[i], arr[j]] = [arr[j], arr[i]]
        }
        return arr
    }
    
    const displayQuestions = questions.map((q) => {
        return(
            <Question
                key={q.question}
                question={q.question}
                correctAnswer={q.correct_answer}
                answers={q.answers}
                selectedAnswer={q.selected}
                onSelect={(answer) => selectAnswer(q.question, answer)}
                isGameDone={isGameDone}
            />
        )
    }) 
    
    return(
        <>
            <div className="questions">
                {displayQuestions}
            </div>
            <div className="check-button-div">
            
            {isGameDone 
            ? 
            <div>
                <p>You scored {correctGuesses}/5 correct answers.</p>
                <button className="check-button" onClick={() => {
                    setQuestions([])
                    setIsGameStarted(false)
                    } }>
                    Restart The Game
                </button> 
            </div>
            
            : 
            <button className="check-button" onClick={() => setIsGameDone((prevIsGameDone) => !prevIsGameDone )}>
                Check answers
            </button> }
            </div>
        </>
    )
}