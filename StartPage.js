import React from "react"

export const StartPage = ({setIsGameStarted}) => {
    return (
        <main className="start-page">
            <h1 className="start-title">Quizzical</h1>
            <p className="start-description">Five random questions. How many can you get?</p>
            <button className="start-button" onClick={() => setIsGameStarted(true)}>
                Start quiz
            </button>
        </main>
    )
}