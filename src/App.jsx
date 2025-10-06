import './App.css';
import {ColorList} from './components/ColorList/ColorList.jsx';

const name = "Markian";
const src = "https://avatars.githubusercontent.com/u/122627880?v=4";
const alt = "Image";
const object = {
  name: "GitHub",
  url: "https://github.com/MarkiianPerliak?tab=repositories"
}
const number1 = 5;
const number2 = 3;
const array = ["Yellow", "Red", "Blue"]


export const App = () => {
  return (
    <div className='App'>
    <h1>{name}</h1>
    <p>Ласкаво просимо до нашого сайту!</p>
    <img src={src} alt={alt}></img>
    <a href={object.url}>{object.name}</a>
    <p>{number1 + number2}</p>
    <ColorList colors={array}/>
    </div>
  )
}