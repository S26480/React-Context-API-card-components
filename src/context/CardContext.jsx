import { createContext } from "react";

const CardContext = createContext();

export const CardProvider=({ children })=>{
    const cards=[
        {
            id:1,
            name:"Balamurugan",
            email:"bala@example.com",
            btnName:"Btn1"
        },
        {
            id:2,
            name:"Arun Kumar",
            email:"arun@example.com",
            btnName:"Btn2"
        },
        {
            id:3,
            name:"Priya Sharma",
            email:"priya@example.com",
            btnName:"Btn3"
        }
    ];
    return(
        <CardContext.Provider value={cards}>
            {children}
        </CardContext.Provider>
    );
};
export default CardContext;