import React from 'react';
import styled from 'styled-components';
import Header from '../components/Header';
import BankCard from '../components/BankCard';
import HeroIllustration from '../components/HeroIllustration';

type Page = 'home' | 'credits' | 'services';

interface HomePageProps {
  onNavigate: (page: Page) => void;
}

const PageWrapper = styled.div`
  min-height: 100vh;
  background: #f5f6fa;
`;

const Main = styled.main`
  max-width: 1200px;
  margin: 0 auto;
  padding: 60px 48px 80px;
`;

const HeroSection = styled.section`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 48px;
  margin-bottom: 72px;

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: flex-start;
  }
`;

const CardColumn = styled.div`
  display: flex;
  flex-direction: column;
  gap: 32px;
`;

const WelcomeText = styled.div`
  margin-bottom: 8px;
`;

const Greeting = styled.h1`
  font-size: 28px;
  font-weight: 700;
  color: #1a1a2e;
  margin-bottom: 6px;
`;

const Subtitle = styled.p`
  font-size: 15px;
  color: #6b7280;
`;

const ActionButtons = styled.div`
  display: flex;
  gap: 14px;
  flex-wrap: wrap;
`;

const ActionBtn = styled.button<{ $variant?: 'outline' }>`
  padding: 14px 36px;
  border-radius: 50px;
  font-size: 15px;
  font-weight: 600;
  border: 2px solid #2563eb;
  color: ${({ $variant }) => ($variant === 'outline' ? '#2563eb' : '#fff')};
  background: ${({ $variant }) => ($variant === 'outline' ? 'transparent' : '#2563eb')};
  transition: all 0.2s;
  letter-spacing: 0.2px;

  &:hover {
    background: ${({ $variant }) => ($variant === 'outline' ? '#eff6ff' : '#1d4ed8')};
    border-color: ${({ $variant }) => ($variant === 'outline' ? '#2563eb' : '#1d4ed8')};
    transform: translateY(-1px);
    box-shadow: 0 6px 20px rgba(37, 99, 235, 0.25);
  }

  &:active {
    transform: translateY(0);
  }
`;

const QuickStats = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  margin-top: 8px;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`;

const StatCard = styled.div`
  background: #fff;
  border-radius: 16px;
  padding: 24px 28px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06);
  transition: transform 0.2s, box-shadow 0.2s;

  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
  }
`;

const StatLabel = styled.div`
  font-size: 13px;
  color: #9ca3af;
  margin-bottom: 8px;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.5px;
`;

const StatValue = styled.div<{ $color?: string }>`
  font-size: 22px;
  font-weight: 700;
  color: ${({ $color }) => $color || '#1a1a2e'};
`;

const StatMeta = styled.div`
  font-size: 12px;
  color: #9ca3af;
  margin-top: 4px;
`;

const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  return (
    <PageWrapper>
      <Header activePage="home" onNavigate={onNavigate} />
      <Main>
        <HeroSection>
          <CardColumn>
            <WelcomeText>
              <Greeting>Добро пожаловать, Андрей!</Greeting>
              <Subtitle>Ваш финансовый обзор на сегодня</Subtitle>
            </WelcomeText>
            <BankCard />
            <ActionButtons>
              <ActionBtn onClick={() => onNavigate('credits')}>
                История
              </ActionBtn>
              <ActionBtn $variant="outline" onClick={() => onNavigate('services')}>
                Поддержка
              </ActionBtn>
            </ActionButtons>
          </CardColumn>
          <HeroIllustration />
        </HeroSection>

        <QuickStats>
          <StatCard>
            <StatLabel>Кредитный лимит</StatLabel>
            <StatValue $color="#2563eb">₽500 000</StatValue>
            <StatMeta>Доступно для оформления</StatMeta>
          </StatCard>
          <StatCard>
            <StatLabel>Активных кредитов</StatLabel>
            <StatValue>0</StatValue>
            <StatMeta>Нет активных займов</StatMeta>
          </StatCard>
          <StatCard>
            <StatLabel>Кредитный рейтинг</StatLabel>
            <StatValue $color="#22c55e">Отличный</StatValue>
            <StatMeta>740 из 850 баллов</StatMeta>
          </StatCard>
        </QuickStats>
      </Main>
    </PageWrapper>
  );
};

export default HomePage;
