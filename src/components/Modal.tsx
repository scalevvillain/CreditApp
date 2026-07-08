import React, { useEffect, useState, useCallback } from 'react';
import styled, { keyframes } from 'styled-components';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  message?: string;
  autoCloseMs?: number;
}

const fadeIn = keyframes`
  from { opacity: 0; }
  to { opacity: 1; }
`;

const slideUp = keyframes`
  from { transform: translateY(30px) scale(0.96); opacity: 0; }
  to { transform: translateY(0) scale(1); opacity: 1; }
`;

const Overlay = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(15, 23, 42, 0.5);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  animation: ${fadeIn} 0.2s ease;
`;

const ModalBox = styled.div`
  background: #fff;
  border-radius: 20px;
  padding: 40px 48px;
  max-width: 440px;
  width: 90%;
  text-align: center;
  box-shadow: 0 25px 80px rgba(0, 0, 0, 0.18);
  animation: ${slideUp} 0.3s ease;
  position: relative;
`;

const SuccessIcon = styled.div`
  width: 72px;
  height: 72px;
  border-radius: 50%;
  background: linear-gradient(135deg, #22c55e, #16a34a);
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 24px;
  box-shadow: 0 8px 24px rgba(34, 197, 94, 0.35);
`;

const ModalTitle = styled.h2`
  font-size: 22px;
  font-weight: 700;
  color: #1a1a2e;
  margin-bottom: 12px;
`;

const ModalMessage = styled.p`
  font-size: 15px;
  color: #6b7280;
  line-height: 1.6;
  margin-bottom: 28px;
`;

const ProgressBar = styled.div<{ $progress: number }>`
  height: 4px;
  background: #e5e7eb;
  border-radius: 2px;
  margin-bottom: 20px;
  overflow: hidden;

  &::after {
    content: '';
    display: block;
    height: 100%;
    width: ${({ $progress }) => $progress}%;
    background: linear-gradient(90deg, #2563eb, #7c3aed);
    border-radius: 2px;
    transition: width 1s linear;
  }
`;

const CloseBtn = styled.button`
  background: none;
  border: none;
  position: absolute;
  top: 16px;
  right: 20px;
  font-size: 22px;
  color: #9ca3af;
  padding: 4px 8px;
  border-radius: 6px;
  transition: color 0.15s, background 0.15s;

  &:hover {
    color: #374151;
    background: #f5f6fa;
  }
`;

const Timer = styled.div`
  font-size: 13px;
  color: #9ca3af;
`;

const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title = 'Заявка отправлена!',
  message = 'Ваша заявка на кредит успешно оформлена. Наш специалист свяжется с вами в ближайшее время.',
  autoCloseMs = 10000,
}) => {
  const [progress, setProgress] = useState(100);
  const [secondsLeft, setSecondsLeft] = useState(Math.ceil(autoCloseMs / 1000));

  useEffect(() => {
    if (!isOpen) return;
    setProgress(100);
    setSecondsLeft(Math.ceil(autoCloseMs / 1000));
    const startTime = Date.now();
    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const remaining = Math.max(0, autoCloseMs - elapsed);
      setProgress((remaining / autoCloseMs) * 100);
      setSecondsLeft(Math.ceil(remaining / 1000));
      if (remaining === 0) {
        clearInterval(interval);
        onClose();
      }
    }, 100);
    return () => clearInterval(interval);
  }, [isOpen, autoCloseMs, onClose]);

  if (!isOpen) return null;

  return (
    <Overlay onClick={onClose}>
      <ModalBox onClick={(e) => e.stopPropagation()}>
        <CloseBtn onClick={onClose}>×</CloseBtn>
        <SuccessIcon>
          <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </SuccessIcon>
        <ModalTitle>{title}</ModalTitle>
        <ModalMessage>{message}</ModalMessage>
        <ProgressBar $progress={progress} />
        <Timer>Закроется через {secondsLeft} сек.</Timer>
      </ModalBox>
    </Overlay>
  );
};

export default Modal;
