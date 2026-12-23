import styled from 'styled-components';
import { useTranslation } from 'react-i18next';
import logoGitHub from '../assets/logos/github.png';
import logoLinkedIn from '../assets/logos/linkedin.png';
import logoEmail from '../assets/logos/email.png';
import logoWhatsApp from '../assets/logos/whatsapp.png';

const ContactContainer = styled.section`
  min-height: 100vh;
  padding: 8rem 2rem 4rem;
  background: color-mix(in srgb, ${({ theme }) => theme.colors.surface} 82%, transparent);
  color: ${({ theme }) => theme.colors.text};
  position: relative;
  transition: all 0.3s ease;
`;

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
`;

const Title = styled.h2`
  font-size: clamp(2.5rem, 5vw, 4rem);
  font-weight: 800;
  font-family: 'Inter', sans-serif;
  text-align: center;
  margin-bottom: 2rem;
  letter-spacing: -0.02em;
  background: linear-gradient(135deg, #8b7cf8, #1dd1a1);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
`;

const Subtitle = styled.p`
  text-align: center;
  font-size: 1.2rem;
  color: ${({ theme }) => theme.colors.textSecondary};
  margin-bottom: 4rem;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
`;

const ContentGrid = styled.div`
  display: flex;
  width: 100%;
  flex-direction: column;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: center;

  @media (max-width: 968px) {
    grid-template-columns: 1fr;
    gap: 3rem;
  }
`;

const ContactInfo = styled.div`
  display: flex;
  justify-content: space-around;
  flex-wrap: wrap;
  width: 100%;
`;

const InfoCard = styled.div<{ $clickable: boolean }>`
  width: 350px;
  display: flex;
  flex-direction: column;
  align-items: center;
  background: ${({ theme }) => theme.colors.card};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 20px;
  padding: 2rem;
  margin: 10px;
  transition: all 0.3s ease;
  backdrop-filter: blur(10px);


  cursor: ${({ $clickable }) => $clickable ? 'pointer' : 'default'};

  &:hover {
    transform: translateY(-5px);
    background: ${({ theme }) => theme.colors.surface};
    box-shadow: 0 20px 40px ${({ theme }) => theme.colors.primary}15;
    border-color: ${({ theme }) => theme.colors.primary}30;
  }
`;

const InfoIcon = styled.div<{ $iconSrc?: string }>`
  width: 60px;
  height: 60px;
  background: ${({ $iconSrc }) =>
    $iconSrc
      ? `url(${$iconSrc}) center/contain no-repeat`
      : 'linear-gradient(135deg, #8b7cf8, #1dd1a1)'
  };
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  margin-bottom: 1rem;
  filter: ${({ $iconSrc }) => $iconSrc ? 'brightness(1.1)' : 'none'};
  transition: all 0.3s ease;

  /* Se for uma imagem, adiciona um fundo sutil */
  ${({ $iconSrc }) => $iconSrc && `
    background-color: rgba(255, 255, 255, 0.1);
    background-size: 35px 35px;
  `}
`;

const InfoTitle = styled.h3`
  font-size: 1.3rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: 0.5rem;
`;

const InfoText = styled.p`
  color: ${({ theme }) => theme.colors.textSecondary};
  line-height: 1.6;
`;

export const ContactSimple = () => {
  const { t } = useTranslation();

  const contactInfo = [
    {
      icon: logoEmail,
      title: t('contact.info.email'),
      text: 'denyoliver777@gmail.com',
      action: () => window.location.assign('mailto:denyoliver777@gmail.com')
    },
    {
      icon: logoGitHub,
      title: t('contact.social.github'),
      text: 'github.com/denioliver',
      action: () => window.open('https://github.com/denioliver', '_blank')
    },
    {
      icon: logoLinkedIn,
      title: t('contact.social.linkedin'),
      text: 'linkedin.com/in/denivan-oliveira',
      action: () => window.open('https://www.linkedin.com/in/denivan-oliveira', '_blank')
    },
    {
      icon: undefined,
      title: t('contact.info.location'),
      text: t('contact.info.locationValue'),
      action: undefined
    },
    {
      icon: logoWhatsApp,
      title: t('contact.info.whatsapp'),
      text: '(75) 99148-9231',
      action: () => window.open('https://wa.me/5575991489231', '_blank')
    }
  ];

  return (
    <ContactContainer id="contact">
      <Container>
        <Title>{t('contact.title')}</Title>

        <Subtitle>
          {t('contact.subtitle')}
        </Subtitle>

        <ContentGrid>
          <ContactInfo>
            {contactInfo.map((info, index) => (
              <InfoCard
                key={index}
                onClick={info.action}
                $clickable={Boolean(info.action)}
                role={info.action ? 'link' : 'group'}
                tabIndex={info.action ? 0 : undefined}
                onKeyDown={(event) => {
                  if (info.action && (event.key === 'Enter' || event.key === ' ')) {
                    event.preventDefault();
                    info.action();
                  }
                }}
              >
                <InfoIcon $iconSrc={info.icon} />
                <InfoTitle>{info.title}</InfoTitle>
                <InfoText>{info.text}</InfoText>
              </InfoCard>
            ))}
          </ContactInfo>

        </ContentGrid>
      </Container>
    </ContactContainer>
  );
};
