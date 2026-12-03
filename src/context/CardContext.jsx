
import { createContext, useState } from "react";

const CardContext=createContext();
export const CardProvider=({ children })=>{
    const[count, setCount]=useState(0);
    const incrementCount=()=>{
        setCount(count + 1);
    };
    const cards=[
        {
            id: 1,
            name: "Balamurugan",
            email: "bala@example.com",
            btnName: "Btn1"
        },
        {
            id: 2,
            name: "Arun Kumar",
            email: "arun@example.com",
            btnName: "Btn2"
        },
        {
            id: 3,
            name: "Priya Sharma",
            email: "priya@example.com",
            btnName: "Btn3"
        }
    ];
    return(
        <CardContext.Provider value={{ cards, count, incrementCount }}>
            {children}
        </CardContext.Provider>
    );
};
export default CardContext;
