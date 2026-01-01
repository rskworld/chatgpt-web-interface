/*
Project: ChatGPT Web Interface
Developer: Molla Samser
Email: help@rskworld.in
Phone: +91 93305 39277
Address: Nutanhat, Mongolkote, Purba Burdwan, West Bengal, India, 713147
Website: https://rskworld.in/
Year: 2026
*/

export const themes = {
  light: {
    '--primary-color': '#10a37f',
    '--primary-hover': '#0d8a6d',
    '--bg-color': '#ffffff',
    '--sidebar-bg': '#202123',
    '--sidebar-text': '#ececf1',
    '--sidebar-hover': '#343541',
    '--message-user-bg': '#10a37f',
    '--message-ai-bg': '#f7f7f8',
    '--message-text': '#353740',
    '--border-color': '#e5e5e6',
    '--input-bg': '#ffffff',
    '--code-bg': '#f6f6f6',
  },
  dark: {
    '--primary-color': '#19c37d',
    '--primary-hover': '#15a870',
    '--bg-color': '#343541',
    '--sidebar-bg': '#202123',
    '--sidebar-text': '#ececf1',
    '--sidebar-hover': '#2a2b32',
    '--message-user-bg': '#19c37d',
    '--message-ai-bg': '#444654',
    '--message-text': '#ececf1',
    '--border-color': '#565869',
    '--input-bg': '#40414f',
    '--code-bg': '#2d2d30',
  }
};

export const applyTheme = (theme) => {
  const root = document.documentElement;
  const themeVars = themes[theme] || themes.light;
  Object.keys(themeVars).forEach(key => {
    root.style.setProperty(key, themeVars[key]);
  });
};

