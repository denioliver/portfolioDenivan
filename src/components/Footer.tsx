import styled from 'styled-components';

const FooterContainer = styled.footer`
  padding: 2rem;
  background: color-mix(in srgb, ${({ theme }) => theme.colors.background} 82%, transparent);
  position: relative;
  border-top: 1px solid ${({ theme }) => theme.colors.border};
  color: ${({ theme }) => theme.colors.textSecondary};
`;

const FooterContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.5rem;

  @media (max-width: 768px) {
    flex-direction: column;
    text-align: center;
  }
`;

const FooterLinks = styled.div`
  display: flex;
  gap: 1.25rem;
`;

const FooterLink = styled.a`
  color: ${({ theme }) => theme.colors.text};
  font-weight: 600;

  &:hover {
    color: ${({ theme }) => theme.colors.primary};
  }
`;

export const Footer = () => (
  <FooterContainer>
    <FooterContent>
      <p>© 2026 Denivan Oliveira — Recife, PE</p>
      <FooterLinks>
        <FooterLink
          href="https://www.linkedin.com/in/denivan-oliveira"
          target="_blank"
          rel="noopener noreferrer"
        >
          LinkedIn
        </FooterLink>
        <FooterLink
          href="https://github.com/denioliver"
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub
        </FooterLink>
        <FooterLink
          href="https://wa.me/5575991489231"
          target="_blank"
          rel="noopener noreferrer"
        >
          WhatsApp
        </FooterLink>
      </FooterLinks>
    </FooterContent>
  </FooterContainer>
);
