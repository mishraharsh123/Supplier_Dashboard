'use client'

import { ArrowUpDown, Lock } from 'lucide-react';

export default function TableHeader({ 
  columns, 
  sortConfig, 
  onSort, 
  frozenColumn 
}) {
  return (
    <thead className="bg-gray-800 text-white sticky top-0 z-10">
      <tr>
        {columns.map((col, idx) => {
          const isFrozen = idx < frozenColumn;
          const isSorted = sortConfig.key === col;
          const sortDirection = isSorted ? sortConfig.direction : null;
          
          return (
            <th
              key={col}
              className={`px-6 py-4 text-left text-sm font-semibold cursor-pointer hover:bg-gray-700 transition-colors select-none ${
                isFrozen ? 'sticky bg-gray-800 z-20' : ''
              }`}
              style={isFrozen ? { left: `${idx * 200}px` } : {}}
              onClick={() => onSort(col)}
              title={`Click to sort by ${col}`}
            >
              <div className="flex items-center space-x-2">
                <span>{col}</span>
                <div className="flex items-center space-x-1">
                  {isFrozen && <Lock className="h-4 w-4 text-blue-400" />}
                  {isSorted && (
                    <div className="flex flex-col">
                      <ArrowUpDown className="h-4 w-4 text-blue-400" />
                      <span className="text-xs text-blue-300">
                        {sortDirection === 'asc' ? '↑' : '↓'}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </th>
          );
        })}
      </tr>
    </thead>
  );
}