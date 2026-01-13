export function calculateHeatMapColor(value, min, max) {
  if (value === null || value === undefined) {
    return 'rgb(240, 240, 240)';
  }
  
  if (min === max) {
    return 'rgb(255, 255, 255)';
  }
  
  const ratio = (value - min) / (max - min);
  const hue = (1 - ratio) * 120;
  const saturation = 70;
  const lightness = 85;
  
  return `hsl(${hue}, ${saturation}%, ${lightness}%)`;
}