const form = document.getElementById('search-form');
const tableBody = document.querySelector('#results-table tbody');
const errorBox = document.getElementById('error');

async function fetchCountryByCapital(capital) {
    const url = `https://restcountries.com/v3.1/capital/${encodeURIComponent(capital)}`;
    const response = await fetch(url);
    if (!response.ok) {
        throw new Error('Nie znaleziono kraju dla podanej stolicy.');
    }
    return response.json();
}

function renderTableRows(countries) {
    tableBody.innerHTML = '';
    countries.forEach(country => {
        const row = document.createElement('tr');

        const nameCell = document.createElement('td');
        nameCell.textContent = country.name?.common ?? 'Brak danych';
        row.appendChild(nameCell);

        const capitalCell = document.createElement('td');
        const capitalList = country.capital?.join(', ');
        capitalCell.textContent = capitalList || 'Brak danych';
        row.appendChild(capitalCell);

        const populationCell = document.createElement('td');
        populationCell.textContent = country.population?.toLocaleString('pl-PL') ?? 'Brak danych';
        row.appendChild(populationCell);

        const regionCell = document.createElement('td');
        regionCell.textContent = country.region ?? 'Brak danych';
        row.appendChild(regionCell);

        tableBody.appendChild(row);
    });
}

form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const capital = event.target.capital.value.trim();
    if (!capital) {
        errorBox.textContent = 'Podaj nazwę stolicy.';
        tableBody.innerHTML = '';
        return;
    }

    errorBox.textContent = 'Trwa pobieranie danych...';
    try {
        const data = await fetchCountryByCapital(capital);
        if (!Array.isArray(data) || data.length === 0) {
            throw new Error('Nie znaleziono kraju dla podanej stolicy.');
        }
        renderTableRows(data);
        errorBox.textContent = '';
    } catch (err) {
        tableBody.innerHTML = '';
        errorBox.textContent = err.message || 'Wystąpił nieoczekiwany błąd.';
    }
});
