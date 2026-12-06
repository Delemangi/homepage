import { Box, Typography } from '@mui/material';

import Column from '../components/Column';
import Name from './Name';
import SocialMedia from './SocialMedia';

const HeroCopy = () => (
  <Box>
    <Name />
    <Typography
      component="p"
      sx={{
        fontSize: 'clamp(28px, 4vw, 52px)',
        fontWeight: 600,
        letterSpacing: '-0.045em',
        lineHeight: 1.08,
        marginBottom: 0,
        marginTop: 3,
        maxWidth: '18ch',
        textWrap: 'balance',
      }}
    >
      I build enterprise software and AI-powered products.
    </Typography>
  </Box>
);

export default function Introduction() {
  return (
    <Column
      sx={(t) => ({
        '&::before': {
          background:
            t.palette.mode === 'dark'
              ? 'radial-gradient(closest-side at 30% 45%, rgba(139, 157, 255, 0.22), transparent), radial-gradient(closest-side at 68% 38%, rgba(255, 113, 216, 0.15), transparent)'
              : 'radial-gradient(closest-side at 30% 45%, rgba(181, 25, 77, 0.09), transparent), radial-gradient(closest-side at 68% 38%, rgba(192, 68, 114, 0.08), transparent)',
          content: "''",
          filter: 'blur(40px)',
          height: '160%',
          left: '-12%',
          pointerEvents: 'none',
          position: 'absolute',
          top: '-35%',
          width: 'min(1100px, 125%)',
          zIndex: -1,
        },
        isolation: 'isolate',
        position: 'relative',
      })}
    >
      <HeroCopy />
      <Box
        sx={{
          marginTop: { md: 5, xs: 4 },
          width: 'fit-content',
        }}
      >
        <SocialMedia />
      </Box>
    </Column>
  );
}
