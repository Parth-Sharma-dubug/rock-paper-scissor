/* eslint-disable no-unused-vars */
// import React from 'react'
import scissors from '../assets/icon-scissors.svg'
import paper from '../assets/icon-paper.svg'
import rock from '../assets/icon-rock.svg'
import {Link} from 'react-router-dom'
import { GameContext } from '../context/Game'
import { useContext } from 'react'

function Body2() {
    const gameState=useContext(GameContext)

    return (
        <div className="Body2 Body">
            <Link to="/rule"><button className='rules-btn'>Rules</button></Link>
            <div className='div1'>
                <h2>You Picked</h2>
                <h2>House Picked</h2>
            </div>
            <div>
                <div className={`tools ${gameState.pick1===1?"paper":gameState.pick1===2?"scissor":"rock"}div`}><img src={gameState.pick1===1?paper:gameState.pick1===2?scissors:rock} /></div>
                {    
                <div className='result-div'>
                    <h1>YOU {gameState.result}</h1>
                    <Link to='/'><button>Play Again</button></Link>
                </div>
                }
                <div className={`tools ${gameState.pick2===1?"paper":gameState.pick2===2?"scissor":"rock"}div`}><img src={gameState.pick2===1?paper:gameState.pick2===2?scissors:rock} /></div>
            </div>
        </div>
    )
}

export default Body2
