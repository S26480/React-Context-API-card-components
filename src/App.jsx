import { useContext } from 'react'
import Card from './components/card/Card'
import CardContext from './context/CardContext'
import './App.css'

function App() {
    const cards=useContext(CardContext);
    return (
        <div className="app-container">
            {cards.map((card) => (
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
