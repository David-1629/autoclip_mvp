import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import HomePage from './HomePage'

const renderHomePage = () => {
  return render(
    <MemoryRouter>
      <HomePage />
    </MemoryRouter>
  )
}

describe('HomePage', () => {
  it('opens and closes the search dialog', async () => {
    const user = userEvent.setup()
    renderHomePage()

    await user.click(screen.getAllByRole('button', { name: 'Search' })[0])
    expect(screen.getByRole('dialog', { name: 'Search Moly' })).toBeInTheDocument()

    await user.keyboard('{Escape}')
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('toggles a product favorite', async () => {
    const user = userEvent.setup()
    renderHomePage()

    const favorite = screen.getByRole('button', {
      name: 'Add Etoile Heart Necklace to favorites',
    })
    await user.click(favorite)

    expect(favorite).toHaveAttribute('aria-pressed', 'true')
    expect(favorite).toHaveAccessibleName(
      'Remove Etoile Heart Necklace from favorites'
    )
  })

  it('opens the mobile menu and closes it with Escape', async () => {
    const user = userEvent.setup()
    renderHomePage()

    const menuButton = screen.getByRole('button', { name: 'Toggle menu' })
    await user.click(menuButton)
    expect(menuButton).toHaveAttribute('aria-expanded', 'true')

    await user.keyboard('{Escape}')
    expect(menuButton).toHaveAttribute('aria-expanded', 'false')
  })
})
