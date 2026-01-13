import { useState, useMemo, useCallback } from 'react';

export function useTableSort(initialData) {
  const [sortConfig, setSortConfig] = useState({ 
    key: null, 
    direction: null 
  });
  
  const sortedData = useMemo(() => {
    if (!sortConfig.key || !initialData) return initialData;
    
    return [...initialData].sort((a, b) => {
      const aVal = a[sortConfig.key];
      const bVal = b[sortConfig.key];
      
      if (aVal === null || aVal === undefined) return 1;
      if (bVal === null || bVal === undefined) return -1;
      
      if (aVal === bVal) return 0;
      
      const comparison = aVal > bVal ? 1 : -1;
      return sortConfig.direction === 'asc' ? comparison : -comparison;
    });
  }, [initialData, sortConfig]);
  
  const handleSort = useCallback((key) => {
    setSortConfig(prev => {
      if (prev.key === key) {
        if (prev.direction === 'asc') {
          return { key, direction: 'desc' };
        } else {
          return { key: null, direction: null };
        }
      } else {
        return { key, direction: 'asc' };
      }
    });
  }, []);
  
  return { sortedData, sortConfig, handleSort };
}