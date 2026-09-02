import '@testing-library/jest-dom'
import { server } from './mocks/server'
import { afterEach, afterAll, vi as vitestMock } from 'vitest'

// Start MSW for tests
server.listen({ onUnhandledRequest: 'error' })

// Cleanup after each test
afterEach(() => {
  server.resetHandlers()
})

// Cleanup after all tests
afterAll(() => {
  server.close()
})

// Mock IntersectionObserver (used by many components)
Object.defineProperty(window, 'IntersectionObserver', {
  writable: true,
  value: vitestMock.fn().mockImplementation((callback) => ({
    observe: vitestMock.fn(),
    unobserve: vitestMock.fn(),
    disconnect: vitestMock.fn()
  }))
})

// Mock ResizeObserver (used by many components)
Object.defineProperty(window, 'ResizeObserver', {
  writable: true,
  value: vitestMock.fn().mockImplementation((callback) => ({
    observe: vitestMock.fn(),
    unobserve: vitestMock.fn(),
    disconnect: vitestMock.fn()
  }))
})

// Mock matchMedia (used by some components)
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: vitestMock.fn().mockImplementation(query => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: vitestMock.fn(),
    removeListener: vitestMock.fn(),
    addEventListener: vitestMock.fn(),
    removeEventListener: vitestMock.fn(),
    dispatchEvent: vitestMock.fn()
  }))
})