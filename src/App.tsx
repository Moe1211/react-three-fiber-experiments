import { Canvas } from '@react-three/fiber'
import Layout from './components/Layout'
import './App.css'

function App() {
  return (
    <div className="App">
      <Layout />
      <Canvas>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} />
      </Canvas>
    </div>
  )
}

export default App

