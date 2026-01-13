'use client'

import { useState, useMemo } from 'react';
import { X } from 'lucide-react';
import TableHeader from './TableHeader';
import TableRow from './TableRow';
import ColumnControls from './ColumnControls';
import { useTableSort } from '@/hooks/useTableSort';
import { useColumnVisibility } from '@/hooks/useColumnVisibility';

export default function SupplierTable({ data = [], onBack }) {
  const [frozenColumn, setFrozenColumn] = useState(0);

  const columns = useMemo(
    () => (data.length > 0 ? Object.keys(data[0]) : []),
    [data]
  );

  const { sortedData = [], sortConfig, handleSort } = useTableSort(data);
  const { hiddenColumns = [], visibleColumns = [], toggleColumn } = useColumnVisibility(columns);

  if (!data.length) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-xl text-gray-600 mb-4">No data loaded</p>
          <button
            onClick={onBack}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg"
          >
            Upload CSV File
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-[95vw] mx-auto">
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <div className="flex justify-between items-center mb-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-800">
                Supplier Rate Analysis
              </h1>
              <p className="text-gray-600 mt-1">
                {data.length} items loaded
              </p>
            </div>
            <button
              onClick={onBack}
              className="flex items-center space-x-2 bg-gray-200 px-4 py-2 rounded-lg"
            >
              <X className="h-4 w-4" />
              <span>New Upload</span>
            </button>
          </div>

          <ColumnControls
            columns={columns}
            hiddenColumns={hiddenColumns}
            toggleColumn={toggleColumn}
            frozenColumn={frozenColumn}
            setFrozenColumn={setFrozenColumn}
          />
        </div>

        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full table-auto">
              <TableHeader
                columns={visibleColumns}
                sortConfig={sortConfig}
                onSort={handleSort}
                frozenColumn={frozenColumn}
              />
              <tbody>
                {sortedData.map((row, idx) => (
                  <TableRow
                    key={idx}
                    row={row}
                    columns={visibleColumns}
                    frozenColumn={frozenColumn}
                  />
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
