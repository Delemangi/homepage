import { ThemeProvider } from '@mui/material';
import { act, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { BIRTH_INSTANT } from '../constants';
import { ThemeModeProvider } from '../context/ThemeModeProvider';
import { createAppTheme } from '../theme';
import Homepage from './Homepage';
import Introduction from './Introduction';
import Portfolio from './Portfolio';
import Profile from './Profile';
import SiteFooter from './SiteFooter';
import Timeline from './Timeline';

const DECIMAL_AGE_PATTERN = /^\.\d{9}$/u;
const WHOLE_AGE = '24 years old';

const renderWithTheme = (content: Parameters<typeof render>[0]) =>
  render(
    <ThemeProvider theme={createAppTheme('light')}>{content}</ThemeProvider>,
  );

afterEach(() => {
  vi.useRealTimers();
  history.replaceState(null, '', '/');
  localStorage.removeItem('themePreference');
  Reflect.deleteProperty(document.documentElement.dataset, 'theme');
  Reflect.deleteProperty(document.documentElement.dataset, 'themePreference');
});

describe('homepage content hierarchy', () => {
  it('opens with the wordmark instead of a resume-style identity line', () => {
    renderWithTheme(<Introduction />);

    expect(
      screen.queryByText(
        'STEFAN MILEV · SOFTWARE ENGINEER · SKOPJE, NORTH MACEDONIA',
      ),
    ).not.toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 1, name: 'Delemangi' }),
    ).toBeInTheDocument();
  });

  it('presents a concise identity without dashboard metadata', () => {
    renderWithTheme(<Introduction />);

    expect(screen.queryByRole('complementary')).not.toBeInTheDocument();
    expect(
      screen.queryByRole('link', { name: 'CodeChem' }),
    ).not.toBeInTheDocument();
    expect(
      screen.getByText('I build enterprise software and AI-powered products.'),
    ).toBeInTheDocument();
    expect(screen.queryByText('Now')).not.toBeInTheDocument();
    expect(screen.queryByText('LOCAL TIME')).not.toBeInTheDocument();
    expect(screen.queryByText('AGE')).not.toBeInTheDocument();
    expect(screen.queryByText('CURRENT FOCUS')).not.toBeInTheDocument();
    expect(screen.queryByText('Product systems + AI')).not.toBeInTheDocument();
    expect(
      screen.queryByText(
        'Available for thoughtful engineering conversations and open-source collaboration.',
      ),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole('link', { name: 'View selected work' }),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole('link', { name: 'Experience' }),
    ).not.toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: 'Open GitHub profile' }),
    ).toHaveAttribute('href', 'https://github.com/Delemangi/');
  });

  it('presents one curated grid of maintained projects', () => {
    renderWithTheme(<Portfolio />);

    expect(
      screen.queryByText('Tools I use regularly.'),
    ).not.toBeInTheDocument();
    expect(screen.queryByText('SolidJS')).not.toBeInTheDocument();
    expect(
      screen.queryByRole('heading', { level: 3, name: 'More open source' }),
    ).not.toBeInTheDocument();
    expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(4);
    expect(
      screen.getByRole('link', { name: 'View finki-hub live site' }),
    ).toHaveAttribute('href', 'https://finki-hub.com');
    expect(
      screen.getByText(
        'A student platform combining university information, workflow automation, and an AI assistant backed by retrieval-augmented generation.',
      ),
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        'A Herdr panel that shows how much of each AI coding-agent plan is left, across Claude Code, Codex, GitHub Copilot, Cursor, and more.',
      ),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('link', {
        name: 'View asf-discord-bot source code',
      }),
    ).toHaveAttribute('href', 'https://github.com/Delemangi/asf-discord-bot');
    expect(
      screen.getByRole('link', {
        name: 'View eslint-config-imperium package',
      }),
    ).toHaveAttribute(
      'href',
      'https://www.npmjs.com/package/eslint-config-imperium',
    );
    const projectArticles = screen.getAllByRole('article');

    expect(projectArticles).toHaveLength(4);
    for (const article of projectArticles) {
      expect(article).toHaveStyle({ display: 'flex', height: '100%' });
    }
  });

  it('renders a hash-targeted heading without a delayed reveal transform', () => {
    history.replaceState(null, '', '/#portfolio-heading');

    renderWithTheme(<Portfolio />);

    const target = screen.getByRole('heading', {
      level: 2,
      name: 'Open source & community',
    });
    const revealWrapper = target.parentElement;

    expect(revealWrapper).not.toBeNull();
    expect(revealWrapper).toHaveStyle({
      opacity: 1,
      transform: 'translate3d(0, 0, 0)',
    });
  });

  it('presents technology chips as static labels', () => {
    renderWithTheme(<Portfolio />);

    const label = screen.getAllByText('Node.js')[0];
    const chip = label?.closest('.MuiChip-root');

    expect(chip).not.toBeNull();
    expect(chip).toHaveStyle({ transform: 'none' });
  });

  it('groups the About and Experience regions in one shared reading surface', () => {
    render(
      <ThemeModeProvider>
        <Homepage />
      </ThemeModeProvider>,
    );

    const about = screen.getByRole('region', { name: 'About' });
    const experience = screen.getByRole('region', {
      name: 'Experience & education',
    });
    const aboutSurface = about.closest('section:not([aria-labelledby])');
    const experienceSurface = experience.closest(
      'section:not([aria-labelledby])',
    );

    expect(aboutSurface).not.toBeNull();
    expect(experienceSurface).toBe(aboutSurface);
    expect(aboutSurface).toContainElement(about);
    expect(aboutSurface).toContainElement(experience);
  });
});

describe('supporting homepage content', () => {
  it('covers the approved engineering and community interests', () => {
    renderWithTheme(<Profile />);

    expect(
      screen.getByText(
        'I’m Stefan, a software engineer based in Skopje. At CodeChem, I build enterprise applications across industrial software, education, and AI⁠—connecting user-facing products with the services and cloud infrastructure behind them.',
      ),
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'finki-hub' })).toHaveAttribute(
      'href',
      'https://finki-hub.com',
    );
    expect(
      screen.getByRole('link', { name: 'finki-hub' }).closest('p'),
    ).toHaveTextContent(
      'Outside client work, I run finki-hub and contribute to community and open-source projects.',
    );
  });

  it('links timeline organizations and every footer destination', () => {
    renderWithTheme(
      <>
        <Timeline />
        <SiteFooter />
      </>,
    );

    expect(screen.getByRole('link', { name: 'CodeChem' })).toHaveAttribute(
      'href',
      'https://codechem.com',
    );
    expect(
      screen.getAllByRole('link', {
        name: 'Faculty of Computer Science and Engineering',
      }),
    ).toHaveLength(2);

    const footer = within(screen.getByRole('contentinfo'));
    expect(
      footer.getByText('Software engineer based in Skopje, North Macedonia'),
    ).toBeInTheDocument();
    expect(footer.getByRole('link', { name: 'Email' })).toHaveAttribute(
      'href',
      'mailto:milev.stefan@gmail.com',
    );
    expect(footer.getByRole('link', { name: 'GitHub' })).toHaveAttribute(
      'href',
      'https://github.com/Delemangi',
    );
    expect(footer.getByRole('link', { name: 'Discord' })).toHaveAttribute(
      'href',
      'https://discord.gg/7Fw53MdbUP',
    );
    expect(footer.getByRole('link', { name: 'Steam' })).toHaveAttribute(
      'href',
      'https://steamcommunity.com/id/delemangi/',
    );
    expect(footer.getByRole('link', { name: 'Source' })).toHaveAttribute(
      'href',
      'https://github.com/Delemangi/homepage',
    );
  });
});

describe('age precision', () => {
  it('animates live precision for pointer and keyboard input', () => {
    vi.useFakeTimers();
    vi.setSystemTime(1_767_225_600_000);
    renderWithTheme(<SiteFooter />);

    const age = screen.getByRole('button', { name: WHOLE_AGE });
    const precision = within(age).getByText(DECIMAL_AGE_PATTERN);
    const collapsedClass = precision.className;

    expect(precision).toHaveStyle({ maxWidth: '0px' });
    expect(getComputedStyle(precision).transition).toContain('max-width');
    expect(age).not.toHaveAttribute('aria-label');

    fireEvent.pointerEnter(age, { pointerType: 'mouse' });
    expect(age).toHaveAccessibleName(WHOLE_AGE);
    expect(precision.className).not.toBe(collapsedClass);

    const preciseText = precision.textContent;
    act(() => {
      vi.advanceTimersByTime(1_000);
    });
    expect(age).toHaveAccessibleName(WHOLE_AGE);
    expect(precision.textContent).not.toBe(preciseText);

    fireEvent.pointerLeave(age, { pointerType: 'mouse' });
    expect(age).toHaveAccessibleName(WHOLE_AGE);
    expect(precision.className).toBe(collapsedClass);

    fireEvent.focus(age);
    expect(age).toHaveAccessibleName(WHOLE_AGE);
    expect(precision.className).not.toBe(collapsedClass);
    fireEvent.blur(age);
    expect(age).toHaveAccessibleName(WHOLE_AGE);
    expect(precision.className).toBe(collapsedClass);
  });

  it('keeps the expanded precision dotted-underlined', () => {
    vi.useFakeTimers();
    vi.setSystemTime(1_767_225_600_000);
    renderWithTheme(<SiteFooter />);

    const age = screen.getByRole('button', { name: WHOLE_AGE });
    const precision = within(age).getByText(DECIMAL_AGE_PATTERN);

    fireEvent.pointerEnter(age, { pointerType: 'mouse' });

    expect(precision.style.textDecoration).toBe('inherit');
    expect(precision.style.textUnderlineOffset).toBe('inherit');
  });

  it('keeps precision open after a mouse click until the pointer leaves', () => {
    vi.useFakeTimers();
    vi.setSystemTime(1_767_225_600_000);
    renderWithTheme(<SiteFooter />);

    const age = screen.getByRole('button', { name: WHOLE_AGE });

    fireEvent.pointerEnter(age, { pointerType: 'mouse' });
    fireEvent.pointerDown(age, { pointerType: 'mouse' });
    fireEvent.focus(age);
    fireEvent.click(age, { detail: 1 });
    fireEvent.pointerUp(age, { pointerType: 'mouse' });

    expect(age).toHaveAccessibleName(WHOLE_AGE);
    expect(within(age).getByText(DECIMAL_AGE_PATTERN)).toBeVisible();

    fireEvent.pointerLeave(age, { pointerType: 'mouse' });

    expect(age).toHaveAccessibleName(WHOLE_AGE);
  });

  it('shows precision only while a pointer is held', () => {
    vi.useFakeTimers();
    vi.setSystemTime(1_767_225_600_000);
    renderWithTheme(<SiteFooter />);

    const age = screen.getByRole('button', { name: WHOLE_AGE });

    fireEvent.pointerDown(age, { pointerType: 'touch' });
    expect(age).toHaveAccessibleName(WHOLE_AGE);
    expect(within(age).getByText(DECIMAL_AGE_PATTERN)).toBeVisible();

    fireEvent.pointerUp(age, { pointerType: 'touch' });
    expect(age).toHaveAccessibleName(WHOLE_AGE);
  });

  it('closes after touch compatibility events complete', () => {
    vi.useFakeTimers();
    vi.setSystemTime(1_767_225_600_000);
    renderWithTheme(<SiteFooter />);

    const age = screen.getByRole('button', { name: WHOLE_AGE });

    fireEvent.pointerDown(age, { pointerType: 'touch' });
    fireEvent.pointerUp(age, { pointerType: 'touch' });
    fireEvent.pointerEnter(age, { pointerType: 'mouse' });
    fireEvent.focus(age);
    fireEvent.click(age, { detail: 1 });

    expect(age).toHaveAccessibleName(WHOLE_AGE);
  });

  it('increments completed years at the exact UTC anniversary', () => {
    vi.useFakeTimers();
    vi.setSystemTime(1_796_684_399_000);
    renderWithTheme(<SiteFooter />);

    expect(screen.getByRole('button', { name: WHOLE_AGE })).toBeVisible();

    act(() => {
      vi.advanceTimersByTime(1_000);
    });
    expect(screen.getByRole('button', { name: '25 years old' })).toBeVisible();

    act(() => {
      vi.advanceTimersByTime(1_000);
    });
    expect(screen.getByRole('button', { name: '25 years old' })).toBeVisible();
  });

  it('shows zero completed years before the birth instant', () => {
    vi.useFakeTimers();
    vi.setSystemTime(BIRTH_INSTANT - 1_000);
    renderWithTheme(<SiteFooter />);

    expect(screen.getByRole('button', { name: '0 years old' })).toBeVisible();
  });

  it('does not round up before the exact UTC anniversary', () => {
    vi.useFakeTimers();
    vi.setSystemTime(1_796_684_399_990);
    renderWithTheme(<SiteFooter />);

    const age = screen.getByRole('button', { name: WHOLE_AGE });
    expect(age).toBeVisible();

    fireEvent.pointerEnter(age, { pointerType: 'mouse' });

    expect(age).toHaveAccessibleName(WHOLE_AGE);
    expect(within(age).getByText(DECIMAL_AGE_PATTERN)).toHaveTextContent(
      '.999999999',
    );
  });
});

describe('education timeline content', () => {
  it('uses the correct master’s degree wording', () => {
    renderWithTheme(<Timeline />);

    expect(screen.getByText('MSc in Data Science')).toBeInTheDocument();
    expect(
      screen.queryByText('MSc in Computer Science'),
    ).not.toBeInTheDocument();
  });
});
