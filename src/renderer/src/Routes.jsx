import { Routes as RouterRoutes, Route } from 'react-router-dom'

import Home from './pages/home'
import Detail from './pages/detail'
import About from './pages/about'
import Create from './pages/create'
import Edit from './pages/edit'
import Layout from './components/Layout'

export default function Routes() {
  return (
    <RouterRoutes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="create" element={<Create />} />
        <Route path="about" element={<About />} />
        <Route path="customer/:id" element={<Detail />} />
        <Route path="edit/:id" element={<Edit />} />
      </Route>
    </RouterRoutes>
  )
}
