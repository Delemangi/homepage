import { Box, Button, Stack, Typography } from '@mui/material';
import { useEffect } from 'react';

import { useTextScramble } from '../hooks/useScramble';
import Background from './Background';
import ColumnContainer from './ColumnContainer';
import GlobalStyle from './GlobalStyle';
import UnderlinedLink from './UnderlinedLink';

type FallbackPageProps = Readonly<{
  actionLabel: string;
  body: string;
  onAction?: () => void;
  title: string;
}>;

const FallbackPage = ({
  actionLabel,
  body,
  onAction,
  title,
}: FallbackPageProps) => (
  <Background>
    <GlobalStyle />
    <Stack
      spacing={2}
      sx={{
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100svh',
        padding: 3,
        position: 'relative',
        textAlign: 'center',
        zIndex: 1,
      }}
    >
      <Typography
        component="h1"
        variant="h4"
      >
        {title}
      </Typography>
      <Typography color="text.secondary">{body}</Typography>
      {onAction ? (
        <Button onClick={onAction}>{actionLabel}</Button>
      ) : (
        <Button
          component="a"
          href="/"
        >
          {actionLabel}
        </Button>
      )}
    </Stack>
  </Background>
);

// A 404 in the same voice as the homepage: the number is set like the
// wordmark and scrambles into place, and clicking it scrambles it again.
export const NotFoundFallback = () => {
  const { start, text } = useTextScramble('404', 900);

  useEffect(() => {
    start();
  }, [start]);

  return (
    <Background>
      <GlobalStyle />
      <ColumnContainer
        maxWidth={false}
        sx={{
          justifyContent: 'center',
          minHeight: '100svh',
          paddingX: 0,
          paddingY: 8,
          position: 'relative',
          zIndex: 1,
        }}
      >
        <Box
          aria-hidden="true"
          onClick={start}
          sx={(t) => ({
            background:
              t.palette.mode === 'dark'
                ? 'linear-gradient(100deg, #f4f6ff 0%, #8b9dff 38%, #ff71d8 72%, #f4f6ff 100%)'
                : 'linear-gradient(100deg, #26141d 0%, #b5194d 42%, #7f3053 76%, #26141d 100%)',
            backgroundClip: 'text',
            backgroundSize: '160% 100%',
            color: 'transparent',
            cursor: 'pointer',
            fontFamily: 'Kode Mono, ui-monospace, monospace',
            fontSize: 'clamp(120px, 26vw, 300px)',
            fontVariantNumeric: 'tabular-nums',
            fontWeight: 700,
            letterSpacing: '-0.06em',
            lineHeight: 0.9,
            userSelect: 'none',
            width: 'fit-content',
          })}
        >
          {text}
        </Box>
        <Typography
          component="h1"
          sx={{
            fontSize: 'clamp(28px, 4vw, 52px)',
            fontWeight: 600,
            letterSpacing: '-0.045em',
            lineHeight: 1.08,
            marginTop: 3,
          }}
        >
          Page not found
        </Typography>
        <Typography
          sx={{
            color: 'text.secondary',
            fontSize: 17,
            lineHeight: 1.7,
            marginTop: 1.5,
          }}
        >
          Nothing lives at this address.{' '}
          <UnderlinedLink href="/">Return home</UnderlinedLink>
        </Typography>
      </ColumnContainer>
    </Background>
  );
};

export const ErrorFallback = () => (
  <FallbackPage
    actionLabel="Refresh page"
    body="Refresh the page to try again."
    onAction={() => {
      location.reload();
    }}
    title="Something went wrong"
  />
);
