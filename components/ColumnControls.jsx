'use client'

import { useState, useRef, useEffect } from 'react';
import { Eye, EyeOff } from 'lucide-react';

export default function ColumnControls({ 
  columns = [],
  hiddenColumns = [],
  toggleColumn = () => {},
  frozenColumn = 0,
  setFrozenColumn = () => {}
}) {
  const [showControls, setShowControls] = useState(false);
  const [pos, setPos] = useState({ top: 0, left: 0 });
  const buttonRef = useRef(null);

  if (!columns.length) return null;

  // Toggle dropdown open/close
  const toggleDropdown = () => {
    if (showControls) {
      setShowControls(false);
      return;
    }

    const rect = buttonRef.current.getBoundingClientRect();
    setPos({
      top: rect.bottom + 8,
      left: rect.left
    });
    setShowControls(true);
  };

  // Close on ESC key
  useEffect(() => {
    const handler = (e) => {
      if (e.key === 'Escape') {
        setShowControls(false);
      }
    };

    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  return (
    <>
      <div className="relative">
        <button
          ref={buttonRef}
          onClick={toggleDropdown}
          className="bg-gray-700 text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition-colors font-medium"
        >
          Column Controls {showControls ? '▲' : '▼'}
        </button>
      </div>

      {showControls && (
        <>
          {/* Overlay */}
          <div
            className="fixed inset-0 bg-black/10 z-[9998]"
            onClick={() => setShowControls(false)}
          />

          {/* Dropdown */}
          <div
            className="fixed bg-white border border-gray-300 rounded-lg shadow-2xl p-4 z-[9999] min-w-[320px]"
            style={{
              top: pos.top,
              left: pos.left,
              opacity: 1,
              backgroundColor: 'white',
              filter: 'none',
              backdropFilter: 'none'
            }}
          >
            {/* Freeze Columns */}
            <div className="mb-4">
              <h4 className="font-semibold mb-3 text-gray-700">
                🔒 Freeze Columns
              </h4>

              <select
                value={frozenColumn}
                onChange={(e) => setFrozenColumn(Number(e.target.value))}
                className="w-full p-2 border border-gray-300 rounded"
              >
                <option value={0}>No Freeze</option>
                {columns.map((col, idx) => (
                  <option key={col} value={idx + 1}>
                    Freeze up to: {col}
                  </option>
                ))}
              </select>

              <p className="text-xs text-gray-500 mt-1">
                Frozen columns stay visible when scrolling horizontally
              </p>
            </div>

            {/* Show / Hide Columns */}
            <div>
              <h4 className="font-semibold mb-3 text-gray-700">
                👁️ Show/Hide Columns
              </h4>

              <div className="max-h-64 overflow-y-auto space-y-2">
                {columns.map((col) => {
                  const isHidden = hiddenColumns.includes(col);

                  return (
                    <label
                      key={col}
                      className="flex items-center space-x-2 cursor-pointer hover:bg-gray-50 p-2 rounded"
                    >
                      <input
                        type="checkbox"
                        checked={!isHidden}
                        onChange={() => toggleColumn(col)}
                      />

                      <span className="flex-1 text-sm">{col}</span>

                      {isHidden ? (
                        <EyeOff className="h-4 w-4 text-gray-400" />
                      ) : (
                        <Eye className="h-4 w-4 text-green-600" />
                      )}
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Footer */}
            <div className="mt-4 pt-4 border-t border-gray-200">
              <p className="text-xs text-gray-600">
                Visible: {columns.length - hiddenColumns.length} / {columns.length} columns
              </p>
            </div>
          </div>
        </>
      )}
    </>
  );
}
