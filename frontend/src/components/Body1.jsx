/* eslint-disable no-unused-vars */
// import React from 'react'
import rock from '../assets/icon-rock.svg'
import scissors from '../assets/icon-scissors.svg'
import paper from '../assets/icon-paper.svg'
import { GameContext } from '../context/Game'
import { useContext } from 'react'
import { Link } from 'react-router-dom'
import Rules from './Rules'

function Body1() {
  const gameState = useContext(GameContext);

  const calculate = async (n) => {
    const m = Math.floor(Math.random() * 3) + 1;
    let temp = "Draw";
    if ((n == 2 && m == 1) || (n == 3 && m == 2) || (n == 1 && m == 3)) {
      temp = "Win";
    }
    else {
      temp = "Lose"
      if (m == n) {
        temp="Draw"
      }
    }
    alert(temp+" "+n+" "+m+" "+gameState.score)
    await gameState.setPick1(n);
    await gameState.setPick2(m);
    await gameState.setResult(temp);
    if (temp === "Lose") gameState.setScore(a=>a-1);
    if (temp === "Win") gameState.setScore(a => a + 1)
  }

  return (
    <div className='Body1 Body'>
      <Link to="/rule"><button className='rules-btn'>Rules</button></Link>
      <Link to='result'>
        <div className='tools paperdiv' onClick={() => { calculate(1) }}><img src={paper} /></div>
      </Link>
      <Link to='result'>
        <div className='tools scissordiv' onClick={() => { calculate(2) }}><img src={scissors} /></div>
      </Link>
      <Link to='result'>
        <div className='tools rockdiv' onClick={() => { calculate(3) }}><img src={rock} /></div>
      </Link>

    </div>
  )
}

export default Body1
