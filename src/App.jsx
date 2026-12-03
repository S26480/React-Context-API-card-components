import { useContext } from 'react'
import Card from './components/card/Card'
import CardContext from './context/CardContext'
import './App.css'

function App(){
    const{ cards, count }=useContext(CardContext);
    return(
        <div className="app-container">
            <h2 className="count">{count}</h2>
            {cards.map((card)=>(
                <Card
                    key={card.id}
                    name={card.name}
                    email={card.email}
                    btnName={card.btnName}
                />
            ))}
        </div>
    );
}
export default App;
