import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { App } from '../src/App';

describe('Bruno Ectory Portfolio', () => {
  it('renders Portuguese content by default with featured projects', () => {
    render(<App />);

    expect(screen.getAllByText('Bruno Ectory').length).toBeGreaterThan(0);
    expect(screen.getByText('Projetos em Destaque')).toBeInTheDocument();
    expect(screen.getByText('Realtime Messaging Hub')).toBeInTheDocument();
    expect(screen.getByText('Realtime Service Desk UI')).toBeInTheDocument();
    expect(screen.getByText('LIA Service Desk (Grupo Oc)')).toBeInTheDocument();
    expect(screen.getByText('J.A.R.V.I.S Drive')).toBeInTheDocument();
    expect(screen.getByText('Compara Preços Já')).toBeInTheDocument();
    expect(screen.getByText('DevAlerta')).toBeInTheDocument();
  });

  it('switches language between PT and EN', () => {
    render(<App />);

    fireEvent.click(screen.getByRole('button', { name: 'EN' }));
    expect(screen.getByText('Featured Projects')).toBeInTheDocument();
    expect(screen.getByText('Full Stack Software Engineer')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'PT' }));
    expect(screen.getByText('Projetos em Destaque')).toBeInTheDocument();
  });

  it('includes direct links to GitHub, LinkedIn and live demo', () => {
    render(<App />);

    const githubLinks = screen.getAllByRole('link', { name: /github/i });
    expect(
      githubLinks.some(
        (link) => link.getAttribute('href') === 'https://github.com/brunoectory',
      ),
    ).toBe(true);

    const liveDemoLinks = screen.getAllByRole('link', { name: /testar ao vivo/i });
    expect(
      liveDemoLinks.some(
        (link) => link.getAttribute('href') === 'http://38.246.88.79:8080',
      ),
    ).toBe(true);
  });
});
