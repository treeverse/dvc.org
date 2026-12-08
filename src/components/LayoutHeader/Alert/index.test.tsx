import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'

import LayoutAlert from './index'

describe('LayoutAlert', () => {
  it('links to the online course', () => {
    render(<LayoutAlert onDismiss={vi.fn()} />)

    const link = screen.getByRole('link', {
      name: /New Online Course: Reproducible ML with DVC/i
    })

    expect(link.getAttribute('href')).toBe(
      'https://learn.dvc.org/?utm_source=docs.dvc.org&utm_medium=banner&utm_campaign=dvc-course'
    )
    expect(link.textContent).toContain('Start now')
  })

  it('can be dismissed', () => {
    const onDismiss = vi.fn()

    render(<LayoutAlert onDismiss={onDismiss} />)

    fireEvent.click(
      screen.getByRole('button', { name: 'Dismiss course announcement' })
    )

    expect(onDismiss).toHaveBeenCalledOnce()
  })
})
