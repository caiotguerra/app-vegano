export const lightColors = {
  primary: '#2e7d32', // Deep fresh green
  primaryLight: '#4caf50',
  secondary: '#fbc02d', // Sun yellow for badges/stars
  background: '#f8fafc',
  surface: '#ffffff',
  textMain: '#1e293b',
  textMuted: '#64748b',
  textLight: '#94a3b8',
  border: '#e2e8f0',
  statusOpen: '#10b981', // Emerald
  statusClosed: '#ef4444', // Red
  statusNew: '#3b82f6', // Blue
};

export const darkColors = {
  primary: '#4caf50', // Lighter green for dark mode
  primaryLight: '#2e7d32',
  secondary: '#fdd835', // Brighter yellow
  background: '#121212', // Material dark background
  surface: '#1e1e1e', // Slightly lighter than background
  textMain: '#e2e8f0', // Light gray
  textMuted: '#94a3b8', // Medium gray
  textLight: '#64748b', // Darker gray
  border: '#333333', // Dark border
  statusOpen: '#34d399', // Brighter emerald
  statusClosed: '#f87171', // Brighter red
  statusNew: '#60a5fa', // Brighter blue
};

// Keep a default export for fallback if any file still imports it statically during transition
export const colors = lightColors;
