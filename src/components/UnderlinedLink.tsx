import { darken, Link, styled, type Theme } from '@mui/material';

// Light-mode secondary sits right at 4.5:1 on the page background, so the hover
// colour is nudged darker there to keep body-text contrast.
const getHoverColor = (theme: Theme) =>
  theme.palette.mode === 'light'
    ? darken(theme.palette.secondary.main, 0.12)
    : theme.palette.secondary.main;

const UnderlinedLink = styled(Link)(({ theme }) => ({
  '&:hover': {
    backgroundImage: `linear-gradient(90deg, ${getHoverColor(theme)}, ${getHoverColor(theme)})`,
    backgroundSize: '100% 2px',
    color: getHoverColor(theme),
  },
  '@media (prefers-reduced-motion: reduce)': {
    transition: 'none',
  },
  backgroundImage: `linear-gradient(90deg, ${theme.palette.primary.main}, ${theme.palette.primary.main})`,
  backgroundPosition: '0 100%',
  backgroundRepeat: 'no-repeat',
  backgroundSize: '0% 2px',
  color: theme.palette.primary.main,
  position: 'relative',
  textDecoration: 'none',
  textDecorationThickness: 2,
  textUnderlineOffset: 3,
  transition:
    'color 0.2s, background-size 0.3s cubic-bezier(.4, 1, .4, 1), background-image 0.2s',
}));

export default UnderlinedLink;
