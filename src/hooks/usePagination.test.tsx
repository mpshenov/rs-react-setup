import { renderHook, act } from '@testing-library/react';
import { MemoryRouter, useLocation } from 'react-router-dom';
import type { ReactNode } from 'react';
import { usePagination } from './usePagination';

function createWrapper(initialEntry = '/characters?page=2&search=rick') {
  return function Wrapper({ children }: { children: ReactNode }) {
    return <MemoryRouter initialEntries={[initialEntry]}>{children}</MemoryRouter>;
  };
}

describe('usePagination', () => {
  test('обновляет параметр page при вызове handleNextPage, handlePrevPage и goToPage', () => {
    const { result } = renderHook(
      () => ({
        ...usePagination(2),
        location: useLocation(),
      }),
      { wrapper: createWrapper('/characters?page=2&search=rick') },
    );

    act(() => {
      result.current.handleNextPage();
    });
    expect(result.current.location.search).toBe('?page=3&search=rick');

    act(() => {
      result.current.handlePrevPage();
    });
    expect(result.current.location.search).toBe('?page=1&search=rick');

    act(() => {
      result.current.goToPage(5);
    });
    expect(result.current.location.search).toBe('?page=5&search=rick');
  });

  test('не уходит ниже 1-й страницы при вызове handlePrevPage на 1-й странице', () => {
    const { result } = renderHook(
      () => ({
        ...usePagination(1),
        location: useLocation(),
      }),
      { wrapper: createWrapper('/characters?page=1') },
    );

    act(() => {
      result.current.handlePrevPage();
    });
    expect(result.current.location.search).toBe('?page=1');
  });
});
