export const categoryColorPalette = [
  '#3b82f6', // blue (Default)
  '#10b981', // emerald
  '#f59e0b', // amber
  '#ef4444', // red
  '#8b5cf6', // violet
  '#ec4899', // pink
  '#14b8a6', // teal
];

export const getColorForCategory = (categoryName) => {
  if (!categoryName) return categoryColorPalette[0]; // Default blue

  // Stable Hash (A very simple one)
  let hash = 0;
  for (let i = 0; i < categoryName.length; i++) {
    hash = categoryName.charCodeAt(i) + ((hash << 5) - hash);
  }

  // Use the hash to get a positive index within the palette range
  const index = Math.abs(hash % categoryColorPalette.length);
  return categoryColorPalette[index];
};