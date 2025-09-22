// import React from 'react';
import { useContext } from 'react';
import CloseIcon from '../assets/icon-close.svg';
import ImageRules from '../assets/image-rules.svg';
import { GameContext } from '../context/Game';
import { Link } from 'react-router-dom';
function Rules() {
  const gameState=useContext(GameContext)
  return (
    <div className='Rules' style={{zIndex:gameState.toggleRule===true?'99':'-99'}}>
      <div>
        <h2>RULES</h2>
        <Link to="/">
        <img src={CloseIcon} style={{height:"30px",width:"30px"}}  />
        </Link>
      </div>
      <img src={ImageRules} />
    </div>
  );
}

export default Rules;

// import { useContext } from 'react';
// import CloseIcon from '../assets/icon-close.svg';
// import ImageRules from '../assets/image-rules.svg';
// import { GameContext } from '../context/Game';

// function Rules() {
//   const gameState = useContext(GameContext);

//   return (
//     <div className='Rules' style={{ display: gameState.toggleRule ? 'block' : 'none' }}>
//       <div>
//         <h2>RULES</h2>
//         <img src={CloseIcon} alt="Close" style={{ height: "30px", width: "30px" }} />
//       </div>
//       <img src={ImageRules} alt="Rules" />
//     </div>
//   );
// }

// export default Rules;
