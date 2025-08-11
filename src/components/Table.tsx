import React from 'react';

interface TableProps {
  headers: string[];
  data: any[];
  ariaLabel?: string;
}

const Table: React.FC<TableProps> = ({ headers, data, ariaLabel }) => (
  <div className="overflow-x-auto">
    <table className="min-w-full bg-white border" aria-label={ariaLabel}>
      <thead>
        <tr>
          {headers.map((header) => (
            <th key={header} className="py-2 px-4 border-b">
              {header}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data.map((row, index) => (
          <tr key={index} className="hover:bg-gray-100">
            {headers.map((header) => (
              <td key={header} className="py-2 px-4 border-b">
                {row[header] || ''}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

export default Table;
