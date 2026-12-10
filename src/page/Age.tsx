import { Box, Typography } from '@mui/material';
import { useEffect, useRef, useState } from 'react';

import { BIRTH_INSTANT } from '../constants';

const BIRTH_YEAR = Number(
  new Intl.DateTimeFormat('en-u-nu-latn', {
    timeZone: 'UTC',
    year: 'numeric',
  }).format(BIRTH_INSTANT),
);
const AGE_PRECISION_FACTOR = 1_000_000_000;
const MILLISECONDS_PER_DAY = 86_400_000;

const isLeapYear = (year: number) =>
  year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);

const getAge = () => {
  const now = Date.now();
  if (now < BIRTH_INSTANT) return 0;

  let completedYears = 0;
  let previousAnniversary = BIRTH_INSTANT;
  let nextAnniversary = previousAnniversary;

  while (nextAnniversary <= now) {
    previousAnniversary = nextAnniversary;
    completedYears += 1;
    const daysInAgeYear = isLeapYear(BIRTH_YEAR + completedYears) ? 366 : 365;
    nextAnniversary += daysInAgeYear * MILLISECONDS_PER_DAY;
  }

  completedYears -= 1;
  const anniversaryProgress =
    (now - previousAnniversary) / (nextAnniversary - previousAnniversary);

  return completedYears + anniversaryProgress;
};

export default function Age() {
  const [age, setAge] = useState(getAge);
  const [focused, setFocused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [pointerPressed, setPointerPressed] = useState(false);
  const lastPointerTypeRef = useRef('');
  const pointerFocusRef = useRef(false);

  const showPrecision = focused || hovered || pointerPressed;
  const [previousShowPrecision, setPreviousShowPrecision] =
    useState(showPrecision);

  if (showPrecision !== previousShowPrecision) {
    setPreviousShowPrecision(showPrecision);

    if (showPrecision) {
      setAge(getAge());
    }
  }

  useEffect(() => {
    const interval = setInterval(() => {
      setAge((previous) => {
        const next = getAge();

        return showPrecision || Math.floor(next) !== Math.floor(previous)
          ? next
          : previous;
      });
    }, 1_000);

    return () => {
      clearInterval(interval);
    };
  }, [showPrecision]);

  const preciseAge = (
    Math.floor(age * AGE_PRECISION_FACTOR) / AGE_PRECISION_FACTOR
  ).toFixed(9);
  const integerAge = Math.floor(age).toString();
  const decimalAge = preciseAge.slice(preciseAge.indexOf('.'));

  return (
    <Typography
      component="button"
      onBlur={() => {
        setFocused(false);
      }}
      onClick={(event) => {
        if (event.detail === 0) return;
        setFocused(false);
        if (lastPointerTypeRef.current !== 'mouse') setHovered(false);
        event.currentTarget.blur();
      }}
      onFocus={() => {
        if (!pointerFocusRef.current) setFocused(true);
      }}
      onPointerCancel={() => {
        setPointerPressed(false);
        pointerFocusRef.current = false;
      }}
      onPointerDown={(event) => {
        lastPointerTypeRef.current = event.pointerType;
        setPointerPressed(true);
        pointerFocusRef.current = true;
      }}
      onPointerEnter={(event) => {
        if (event.pointerType === 'mouse') setHovered(true);
      }}
      onPointerLeave={(event) => {
        setPointerPressed(false);
        pointerFocusRef.current = false;
        if (event.pointerType === 'mouse') setHovered(false);
      }}
      onPointerUp={() => {
        setPointerPressed(false);
        pointerFocusRef.current = false;
      }}
      sx={{
        '&:focus-visible': {
          outline: '2px solid',
          outlineColor: 'primary.main',
          outlineOffset: '2px',
        },
        appearance: 'none',
        background: 'none',
        border: 0,
        borderRadius: 0.5,
        color: 'text.secondary',
        cursor: 'pointer',
        display: 'block',
        fontFamily: '"Kode Mono", ui-monospace, monospace',
        fontSize: 12,
        margin: 0,
        marginTop: 0.5,
        minWidth: '22ch',
        padding: 0,
        textAlign: 'left',
        textDecorationLine: 'underline',
        textDecorationStyle: 'dotted',
        textUnderlineOffset: '0.25em',
      }}
      type="button"
    >
      {integerAge}
      <Box
        aria-hidden="true"
        component="span"
        style={{
          textDecoration: 'inherit',
          textUnderlineOffset: 'inherit',
        }}
        sx={{
          '@media (prefers-reduced-motion: reduce)': {
            transition: 'none',
          },
          display: 'inline-block',
          maxWidth: showPrecision ? '10em' : '0px',
          overflow: 'hidden',
          transition: (theme) =>
            theme.transitions.create('max-width', {
              duration: theme.transitions.duration.short,
              easing: theme.transitions.easing.easeInOut,
            }),
          verticalAlign: 'bottom',
          whiteSpace: 'nowrap',
        }}
      >
        {decimalAge}
      </Box>
      {'\u{A0}years old'}
    </Typography>
  );
}
