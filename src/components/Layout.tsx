import React from 'react'

const Layout: React.FC = () => {
  return (
    <div style={{ 
      position: 'absolute', 
      top: 0, 
      left: 0, 
      width: '100%', 
      padding: '20px',
      zIndex: 10,
      color: 'white'
    }}>
      <header>
        <h1>React Three Fiber Experiments</h1>
        <p>3D playground and component experiments</p>
      </header>
    </div>
  )
}

export default Layout

