import { useState, useMemo, useCallback } from 'react';

export function useColumnVisibility(columns) {
  const [hiddenColumns, setHiddenColumns] = useState([]);
  
  const toggleColumn = useCallback((column) => {
    setHiddenColumns(prev => 
      prev.includes(column) 
        ? prev.filter(c => c !== column)
        : [...prev, column]
    );
  }, []);
  
  const visibleColumns = useMemo(() => 
    columns.filter(col => !hiddenColumns.includes(col)),
    [columns, hiddenColumns]
  );
  
  const resetColumns = useCallback(() => {
    setHiddenColumns([]);
  }, []);
  
  return { 
    hiddenColumns, 
    visibleColumns, 
    toggleColumn,
    resetColumns 
  };
}