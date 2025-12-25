const currencies = [
  { id: 1, name: "US Dollar", price: "12010.43", diff: "14.29", date: "23.12.2025" },
  { id: 2, name: "Euro", price: "14088.23", diff: "37.15", date: "23.12.2025" },
  { id: 3, name: "	Russian Ruble", price: "151.25", diff: "2.71", date: "23.12.2025" },
  { id: 4, name: "Pound Sterling", price: "16124.00", diff: "70.77", date: "23.12.2025" },
  { id: 5, name: "Japan Yen", price: "76.28", diff: "-0.03", date: "23.12.2025" },
  { id: 6, name: "Azerbaijan Manat", price: "7064.96", diff: "8.41", date: "23.12.2025" },
  { id: 7, name: "Azerbaijan Manat", price: "0.2", diff: "0.2", date: "23.12.2025" },
  { id: 8, name: "Bulgarian Lev", price: "7197.48", diff: "14.16", date: "23.12.2025" },
  { id: 9, name: "Bahraini Dinar", price: "31857.90", diff: "37.9", date: "23.12.2025" },
  { id: 10, name: "Brunei Dollar", price: "9306.80", diff: "24.74", date: "23.12.2025" },
  { id: 11, name: "Brazilian Real", price: "2166.77", diff: "-5.66", date: "23.12.2025" },
  { id: 12, name: "Belarusian Ruble", price: "4133.12", diff: "58.9", date: "23.12.2025" },
  { id: 13, name: "Canadian Dollar", price: "8720.90", diff: "24.89", date: "23.12.2025" },
  { id: 14, name: "Swiss Franc", price: "15137.93", diff: "52.24", date: "23.12.2025" },
  { id: 15, name: "Yuan Renminbi", price: "1706.75", diff: "2.95", date: "23.12.2025" },
  { id: 16, name: "Cuban Peso", price: "500.43", diff: "0.59", date: "23.12.2025" },
  { id: 17, name: "Czech Koruna", price: "579.07", diff: "0.59", date: "23.12.2025" },
  { id: 18, name: "Danish Krone", price: "1902.68", diff: "16.41", date: "24.12.2025" },
  { id: 19, name: "Algerian Dinar", price: "92.89", diff: "0.34", date: "24.12.2025" },
  { id: 20, name: "Egyptian Pound", price: "253.73", diff: "0.56", date: "24.12.2025" },
  { id: 21, name: "AF Afghani", price: "182.22", diff: "0.96", date: "24.12.2025" },
  { id: 22, name: "Argentine Peso", price: "8.30", diff: "0.01", date: "24.12.2025" },
  { id: 23, name: "Georgian Lari", price: "4470.45", diff: "23.79", date: "24.12.2025" },
  { id: 24, name: "Hong Kong Dollar", price: "1549.60", diff: "5.72", date: "24.12.2025" },
  { id: 25, name: "Hungarian Forint", price: "36.34", diff: "-0.07", date: "24.12.2025" },
  { id: 26, name: "Rupiah", price: "7.19", diff: "0.03", date: "24.12.2025" },
  { id: 27, name: "New Israeli Sheqel", price: "3772.84", diff: "25.32", date: "24.12.2025" },
  { id: 28, name: "Indian Rupee", price: "134.42", diff: "0.45", date: "24.12.2025" },
  { id: 29, name: "Iraqi Dinar", price: "9.20", diff: "0.03", date: "24.12.2025" },
  { id: 30, name: "Iranian Rial", price: "2.87", diff: "0.01", date: "24.12.2025" },
  { id: 31, name: "Iceland Krona", price: "96.16", diff: "0.58", date: "24.12.2025" },
  { id: 32, name: "Jordanian Dinar", price: "16999.06", diff: "59.1", date: "24.12.2025" },
  { id: 33, name: "Australian Dollar", price: "8066.62", diff: "91.69", date: "24.12.2025" },
  { id: 34, name: "Kyrgyzstan Som", price: "137.78", diff: "0.48", date: "24.12.2025" },
  { id: 35, name: "Riel", price: "3.01", diff: "0.02", date: "24.12.2025" },
  { id: 36, name: "Korean Won", price: "8.14", diff: "0.03", date: "24.12.2025" },
  { id: 37, name: "Kuwaiti Dinar", price: "39245.62", diff: "187.31", date: "24.12.2025" },
  { id: 38, name: "Kazakhstan Tenge", price: "23.63", diff: "0.32", date: "24.12.2025" },
  { id: 39, name: "Lao Kip", price: "0.56", diff: "0.01", date: "24.12.2025" },
  { id: 40, name: "Lebanese Pound", price: "0.13", diff: "0", date: "24.12.2025" },
  { id: 41, name: "Libyan Dinar", price: "2227.17", diff: "13.84", date: "24.12.2025" },
  { id: 42, name: "Moroccan Dirham", price: "1322.41", diff: "12.5", date: "24.12.2025" },
  { id: 43, name: "Moldovan Leu", price: "716.12", diff: "6.7", date: "24.12.2025" },
  { id: 44, name: "Kyat", price: "5.74", diff: "0.02", date: "24.12.2025" },
  { id: 45, name: "Tugrik", price: "3.39", diff: "0.01", date: "24.12.2025" },
  { id: 46, name: "Mexican Peso", price: "671.67", diff: "4.3", date: "24.12.2025" },
  { id: 47, name: "Malaysian Ringgit", price: "2966.36", diff: "21.18", date: "24.12.2025" },
  { id: 48, name: "Norwegian Krone", price: "1196.09", diff: "10.85", date: "24.12.2025" },
  { id: 49, name: "New Zealand Dollar", price: "7037.36", diff: "91.73", date: "24.12.2025" },
  { id: 50, name: "Omani Rial", price: "31304.75", diff: "108.83", date: "24.12.2025" },
  { id: 51, name: "Philippine Peso", price: "204.90", diff: "0.56", date: "24.12.2025" },
  { id: 52, name: "Pakistan Rupee", price: "43.02", diff: "0.14", date: "24.12.2025" },
  { id: 53, name: "Polish Zloty", price: "3361.78", diff: "14.58", date: "24.12.2025" },
  { id: 54, name: "Qatari Rial", price: "3306.36", diff: "11.5", date: "24.12.2025" },
  { id: 55, name: "Romanian Leu", price: "2793.64", diff: "24.6", date: "24.12.2025" },
  { id: 56, name: "Serbian Dinar", price: "121.09", diff: "1.08", date: "24.12.2025" },
  { id: 57, name: "Armenian Dram", price: "31.59", diff: "0.11", date: "24.12.2025" },
  { id: 58, name: "Saudi Riyal", price: "3213.35", diff: "10.91", date: "24.12.2025" },
  { id: 59, name: "Sudanese Pound", price: "20.09", diff: "0.07", date: "24.12.2025" },
  { id: 60, name: "Swedish Krona", price: "1312.18", diff: "14.81", date: "24.12.2025" },
  { id: 61, name: "Singapore Dollar", price: "9379.25", diff: "72.45", date: "24.12.2025" },
  { id: 62, name: "Syrian Pound", price: "1.09", diff: "0", date: "24.12.2025" },
  { id: 63, name: "Baht", price: "387.29", diff: "2.09", date: "24.12.2025" },
  { id: 64, name: "Tajikistan Somoni", price: "1311.10", diff: "14.08", date: "24.12.2025" },
  { id: 65, name: "Turkmenistan Manat", price: "3444.01", diff: "11.97", date: "24.12.2025" },
  { id: 66, name: "Tunisian Dinar", price: "4174.98", diff: "43.85", date: "24.12.2025" },
  { id: 67, name: "Turkish Lira", price: "281.69", diff: "1.11", date: "24.12.2025" },
  { id: 68, name: "Ukrainian Hryvnia", price: "285.96", diff: "1.76", date: "24.12.2025" },
  { id: 69, name: "UAE Dirham", price: "3281.78", diff: "11.59", date: "24.12.2025" },
  { id: 70, name: "Uruguayan Peso", price: "308.56", diff: "2.13", date: "24.12.2025" },
  { id: 71, name: "Venezuelan Bolivar", price: "41.84", diff: "-0.3", date: "24.12.2025" },
  { id: 72, name: "Vietnamese Dong", price: "4.58", diff: "0.02", date: "24.12.2025" },
  { id: 73, name: "SDR", price: "16477.72", diff: "73.86", date: "24.12.2025" },
  { id: 74, name: "Yemeni Rial", price: "50.57", diff: "0.18", date: "24.12.2025" },
  { id: 75, name: "South African Rand", price: "723.13", diff: "4.1", date: "24.12.2025" }
];

function getDiffColor(diff) {
  const diffNum = parseFloat(diff);
  if (diffNum > 0) {
    return 'green';
  } else if (diffNum < 0) {
    return 'red';
  } else {
    return 'yellow';
  }
}

const container = document.createElement('div');
container.className = 'container';

const table = document.createElement('table');
table.className = 'table table-striped-columns';

const thead = document.createElement('thead');
thead.innerHTML = `
  <tr>
    <th scope="col">T/r</th>
    <th scope="col">Nomi</th>
    <th scope="col">Narxi</th>
    <th scope="col">Diff</th>
    <th scope="col">Date</th>
  </tr>
`;

const tbody = document.createElement('tbody');
currencies.forEach(currency => {
  const row = document.createElement('tr');
  const diffColor = getDiffColor(currency.diff);

  row.innerHTML = `
    <th scope="row">${currency.id}</th>
    <td>${currency.name}</td>
    <td>${currency.price}</td>
    <td style="color: ${diffColor}">${currency.diff}</td>
    <td>${currency.date}</td>
  `;
  tbody.appendChild(row);
});

table.appendChild(thead);
table.appendChild(tbody);
container.appendChild(table);
document.body.appendChild(container);