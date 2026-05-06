document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('expense-form');
    const tableBody = document.getElementById('table-body');
    const totalDisplay = document.getElementById('total-val');

    // Local Storage-il irunthu data-vai edukka
    let expenses = JSON.parse(localStorage.getItem('my_expenses')) || [];

    // UI-ai update seiyum function
    function renderUI() {
        tableBody.innerHTML = '';
        let total = 0;

        expenses.forEach((item, index) => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${item.description}</td>
                <td>${item.amount.toFixed(2)}</td>
                <td>${item.category}</td>
                <td><button class="delete-btn" onclick="removeExp(${index})">X</button></td>
            `;
            tableBody.appendChild(row);
            total += item.amount;
        });

        totalDisplay.textContent = total.toFixed(2);
    }

    // Form submit aagumpothu
    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const newExp = {
            description: document.getElementById('desc').value,
            amount: parseFloat(document.getElementById('amt').value),
            category: document.getElementById('cat').value,
            date: document.getElementById('dt').value
        };

        expenses.push(newExp);
        localStorage.setItem('my_expenses', JSON.stringify(expenses));
        
        form.reset();
        renderUI();
    });

    // Delete seiyum function (Global window object-il saerkkapadugirathu)
    window.removeExp = (index) => {
        expenses.splice(index, 1);
        localStorage.setItem('my_expenses', JSON.stringify(expenses));
        renderUI();
    };

    // First time load aagumpothu
    renderUI();
});