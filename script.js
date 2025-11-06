// Sample initial data (if localStorage is empty)
const initialData = [
    { id: 1, name: 'Alice Johnson', hours: 15.5 },
    { id: 2, name: 'Bob Smith', hours: 8.2 },
    { id: 3, name: 'Carol Lee', hours: 22.0 }
];

// Load data from localStorage (or use initial if empty)
function loadData() {
    const stored = localStorage.getItem('pilots');
    return stored ? JSON.parse(stored) : initialData;
}

// Save data to localStorage
function saveData(data) {
    localStorage.setItem('pilots', JSON.stringify(data));
}

// Generate unique ID
function generateId() {
    return Date.now();
}

// Render table: Sort by hours ascending, populate tbody
function renderTable() {
    const data = loadData();
    const sortedData = [...data].sort((a, b) => a.hours - b.hours);
    const tbody = document.getElementById('pilotsBody');
    tbody.innerHTML = '';
    sortedData.forEach(pilot => {
        const row = tbody.insertRow();
        row.innerHTML = `
            <td>${pilot.name}</td>
            <td>${pilot.hours}</td>
            <td>
                <button class="edit-btn" onclick="editPilot(${pilot.id})">Edit</button>
                <button class="delete-btn" onclick="deletePilot(${pilot.id})">Delete</button>
            </td>
        `;
    });
}

// Add new pilot
document.getElementById('addForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const data = loadData();
    const newPilot = {
        id: generateId(),
        name: document.getElementById('pilotName').value,
        hours: parseFloat(document.getElementById('pilotHours').value)
    };
    data.push(newPilot);
    saveData(data);
    renderTable();
    this.reset(); // Clear form
});

// Edit pilot: Show form with pre-filled data
function editPilot(id) {
    const data = loadData();
    const pilot = data.find(p => p.id === id);
    if (pilot) {
        document.getElementById('editId').value = pilot.id;
        document.getElementById('editName').value = pilot.name;
        document.getElementById('editHours').value = pilot.hours;
        document.getElementById('editForm').classList.remove('hidden');
        document.getElementById('addForm').classList.add('hidden'); // Hide add form during edit
    }
}

// Update pilot
document.getElementById('editForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const id = parseInt(document.getElementById('editId').value);
    const data = loadData();
    const index = data.findIndex(p => p.id === id);
    if (index !== -1) {
        data[index] = {
            id: id,
            name: document.getElementById('editName').value,
            hours: parseFloat(document.getElementById('editHours').value)
        };
        saveData(data);
        renderTable();
        this.reset();
        this.classList.add('hidden');
        document.getElementById('addForm').classList.remove('hidden'); // Show add form
    }
});

// Cancel edit
document.getElementById('cancelEdit').addEventListener('click', function() {
    document.getElementById('editForm').classList.add('hidden');
    document.getElementById('addForm').classList.remove('hidden');
    document.getElementById('editForm').reset();
});

// Delete pilot
function deletePilot(id) {
    if (confirm('Delete this pilot?')) {
        const data = loadData();
        const newData = data.filter(p => p.id !== id);
        saveData(newData);
        renderTable();
    }
}

// Initial render
renderTable();