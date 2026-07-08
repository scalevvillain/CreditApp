import React, { useState, useCallback } from 'react';
import styled from 'styled-components';
import { useForm, SubmitHandler } from 'react-hook-form';
import Header from '../components/Header';
import Modal from '../components/Modal';

type Page = 'home' | 'credits';

interface CreditFormPageProps {
  onNavigate: (page: Page) => void;
}

interface CreditFormData {
  lastName: string;
  firstName: string;
  middleName: string;
  phone: string;
  email: string;
  amount: number;
  term: string;
  purpose: string;
  income: number;
  passport: string;
  birthDate: string;
  agreement: boolean;
}

const PageWrapper = styled.div`
  min-height: 100vh;
  background: #f5f6fa;
`;

const Main = styled.main`
  max-width: 760px;
  margin: 0 auto;
  padding: 48px 24px 80px;
`;

const PageTitle = styled.h1`
  font-size: 26px;
  font-weight: 700;
  color: #1a1a2e;
  margin-bottom: 8px;
`;

const PageSubtitle = styled.p`
  font-size: 15px;
  color: #6b7280;
  margin-bottom: 36px;
`;

const FormCard = styled.div`
  background: #fff;
  border-radius: 20px;
  padding: 40px;
  box-shadow: 0 2px 16px rgba(0, 0, 0, 0.07);
`;

const SectionTitle = styled.h3`
  font-size: 16px;
  font-weight: 600;
  color: #1a1a2e;
  margin-bottom: 20px;
  margin-top: 32px;
  padding-bottom: 10px;
  border-bottom: 1px solid #f0f0f5;

  &:first-of-type {
    margin-top: 0;
  }
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`;

const FieldWrapper = styled.div<{ $fullWidth?: boolean }>`
  display: flex;
  flex-direction: column;
  gap: 6px;
  grid-column: ${({ $fullWidth }) => ($fullWidth ? '1 / -1' : 'auto')};
`;

const Label = styled.label`
  font-size: 13px;
  font-weight: 500;
  color: #374151;
`;

const Input = styled.input<{ $error?: boolean }>`
  padding: 12px 14px;
  border: 1.5px solid ${({ $error }) => ($error ? '#ef4444' : '#e5e7eb')};
  border-radius: 10px;
  font-size: 15px;
  color: #1a1a2e;
  background: ${({ $error }) => ($error ? '#fff5f5' : '#fff')};
  outline: none;
  transition: border-color 0.15s, box-shadow 0.15s;
  font-family: inherit;

  &:focus {
    border-color: ${({ $error }) => ($error ? '#ef4444' : '#2563eb')};
    box-shadow: 0 0 0 3px ${({ $error }) => ($error ? 'rgba(239,68,68,0.12)' : 'rgba(37,99,235,0.12)')};
  }

  &::placeholder {
    color: #c4c8d4;
  }
`;

const Select = styled.select<{ $error?: boolean }>`
  padding: 12px 14px;
  border: 1.5px solid ${({ $error }) => ($error ? '#ef4444' : '#e5e7eb')};
  border-radius: 10px;
  font-size: 15px;
  color: #1a1a2e;
  background: #fff;
  outline: none;
  transition: border-color 0.15s;
  font-family: inherit;
  cursor: pointer;

  &:focus {
    border-color: #2563eb;
    box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.12);
  }
`;

const ErrorMsg = styled.span`
  font-size: 12px;
  color: #ef4444;
`;

const CheckboxWrapper = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 12px;
  margin-top: 24px;
  padding: 16px;
  background: #f8faff;
  border-radius: 10px;
  grid-column: 1 / -1;
`;

const Checkbox = styled.input`
  width: 18px;
  height: 18px;
  border-radius: 4px;
  accent-color: #2563eb;
  flex-shrink: 0;
  margin-top: 2px;
  cursor: pointer;
`;

const CheckboxLabel = styled.label`
  font-size: 13px;
  color: #6b7280;
  line-height: 1.5;
  cursor: pointer;
`;

const SubmitBtn = styled.button`
  width: 100%;
  margin-top: 32px;
  padding: 16px;
  border: none;
  border-radius: 12px;
  background: linear-gradient(135deg, #2563eb, #4f46e5);
  color: #fff;
  font-size: 16px;
  font-weight: 600;
  letter-spacing: 0.3px;
  transition: opacity 0.2s, transform 0.15s;

  &:hover {
    opacity: 0.92;
    transform: translateY(-1px);
    box-shadow: 0 8px 24px rgba(37, 99, 235, 0.35);
  }

  &:active {
    transform: translateY(0);
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    transform: none;
  }
`;

const CreditFormPage: React.FC<CreditFormPageProps> = ({ onNavigate }) => {
  const [modalOpen, setModalOpen] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<CreditFormData>();

  const onSubmit: SubmitHandler<CreditFormData> = async () => {
    await new Promise((res) => setTimeout(res, 600));
    setModalOpen(true);
  };

  const handleModalClose = useCallback(() => {
    setModalOpen(false);
  }, []);

  return (
    <PageWrapper>
      <Header activePage="credits" onNavigate={onNavigate} />
      <Main>
        <PageTitle>Оформление кредита</PageTitle>
        <PageSubtitle>Заполните все поля — мы рассмотрим заявку в течение 15 минут</PageSubtitle>

        <FormCard>
          <form onSubmit={handleSubmit(onSubmit)} noValidate>
            <SectionTitle>Личные данные</SectionTitle>
            <Grid>
              <FieldWrapper>
                <Label htmlFor="lastName">Фамилия *</Label>
                <Input
                  id="lastName"
                  placeholder="Иванов"
                  $error={!!errors.lastName}
                  {...register('lastName', { required: 'Обязательное поле' })}
                />
                {errors.lastName && <ErrorMsg>{errors.lastName.message}</ErrorMsg>}
              </FieldWrapper>

              <FieldWrapper>
                <Label htmlFor="firstName">Имя *</Label>
                <Input
                  id="firstName"
                  placeholder="Иван"
                  $error={!!errors.firstName}
                  {...register('firstName', { required: 'Обязательное поле' })}
                />
                {errors.firstName && <ErrorMsg>{errors.firstName.message}</ErrorMsg>}
              </FieldWrapper>

              <FieldWrapper>
                <Label htmlFor="middleName">Отчество</Label>
                <Input
                  id="middleName"
                  placeholder="Иванович"
                  {...register('middleName')}
                />
              </FieldWrapper>

              <FieldWrapper>
                <Label htmlFor="birthDate">Дата рождения *</Label>
                <Input
                  id="birthDate"
                  type="date"
                  $error={!!errors.birthDate}
                  {...register('birthDate', { required: 'Обязательное поле' })}
                />
                {errors.birthDate && <ErrorMsg>{errors.birthDate.message}</ErrorMsg>}
              </FieldWrapper>

              <FieldWrapper>
                <Label htmlFor="passport">Серия и номер паспорта *</Label>
                <Input
                  id="passport"
                  placeholder="4500 123456"
                  $error={!!errors.passport}
                  {...register('passport', {
                    required: 'Обязательное поле',
                    pattern: { value: /^\d{4}\s?\d{6}$/, message: 'Формат: 4500 123456' },
                  })}
                />
                {errors.passport && <ErrorMsg>{errors.passport.message}</ErrorMsg>}
              </FieldWrapper>

              <FieldWrapper>
                <Label htmlFor="phone">Номер телефона *</Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="+7 (999) 000-00-00"
                  $error={!!errors.phone}
                  {...register('phone', { required: 'Обязательное поле' })}
                />
                {errors.phone && <ErrorMsg>{errors.phone.message}</ErrorMsg>}
              </FieldWrapper>

              <FieldWrapper $fullWidth>
                <Label htmlFor="email">Email *</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="ivan@example.com"
                  $error={!!errors.email}
                  {...register('email', {
                    required: 'Обязательное поле',
                    pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Неверный формат email' },
                  })}
                />
                {errors.email && <ErrorMsg>{errors.email.message}</ErrorMsg>}
              </FieldWrapper>
            </Grid>

            <SectionTitle>Параметры кредита</SectionTitle>
            <Grid>
              <FieldWrapper>
                <Label htmlFor="amount">Сумма кредита (₽) *</Label>
                <Input
                  id="amount"
                  type="number"
                  placeholder="100000"
                  $error={!!errors.amount}
                  {...register('amount', {
                    required: 'Обязательное поле',
                    min: { value: 10000, message: 'Минимум 10 000 ₽' },
                    max: { value: 5000000, message: 'Максимум 5 000 000 ₽' },
                  })}
                />
                {errors.amount && <ErrorMsg>{errors.amount.message}</ErrorMsg>}
              </FieldWrapper>

              <FieldWrapper>
                <Label htmlFor="term">Срок кредита *</Label>
                <Select
                  id="term"
                  $error={!!errors.term}
                  {...register('term', { required: 'Выберите срок' })}
                >
                  <option value="">Выберите срок</option>
                  <option value="6">6 месяцев</option>
                  <option value="12">12 месяцев</option>
                  <option value="24">24 месяца</option>
                  <option value="36">36 месяцев</option>
                  <option value="48">48 месяцев</option>
                  <option value="60">60 месяцев</option>
                </Select>
                {errors.term && <ErrorMsg>{errors.term.message}</ErrorMsg>}
              </FieldWrapper>

              <FieldWrapper $fullWidth>
                <Label htmlFor="purpose">Цель кредита *</Label>
                <Select
                  id="purpose"
                  $error={!!errors.purpose}
                  {...register('purpose', { required: 'Выберите цель' })}
                >
                  <option value="">Выберите цель</option>
                  <option value="consumer">Потребительский</option>
                  <option value="auto">Автокредит</option>
                  <option value="mortgage">Ипотека</option>
                  <option value="business">Бизнес</option>
                  <option value="education">Образование</option>
                  <option value="refinancing">Рефинансирование</option>
                </Select>
                {errors.purpose && <ErrorMsg>{errors.purpose.message}</ErrorMsg>}
              </FieldWrapper>

              <FieldWrapper $fullWidth>
                <Label htmlFor="income">Ежемесячный доход (₽) *</Label>
                <Input
                  id="income"
                  type="number"
                  placeholder="50000"
                  $error={!!errors.income}
                  {...register('income', {
                    required: 'Обязательное поле',
                    min: { value: 1, message: 'Укажите доход' },
                  })}
                />
                {errors.income && <ErrorMsg>{errors.income.message}</ErrorMsg>}
              </FieldWrapper>
            </Grid>

            <Grid>
              <CheckboxWrapper>
                <Checkbox
                  id="agreement"
                  type="checkbox"
                  {...register('agreement', { required: 'Необходимо согласие' })}
                />
                <CheckboxLabel htmlFor="agreement">
                  Я согласен с <strong>условиями кредитования</strong> и даю согласие на обработку
                  персональных данных в соответствии с Федеральным законом № 152-ФЗ
                  {errors.agreement && (
                    <ErrorMsg style={{ display: 'block', marginTop: 4 }}>
                      {errors.agreement.message}
                    </ErrorMsg>
                  )}
                </CheckboxLabel>
              </CheckboxWrapper>
            </Grid>

            <SubmitBtn type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Отправляем заявку...' : 'Отправить заявку'}
            </SubmitBtn>
          </form>
        </FormCard>
      </Main>

      <Modal
        isOpen={modalOpen}
        onClose={handleModalClose}
        title="Заявка отправлена!"
        message="Ваша заявка на кредит успешно оформлена. Наш специалист свяжется с вами в течение 15 минут по указанному номеру телефона."
        autoCloseMs={10000}
      />
    </PageWrapper>
  );
};

export default CreditFormPage;
