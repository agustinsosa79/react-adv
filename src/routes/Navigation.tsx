import { BrowserRouter, Navigate, NavLink } from "react-router"
import { Routes, Route} from 'react-router-dom'
import logo from '../assets/react.svg'

import {routes}  from './routes.ts'
import { Suspense } from "react"

const Navigation = () => {
  return (
    <Suspense fallback={<p>Loading...</p>}>

    <BrowserRouter>
    <div className="main-layout">
        <nav>
            <img src={logo} alt="React-logo"/>
            <ul>
        {routes.map((r) => (
            <li key={r.to}>
                    <NavLink to={r.to}>{r.name}</NavLink>
                </li>
        ))}
        </ul>
        </nav>
        <Routes>
            {routes.map((r) => (<Route key={r.to} path={r.path} element={<r.Component/>} />
            ))}
            <Route path="/*" element={<Navigate to="lazy-1" replace />} />
        </Routes>
    </div>
    </BrowserRouter>
    </Suspense>
  )
}

export default Navigation