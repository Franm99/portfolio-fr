// Datos fijos del sitio.
import GithubIcon from '@/assets/icons/github_fill.svg';
import LinkedinIcon from '@/assets/icons/linkedin_fill.svg';
import MailIcon from '@/assets/icons/mail_fill.svg';
import TelegramIcon from '@/assets/icons/telegram_fill.svg';

export const SOCIAL = [
  { label: 'Telegram', href: 'https://t.me/franmoreno99', icon: TelegramIcon },
  { label: 'Email', href: 'mailto:fran.moreno.se@gmail.com', icon: MailIcon },
  { label: 'GitHub', href: 'https://github.com/Franm99', icon: GithubIcon },
  // URL intencionada: la correcta estaba cogida.
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/franciscomorenorodgiruez/', icon: LinkedinIcon },
] as const;

export const REPO_URL = 'https://github.com/Franm99/portfolio-fr';
