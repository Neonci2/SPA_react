import { Link, Route, Routes } from "react-router-dom";
import './App.css'

import Home from './pages/Home/Home'
import Contato from './pages/Contato/Contato'
import Sobre from './pages/Sobre/Sobre'
import Produtos from './pages/produtos/Produtos'
import Promoção from './pages/Promoções/Promoções'

function App() {

  return (
    <div className='app-shell'>
      <header className="topbar">
        <h1>Mercado Quase Abrindo</h1>
        <nav className="menu">
          <Link to="/">Home</Link>
          <Link to="/sobre">Sobre</Link>
          <Link to="/contato">Contato</Link>
          <Link to="/produtos">Produtos</Link>
          <Link to="/promoções">Promoções</Link>
        </nav>
      </header>

      <main className="content">
        <Routes>
          <Route path="/" element={<Home/>}/>
          <Route path="/sobre" element={<Sobre/>}/>
          <Route path="/contato" element={<Contato/>}/>
          <Route path="/produtos" element={<Produtos/>}/>
          <Route path="/promoções" element={<Promoção/>}/>
        </Routes>
      </main>
    </div>
  )
}

export default App
