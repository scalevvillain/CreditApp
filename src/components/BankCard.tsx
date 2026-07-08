import React from 'react';
import styled, { keyframes } from 'styled-components';

const shimmer = keyframes`
  0% { background-position: -400px 0; }
  100% { background-position: 400px 0; }
`;

const CardWrapper = styled.div`
  width: 320px;
  height: 200px;
  border-radius: 20px;
  background: linear-gradient(135deg, #6c47d9 0%, #4f46e5 40%, #7c3aed 100%);
  padding: 24px 28px;
  color: #fff;
  position: relative;
  overflow: hidden;
  box-shadow: 0 20px 60px rgba(99, 70, 220, 0.35);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  flex-shrink: 0;

  &:hover {
    transform: translateY(-4px) rotateX(2deg);
    box-shadow: 0 28px 70px rgba(99, 70, 220, 0.45);
  }

  &::before {
    content: '';
    position: absolute;
    top: -60px;
    right: -60px;
    width: 200px;
    height: 200px;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.07);
  }

  &::after {
    content: '';
    position: absolute;
    bottom: -80px;
    left: -40px;
    width: 240px;
    height: 240px;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.05);
  }
`;

const CardTop = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 20px;
`;

const BalanceLabel = styled.div`
  font-size: 12px;
  opacity: 0.75;
  margin-bottom: 4px;
  letter-spacing: 0.5px;
`;

const BalanceAmount = styled.div`
  font-size: 26px;
  font-weight: 700;
  letter-spacing: 0.5px;
`;

const MastercardIcon = styled.div`
  display: flex;
  align-items: center;
  position: relative;
  z-index: 1;
`;

const CircleLeft = styled.div`
  width: 34px;
  height: 34px;
  border-radius: 50%;
  background: #eb001b;
  opacity: 0.95;
`;

const CircleRight = styled.div`
  width: 34px;
  height: 34px;
  border-radius: 50%;
  background: #f79e1b;
  opacity: 0.95;
  margin-left: -14px;
`;

const CardBottom = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  margin-top: auto;
  position: relative;
  z-index: 1;
`;

const CardNumber = styled.div`
  font-size: 14px;
  letter-spacing: 1.5px;
  opacity: 0.85;
  font-weight: 500;
`;

const CardExpiry = styled.div`
  font-size: 14px;
  opacity: 0.85;
  font-weight: 500;
`;

const ShimmerOverlay = styled.div`
  position: absolute;
  inset: 0;
  background: linear-gradient(
    90deg,
    transparent 0%,
    rgba(255, 255, 255, 0.06) 50%,
    transparent 100%
  );
  background-size: 400px 100%;
  animation: ${shimmer} 3s infinite linear;
  pointer-events: none;
`;

const BankCard: React.FC = () => {
  return (
    <CardWrapper>
      <ShimmerOverlay />
      <CardTop>
        <div>
          <BalanceLabel>Баланс</BalanceLabel>
          <BalanceAmount>₽115 750,20</BalanceAmount>
        </div>
        <MastercardIcon>
          <CircleLeft />
          <CircleRight />
        </MastercardIcon>
      </CardTop>
      <CardBottom>
        <CardNumber>5282 3456 7890 1289</CardNumber>
        <CardExpiry>09/25</CardExpiry>
      </CardBottom>
    </CardWrapper>
  );
};

export default BankCard;
