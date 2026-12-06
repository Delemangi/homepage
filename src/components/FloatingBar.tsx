import { Box, type BoxProps } from '@mui/material';
import { styled } from '@mui/material/styles';
import { useEffect, useRef, useState } from 'react';

const SHOW_NEAR_TOP_PX = 80;
const SCROLL_DELTA_PX = 6;

const Bar = styled(Box)(({ theme }) => ({
  '&[data-hidden="true"]:not(:focus-within)': {
    [theme.breakpoints.down('lg')]: {
      opacity: 0,
      pointerEvents: 'none',
      transform: 'translateY(calc(-100% - 16px))',
    },
  },
  '@media (prefers-reduced-motion: reduce)': {
    transition: 'opacity 120ms linear',
  },
  backdropFilter: 'blur(18px) saturate(135%)',
  backgroundColor:
    theme.palette.mode === 'dark'
      ? 'rgba(23, 27, 37, 0.78)'
      : 'rgba(255, 255, 255, 0.84)',
  border: `1px solid ${
    theme.palette.mode === 'dark'
      ? 'rgba(255, 255, 255, 0.08)'
      : 'rgba(35, 25, 42, 0.10)'
  }`,
  borderRadius: 10,
  boxShadow:
    theme.palette.mode === 'dark'
      ? '0 18px 50px rgba(0, 0, 0, 0.28), inset 0 1px 0 rgba(255, 255, 255, 0.06), inset 0 -1px 0 rgba(0, 0, 0, 0.25)'
      : '0 18px 50px rgba(61, 28, 43, 0.10), inset 0 1px 0 rgba(255, 255, 255, 0.85)',
  display: 'flex',
  gap: 4,
  padding: 4,
  position: 'fixed',
  right: 'max(16px, env(safe-area-inset-right, 0px) + 8px)',
  top: 12,
  transition: 'transform 240ms cubic-bezier(.2, .8, .2, 1), opacity 240ms ease',
  WebkitBackdropFilter: 'blur(18px) saturate(135%)',
  zIndex: 10,
}));

// On narrower screens the bar sits over the content, so it slides away while
// the reader scrolls down and comes back as soon as they scroll up.
export default function FloatingBar({
  children,
  sx,
}: Pick<BoxProps, 'children' | 'sx'>) {
  const barRef = useRef<HTMLDivElement>(null);
  const [isHidden, setIsHidden] = useState(false);

  useEffect(() => {
    const scroller = barRef.current?.closest(
      '[data-testid="ambient-background"]',
    );

    let lastY = scroller?.scrollTop ?? 0;

    const onScroll = () => {
      const y = scroller?.scrollTop ?? 0;

      if (y < SHOW_NEAR_TOP_PX || y < lastY - SCROLL_DELTA_PX) {
        setIsHidden(false);
        lastY = y;
      } else if (y > lastY + SCROLL_DELTA_PX) {
        setIsHidden(true);
        lastY = y;
      }
    };

    scroller?.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      scroller?.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <Bar
      data-hidden={isHidden ? 'true' : 'false'}
      ref={barRef}
      sx={sx}
    >
      {children}
    </Bar>
  );
}
