import React from 'react'
import { NavLink, Outlet } from 'react-router-dom'

export default function Layout(){
  return (
    <div className="app">
      <aside className="sidebar">
        <div className="logo">My Dashboard</div>
        <nav className="menu">
          <NavLink to="/accounts" className={({isActive})=> isActive? 'active':''}>Accounts</NavLink>
          <NavLink to="/profile" className={({isActive})=> isActive? 'active':''}>Profile</NavLink>
        </nav>
      </aside>

      <div className="container">
        <header className="header">
          <div style={{display:'flex', alignItems:'center', gap:12}}>
            <strong>Dashboard</strong>
            <input className="search" placeholder="Search..." />
          </div>
          <div>
            <button className="btn">User</button>
          </div>
        </header>

        <main className="content">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
