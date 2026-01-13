'use client'

import { calculateHeatMapColor } from '@/utils/heatMapCalculator';
import { calculatePercentageDifference, getSupplierRates } from '@/utils/calculations';

export default function TableRow({ row, columns, frozenColumn }) {
  const supplierRates = getSupplierRates(row);
  const minRate = supplierRates.length > 0 ? Math.min(...supplierRates) : 0;
  const maxRate = supplierRates.length > 0 ? Math.max(...supplierRates) : 0;
  const estimatedRate = row['Estimated Rate'];
  
  return (
    <tr className="border-b border-gray-200 hover:bg-gray-50 transition-colors">
      {columns.map((col, idx) => {
        const value = row[col];
        const isFrozen = idx < frozenColumn;
        const isSupplierColumn = col.includes('Supplier') && col.includes('Rate');
        
        let cellStyle = {};
        if (isSupplierColumn && value !== null && value !== undefined) {
          cellStyle.backgroundColor = calculateHeatMapColor(value, minRate, maxRate);
        }
        
        return (
          <td
            key={col}
            className={`px-6 py-4 text-sm text-gray-700 ${
              isFrozen ? 'sticky bg-white z-10 border-r border-gray-200' : ''
            }`}
            style={{
              ...cellStyle,
              ...(isFrozen ? { left: `${idx * 200}px` } : {})
            }}
          >
            <div>
              <div className="font-medium">
                {value !== null && value !== undefined ? value : 'N/A'}
              </div>
              
              {isSupplierColumn && value && estimatedRate && (
                <div className={`text-xs mt-1 font-semibold ${
                  value < estimatedRate ? 'text-green-700' : 'text-red-700'
                }`}>
                  {calculatePercentageDifference(value, estimatedRate)}
                </div>
              )}
            </div>
          </td>
        );
      })}
    </tr>
  );
}