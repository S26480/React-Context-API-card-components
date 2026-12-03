
import { useContext } from 'react'
import Button from '../button/Button'
import CardContext from '../../context/CardContext'

const Card=({ name, email, btnName })=>{
    const{incrementCount}=useContext(CardContext);
    return(
        <div className="card">
            <div className="card-content">
                <h2 className="card-name">{name}</h2>
                <p className="card-email">{email}</p>
            </div>

            <div className="card-action">
                <Button name={btnName} onClick={incrementCount}/>
            </div>
        </div>
    );
};
export default Card;
