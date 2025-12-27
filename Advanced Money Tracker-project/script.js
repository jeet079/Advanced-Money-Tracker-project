// State Management
let transactions = [];
let categories = [
    { name: 'Salary', type: 'income' },
    { name: 'Food', type: 'expense' },
    { name: 'Transport', type: 'expense' }
];

document.addEventListener('DOMContentLoaded', () => {
    setupEventListeners();
    renderCategories();
});

function setupEventListeners() {
    // --- CORE REQUIREMENT: Fetch News ---
    const newsBtn = document.getElementById('fetch-news-btn');
    if(newsBtn) {
        newsBtn.addEventListener('click', fetchAndUpdateNews);
    }

    // Tab Switching
    document.querySelectorAll('.tab').forEach(tab => {
        tab.addEventListener('click', () => {
            document.querySelectorAll('.tab, .tab-content').forEach(el => el.classList.remove('active'));
            tab.classList.add('active');
            document.getElementById(tab.dataset.tab).classList.add('active');
        });
    });

    // Transaction Form
    const addBtn = document.getElementById('add-btn');
    if(addBtn) {
        addBtn.addEventListener('click', handleAddTransaction);
    }

    // Modal Controls
    document.querySelectorAll('.close-modal-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.getElementById('editModal').style.display = 'none';
        });
    });
}

// --- MANDATORY FETCH FUNCTION ---
async function fetchAndUpdateNews() {
    const titleEl = document.getElementById('news-title');
    const bodyEl = document.getElementById('news-body');
    
    // Loading state
    titleEl.textContent = 'Fetching updates...';
    bodyEl.style.opacity = '0.5';

    try {
        // 1. Fetch Request
        const response = await fetch('https://jsonplaceholder.typicode.com/posts/1');
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        // 2. Parse JSON
        const data = await response.json();

        // 3. Update DOM
        titleEl.textContent = data.title;
        bodyEl.textContent = data.body;
        bodyEl.style.opacity = '1';

        // Optional: Show toast
        showToast('Latest financial news loaded');

    } catch (error) {
        console.error('Fetch error:', error);
        titleEl.textContent = 'Error loading news';
        bodyEl.textContent = 'Please check your internet connection and try again.';
        bodyEl.style.opacity = '1';
    }
}

// --- Mock Application Logic for UI Stability ---

function handleAddTransaction(e) {
    e.preventDefault();
    const amount = document.getElementById('amount').value;
    if(!amount) return alert('Please enter an amount');
    
    // Simulation of adding data
    const transaction = {
        id: Date.now(),
        amount: parseFloat(amount),
        type: document.getElementById('type').value,
        category: document.getElementById('category').value,
        date: document.getElementById('date').value || new Date().toISOString().split('T')[0]
    };
    
    transactions.push(transaction);
    renderTransactions();
    showToast('Transaction added successfully');
    document.getElementById('transaction-form').reset();
}

function renderTransactions() {
    const list = document.getElementById('moneyList');
    const emptyState = document.getElementById('emptyState');
    
    list.innerHTML = '';
    
    if(transactions.length === 0) {
        emptyState.classList.remove('hidden');
    } else {
        emptyState.classList.add('hidden');
        transactions.forEach(t => {
            const li = document.createElement('li');
            li.className = 'card';
            li.style.marginBottom = '1rem';
            li.style.display = 'flex';
            li.style.justifyContent = 'space-between';
            li.innerHTML = `
                <div>
                    <strong>${t.category}</strong> <br>
                    <small>${t.date}</small>
                </div>
                <div style="color: ${t.type === 'income' ? 'var(--success)' : 'var(--danger)'}">
                    ${t.type === 'income' ? '+' : '-'} ₹${t.amount.toFixed(2)}
                </div>
            `;
            list.appendChild(li);
        });
    }
    updateSummary();
}

function updateSummary() {
    const income = transactions.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0);
    const expense = transactions.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0);
    
    document.getElementById('total-income').textContent = `₹${income.toFixed(2)}`;
    document.getElementById('total-expense').textContent = `₹${expense.toFixed(2)}`;
    document.getElementById('total-balance').textContent = `₹${(income - expense).toFixed(2)}`;
}

function renderCategories() {
    // Basic skeleton for category rendering
    const container = document.getElementById('custom-categories-list');
    if(container) {
        container.innerHTML = categories.map(c => 
            `<div style="background:white; padding:1rem; border-radius:8px; box-shadow:0 2px 4px rgba(0,0,0,0.1); border-left: 4px solid ${c.type==='income'?'var(--success)':'var(--danger)'}">${c.name}</div>`
        ).join('');
    }
}

function showToast(msg) {
    const toast = document.getElementById('toast');
    const msgEl = document.getElementById('toast-message');
    msgEl.textContent = msg;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3000);
}