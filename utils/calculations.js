export function calculatePercentageDifference(actual, estimated) {
  if (!estimated || estimated === 0) return 'N/A';
  if (actual === null || actual === undefined) return 'N/A';
  
  const difference = ((actual - estimated) / estimated) * 100;
  const sign = difference > 0 ? '+' : '';
  return `${sign}${difference.toFixed(1)}%`;
}

export function getSupplierRates(row) {
  const rates = [];
  
  for (let i = 1; i <= 5; i++) {
    const rate = row[`Supplier ${i} (Rate)`] || row[`Supplier ${i}`];
    
    if (rate !== null && rate !== undefined && !isNaN(rate)) {
      rates.push(parseFloat(rate));
    }
  }
  
  return rates;
}