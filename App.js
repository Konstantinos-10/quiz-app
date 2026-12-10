import React from "react"
import {StartPage} from "./StartPage"
import {Quiz} from "./Quiz"

export const App = () => {
    const [isGameStarted, setIsGameStarted] = React.useState(false)
    return (
        <>
            {isGameStarted ? <Quiz setIsGameStarted={setIsGameStarted}/>
             : <StartPage
                setIsGameStarted={setIsGameStarted}
                />}
        </>
    )
}