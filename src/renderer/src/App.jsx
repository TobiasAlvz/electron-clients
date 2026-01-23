import Routes from './Routes'
import './styles/app.css'
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClient } from './lib/react-query'
import { HashRouter } from 'react-router-dom'

export default function App() {
  return (
    <HashRouter>
      <QueryClientProvider client={queryClient}>
        <div className="app-container">
          <Routes />
        </div>
      </QueryClientProvider>
    </HashRouter>
  )
}
