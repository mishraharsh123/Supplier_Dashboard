'use client'

import { useState } from 'react';
import FileUpload from '@/components/FileUpload';
import SupplierTable from '@/components/SupplierTable';

export default function HomePage() {
  const [data, setData] = useState(null);
  
  return (
    <>
      {data ? (
        <SupplierTable data={data} onBack={() => setData(null)} />
      ) : (
        <FileUpload onDataLoaded={setData} />
      )}
    </>
  );
}