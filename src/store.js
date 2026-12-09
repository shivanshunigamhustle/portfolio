import { configureStore, createSlice } from '@reduxjs/toolkit';

const read = (key) => {
  try { return localStorage.getItem(key); } catch { return null; }
};
const save = (key, value) => {
  try { localStorage.setItem(key, value); } catch { /* storage blocked */ }
};

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const ui = createSlice({
  name: 'ui',
  initialState: {
    theme: read('theme') ?? 'dark',
    accent: ['ocean', 'emerald', 'sunset'].includes(read('accent')) ? read('accent') : 'ocean',
    motion: read('motion') ? read('motion') === 'on' : !prefersReducedMotion,
    filter: 'All',
    openProject: null,
  },
  reducers: {
    toggleTheme: (state) => { state.theme = state.theme === 'dark' ? 'light' : 'dark'; },
    setAccent: (state, action) => { state.accent = action.payload; },
    toggleMotion: (state) => { state.motion = !state.motion; },
    setFilter: (state, action) => { state.filter = action.payload; },
    openProject: (state, action) => { state.openProject = action.payload; },
    closeProject: (state) => { state.openProject = null; },
  },
});

export const { toggleTheme, setAccent, toggleMotion, setFilter, openProject, closeProject } = ui.actions;

export const store = configureStore({ reducer: { ui: ui.reducer } });

// Remember the visitor's choices
store.subscribe(() => {
  const { theme, accent, motion } = store.getState().ui;
  save('theme', theme);
  save('accent', accent);
  save('motion', motion ? 'on' : 'off');
});
