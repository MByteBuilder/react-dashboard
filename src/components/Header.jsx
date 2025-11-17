import styled from 'styled-components'
import { Menu, Bell, Search, User } from 'lucide-react'

const HeaderContainer = styled.header`
  background: white;
  padding: 1rem 2rem;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
  display: flex;
  align-items: center;
  justify-content: space-between;
  z-index: 100;
`

const LeftSection = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`

const MenuButton = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  padding: 0.5rem;
  display: flex;
  align-items: center;
  color: #64748b;
  
  &:hover {
    color: #0ea5e9;
  }
`

const SearchBar = styled.div`
  display: flex;
  align-items: center;
  background: #f1f5f9;
  padding: 0.5rem 1rem;
  border-radius: 8px;
  gap: 0.5rem;
  color: #64748b;
  
  input {
    border: none;
    background: transparent;
    outline: none;
    width: 300px;
    
    &::placeholder {
      color: #94a3b8;
    }
  }
`

const RightSection = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`

const IconButton = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  padding: 0.5rem;
  color: #64748b;
  position: relative;
  
  &:hover {
    color: #0ea5e9;
  }
`

const Badge = styled.span`
  position: absolute;
  top: 0;
  right: 0;
  background: #ef4444;
  color: white;
  border-radius: 50%;
  width: 18px;
  height: 18px;
  font-size: 0.75rem;
  display: flex;
  align-items: center;
  justify-content: center;
`

const UserAvatar = styled.div`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: linear-gradient(135deg, #0ea5e9 0%, #0284c7 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  cursor: pointer;
`

const Header = ({ onMenuClick }) => {
  return (
    <HeaderContainer>
      <LeftSection>
        <MenuButton onClick={onMenuClick}>
          <Menu size={24} />
        </MenuButton>
        <SearchBar>
          <Search size={20} />
          <input type="text" placeholder="Search..." />
        </SearchBar>
      </LeftSection>
      <RightSection>
        <IconButton>
          <Bell size={20} />
          <Badge>3</Badge>
        </IconButton>
        <UserAvatar>
          <User size={20} />
        </UserAvatar>
      </RightSection>
    </HeaderContainer>
  )
}

export default Header

