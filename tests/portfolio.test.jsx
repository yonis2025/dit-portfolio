// @vitest-environment jsdom

import React from 'react'
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import { render, screen, fireEvent, cleanup } from '@testing-library/react'
import '@testing-library/jest-dom/vitest'
import App from '../src/App.jsx'
import PortfolioTools from '../src/PortfolioTools.jsx'

beforeEach(() => {
  vi.stubGlobal('scrollTo', vi.fn())
  sessionStorage.clear()
})

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

describe('DIT Portfolio - Unit Testing', () => {

  it('displays the homepage', () => {
    render(<App />)
    expect(screen.getByRole('heading', { level: 1 }))
      .toHaveTextContent('Technology that')
  })

  it('opens the About Me page', () => {
    render(<App />)
    fireEvent.click(screen.getByRole('button', { name: 'About Me', exact: true }))
    expect(screen.getByText('Building with purpose.')).toBeInTheDocument()
  })

  it('displays portfolio projects', () => {
    render(<App />)
    fireEvent.click(screen.getByRole('button', { name: 'Projects', exact: true }))
    expect(screen.getByText('BioShield X', { exact: true })).toBeInTheDocument()
    expect(screen.getByText('AEGIS DOME')).toBeInTheDocument()
  })

  it('opens the Education page', () => {
    render(<App />)
    fireEvent.click(screen.getByRole('button', { name: 'Education', exact: true }))
    expect(screen.getByText('Software Engineering Technology')).toBeInTheDocument()
  })

  it('displays available services', () => {
    render(<App />)
    fireEvent.click(screen.getByRole('button', { name: 'Services', exact: true }))
    expect(screen.getByText('Web development', { exact: true })).toBeInTheDocument()
  })

  it('displays the contact form', () => {
    render(<App />)
    fireEvent.click(screen.getByRole('button', { name: 'Contact Me', exact: true }))
    expect(screen.getByPlaceholderText('First name')).toBeRequired()
    expect(screen.getByPlaceholderText('Last name')).toBeRequired()
    expect(screen.getByPlaceholderText('Email address')).toBeRequired()
  })

  it('opens the portfolio management portal', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
      ok: true,
      json: async () => []
    }))

    render(<PortfolioTools />)
    fireEvent.click(screen.getByRole('button', { name: 'Portfolio portal' }))
    expect(screen.getByRole('heading', { name: 'Portfolio Portal' })).toBeInTheDocument()
    expect(await screen.findByRole('heading', { name: 'Projects (0)' })).toBeInTheDocument()
  })

  it('displays the signup form', () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
      ok: true,
      json: async () => []
    }))

    render(<PortfolioTools />)
    fireEvent.click(screen.getByRole('button', { name: 'Portfolio portal' }))
    fireEvent.click(screen.getByRole('button', { name: 'Signup', exact: true }))
    expect(screen.getByLabelText('Name', { exact: true })).toBeRequired()
    expect(screen.getByLabelText('Email', { exact: true })).toBeRequired()
    expect(screen.getByLabelText('Password', { exact: true })).toBeRequired()
  })

})
