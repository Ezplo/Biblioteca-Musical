import React from 'react';
import { render } from '@testing-library/react';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router-dom';
import { configureStore } from '@reduxjs/toolkit';
import { ThemeProvider } from 'styled-components';
import theme from '../src/styles/theme';
import libraryReducer from '../src/redux/slices/librarySlice';
import searchReducer from '../src/redux/slices/searchSlice';

export function makeTestStore(preloadedState = {}) {
  return configureStore({
    reducer: {
      library: libraryReducer,
      search: searchReducer
    },
    preloadedState: {
      library: [],
      search: {
        results: [],
        loading: false,
        error: null,
        term: '',
        albumSourceAvailable: false
      },
      ...preloadedState
    }
  });
}

export function renderWithProviders(
  ui,
  { preloadedState, store = makeTestStore(preloadedState), route = '/', withRouter = true } = {}
) {
  const content = withRouter
    ? <MemoryRouter initialEntries={[route]}>{ui}</MemoryRouter>
    : ui;

  return {
    store,
    ...render(
      <Provider store={store}>
        <ThemeProvider theme={theme}>{content}</ThemeProvider>
      </Provider>
    )
  };
}
