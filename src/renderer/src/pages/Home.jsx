import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <div>
      <h1>Página HOME!!!</h1>
      <h3>TESTEEEEEEE</h3>
      <Link to="/create">Ir para pagina create</Link>
    </div>
  )
}
