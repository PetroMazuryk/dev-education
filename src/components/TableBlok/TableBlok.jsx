export const TableBlok = ({ item }) => {
  if (!item || !item.tableData) {
    return <p>Немає даних для таблиці</p>;
  }

  const formats = Object.entries(item.tableData);

  const cellStyle = {
    border: '1px solid #ccc',
    padding: '8px 12px',
    textAlign: 'center',
  };

  return (
    <div style={{ margin: '10px 0' }}>
      <h3>{item.title}</h3>

      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ backgroundColor: '#f4eeee' }}>
            <th rowSpan="2" style={cellStyle}>
              Формат
            </th>
            <th colSpan="2" style={cellStyle}>
              Модуль 1
            </th>
            <th colSpan="2" style={cellStyle}>
              Модуль 2
            </th>
          </tr>
          <tr style={{ backgroundColor: '#f9f9f9' }}>
            <th style={cellStyle}>Станція</th>
            <th style={cellStyle}>Копір</th>
            <th style={cellStyle}>Станція</th>
            <th style={cellStyle}>Копір</th>
          </tr>
        </thead>
        <tbody>
          {formats.map(([format, modules]) => (
            <tr key={format}>
              <td style={{ ...cellStyle, fontWeight: 'bold' }}>{format}</td>
              <td style={cellStyle}>{modules.module1?.station || '—'}</td>
              <td style={cellStyle}>{modules.module1?.copier || '—'}</td>
              <td style={cellStyle}>{modules.module2?.station || '—'}</td>
              <td style={cellStyle}>{modules.module2?.copier || '—'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
