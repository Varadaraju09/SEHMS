/**
 * Export an array of objects to a CSV file download.
 * Usage: exportToCSV(registrations, 'event-registrations.csv')
 */
export const exportToCSV = (data, filename = 'export.csv', columns = null) => {
  if (!data || !data.length) {
    alert('No data to export');
    return;
  }

  const keys = columns || Object.keys(data[0]);

  const escape = (val) => {
    if (val === null || val === undefined) return '';
    const str = String(val);
    if (str.includes(',') || str.includes('"') || str.includes('\n')) {
      return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
  };

  const header = keys.join(',');
  const rows = data.map(row => keys.map(k => escape(row[k])).join(','));
  const csv = [header, ...rows].join('\n');

  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

/**
 * Export registrations in a nicely formatted CSV.
 */
export const exportRegistrations = (registrations, eventTitle) => {
  const formatted = registrations.map((r, i) => ({
    '#': i + 1,
    Name: r.name,
    Email: r.email,
    'Student ID': r.student_id || '',
    Department: r.department || '',
    'Year of Study': r.year_of_study || '',
    Phone: r.phone || '',
    'Team Name': r.team_name || '',
    Status: r.registration_status,
    'Payment Status': r.payment_status,
    'Checked In': r.check_in_status ? 'Yes' : 'No',
    'Check-In Time': r.check_in_time || '',
    'Registered At': r.registered_at ? new Date(r.registered_at).toLocaleString() : '',
  }));

  const safeName = eventTitle?.replace(/[^a-z0-9]/gi, '-').toLowerCase() || 'event';
  exportToCSV(formatted, `${safeName}-registrations.csv`);
};
