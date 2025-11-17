import styled from 'styled-components'
import { Home, BarChart3, Users, Settings, TrendingUp } from 'lucide-react'

const SidebarContainer = styled.aside`
  position: fixed;
  left: 0;
  top: 0;
  height: 100vh;
  width: 250px;
  background: linear-gradient(180deg, #1e293b 0%, #0f172a 100%);
  color: white;
  padding: 2rem 0;
  transform: translateX(${props => props.isOpen ? '0' : '-100%'});
  transition: transform 0.3s ease;
  z-index: 1000;
  box-shadow: 2px 0 10px rgba(0, 0, 0, 0.1);

  @media (max-width: 768px) {
    transform: translateX(${props => props.isOpen ? '0' : '-100%'});
  }
`

const Logo = styled.div`
  padding: 0 2rem;
  margin-bottom: 2rem;
  font-size: 1.5rem;
  font-weight: bold;
  color: #0ea5e9;
`

const NavItem = styled.div`
  display: flex;
  align-items: center;
  padding: 1rem 2rem;
  cursor: pointer;
  transition: all 0.2s;
  color: #cbd5e1;
  
  &:hover {
    background-color: rgba(14, 165, 233, 0.1);
    color: #0ea5e9;
    border-left: 3px solid #0ea5e9;
  }
  
  svg {
    margin-right: 0.75rem;
    width: 20px;
    height: 20px;
  }
`

const Sidebar = ({ isOpen, onToggle }) => {
  const menuItems = [
    { icon: Home, label: 'Dashboard' },
    { icon: BarChart3, label: 'Analytics' },
    { icon: TrendingUp, label: 'Reports' },
    { icon: Users, label: 'Users' },
    { icon: Settings, label: 'Settings' },
  ]

  return (
    <SidebarContainer isOpen={isOpen}>
      <Logo>Dashboard</Logo>
      {menuItems.map((item, index) => {
        const Icon = item.icon
        return (
          <NavItem key={index}>
            <Icon />
            <span>{item.label}</span>
          </NavItem>
        )
      })}
    </SidebarContainer>
  )
}

export default Sidebar

