import React from 'react';
import styled from 'styled-components';

type Page = 'home' | 'credits' | 'services';

interface HeaderProps {
  activePage: Page;
  onNavigate: (page: Page) => void;
}

const HeaderWrapper = styled.header`
  background: #fff;
  border-bottom: 1px solid #e8eaf0;
  position: sticky;
  top: 0;
  z-index: 100;
`;

const TopBar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 48px;
  border-bottom: 1px solid #f0f0f5;
`;

const UserInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 14px;
  color: #555;
`;

const Avatar = styled.div`
  width: 34px;
  height: 34px;
  border-radius: 50%;
  background: #e0e3ef;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #6b7280;
`;

const RightInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 24px;
`;

const PhoneBlock = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 15px;
  font-weight: 600;
  color: #1a1a2e;
`;

const LogoutBtn = styled.button`
  background: none;
  border: none;
  font-size: 14px;
  color: #6b7280;
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 4px 8px;
  border-radius: 6px;
  transition: background 0.15s;

  &:hover {
    background: #f5f6fa;
    color: #1a1a2e;
  }
`;

const NavBar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 48px;
`;

const NavLinks = styled.nav`
  display: flex;
  align-items: center;
  gap: 8px;
`;

const NavLink = styled.button<{ $active?: boolean }>`
  background: none;
  border: none;
  padding: 18px 16px;
  font-size: 15px;
  font-weight: ${({ $active }) => ($active ? '600' : '400')};
  color: ${({ $active }) => ($active ? '#2563eb' : '#6b7280')};
  border-bottom: 2px solid ${({ $active }) => ($active ? '#2563eb' : 'transparent')};
  transition: all 0.15s;
  cursor: pointer;

  &:hover {
    color: #2563eb;
  }
`;

const CreditBtn = styled.button`
  background: #2563eb;
  color: #fff;
  border: none;
  border-radius: 10px;
  padding: 12px 32px;
  font-size: 15px;
  font-weight: 600;
  letter-spacing: 0.2px;
  transition: background 0.15s, transform 0.1s;
  margin: 10px 0;

  &:hover {
    background: #1d4ed8;
    transform: translateY(-1px);
  }

  &:active {
    transform: translateY(0);
  }
`;

const Header: React.FC<HeaderProps> = ({ activePage, onNavigate }) => {
  return (
    <HeaderWrapper>
      <TopBar>
        <UserInfo>
          <Avatar>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
              <circle cx="12" cy="7" r="4"/>
            </svg>
          </Avatar>
          Имя Фамилия
        </UserInfo>
        <RightInfo>
          <PhoneBlock>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.43 2 2 0 0 1 3.58 1h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 8.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
            </svg>
            8 800 800-08-08
          </PhoneBlock>
          <LogoutBtn>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
              <polyline points="16 17 21 12 16 7"/>
              <line x1="21" y1="12" x2="9" y2="12"/>
            </svg>
            Выход
          </LogoutBtn>
        </RightInfo>
      </TopBar>
      <NavBar>
        <NavLinks>
          <NavLink $active={activePage === 'home'} onClick={() => onNavigate('home')}>
            Домой
          </NavLink>
          <NavLink $active={activePage === 'credits'} onClick={() => onNavigate('credits')}>
            Кредиты
          </NavLink>
          <NavLink $active={activePage === 'services'} onClick={() => onNavigate('services')}>
            Сервисы
          </NavLink>
        </NavLinks>
        <CreditBtn onClick={() => onNavigate('credits')}>
          Оформить кредит
        </CreditBtn>
      </NavBar>
    </HeaderWrapper>
  );
};

export default Header;
