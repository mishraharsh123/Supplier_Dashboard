export function parseCSV(csvContent) {
  if (!csvContent || csvContent.trim().length === 0) {
    throw new Error('CSV content is empty');
  }
  
  const lines = csvContent.trim().split('\n');
  
  if (lines.length < 2) {
    throw new Error('CSV must have at least a header row and one data row');
  }
  
  const headers = lines[0].split(',').map(h => h.trim());
  
  if (headers.length === 0) {
    throw new Error('No headers found in CSV');
  }
  
  const data = [];
  for (let i = 1; i < lines.length; i++) {
    const line = lines[i].trim();
    if (line.length === 0) continue;
    
    const values = line.split(',').map(v => v.trim());
    const row = {};
    
    headers.forEach((header, index) => {
      const value = values[index];
      
      if (value === '' || value === undefined) {
        row[header] = null;
      } else if (!isNaN(value) && value !== '') {
        row[header] = parseFloat(value);
      } else {
        row[header] = value;
      }
    });
    
    data.push(row);
  }
  
  return data;
}