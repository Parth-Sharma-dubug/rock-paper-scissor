/* eslint-disable no-unused-vars */
// import React from 'react'
import { useContext } from 'react'
import logo from '../assets/logo.svg'
import { GameContext } from '../context/Game'
import { Link } from 'react-router-dom'
function Score() {
  const gameState=useContext(GameContext)
  return (
    <div className='Score-Board'>
        <img src={logo} alt="" />
        <div>
            <h4>Score</h4>
            <span>{gameState.score}</span>
        </div>
      </div>
  )
}

export default Score
