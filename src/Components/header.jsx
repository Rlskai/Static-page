import '../App.css'
import ImgPath from '../assets/react-2.svg'
export default function Header(){
    return <header>
        <img src = {ImgPath} width = "50px"/>
        <h1>ReactFacts</h1>
    </header>
}

