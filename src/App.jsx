import { useState } from 'react'
import styled from 'styled-components'
import Dashboard from './components/Dashboard'
import Sidebar from './components/Sidebar'
import Header from './components/Header'

const AppContainer = styled.div`
  display: flex;
  min-height: 100vh;
  background-color: #f5f7fa;
`

const MainContent = styled.main`
  flex: 1;
  display: flex;
  flex-direction: column;
  margin-left: ${props => props.sidebarOpen ? '250px' : '0'};
  transition: margin-left 0.3s ease;
  
  @media (max-width: 768px) {
    margin-left: 0;
  }
`

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(true)

  return (
    <AppContainer>
      <Sidebar isOpen={sidebarOpen} onToggle={() => setSidebarOpen(!sidebarOpen)} />
      <MainContent sidebarOpen={sidebarOpen}>
        <Header onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
        <Dashboard />
      </MainContent>
    </AppContainer>
  )
}

export default App

