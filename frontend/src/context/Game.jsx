/* eslint-disable no-unused-vars */
/* eslint-disable react/prop-types */
import { createContext, useState } from "react";

export const GameContext=createContext(null);

export const GameProvider = (props) =>{
    const [score,setScore]=useState(0);
    const [pick1,setPick1]=useState(1);
    const [pick2,setPick2]=useState(2);
    const [result,setResult]=useState("Draw");
    return <GameContext.Provider value={{score,setScore,pick1,setPick1,pick2,setPick2,result,setResult}}>{props.children}</GameContext.Provider>
};