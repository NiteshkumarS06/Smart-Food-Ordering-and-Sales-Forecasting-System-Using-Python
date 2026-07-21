document.addEventListener('DOMContentLoaded', () => {

    const tables = document.querySelectorAll('.dining-table');
    const bookingForm = document.getElementById('bookingForm');
    const selectionSummary = document.getElementById('selectionSummary');
    const confirmBtn = document.getElementById('confirmBtn');
    const successModal = document.getElementById('successModal');

    let selectedTable = null;

    // =========================
    // LOAD RESERVED TABLES (API)
    // =========================
    async function loadReservedTables() {

        const date = document.getElementById('date').value;
        const time = document.getElementById('time').value;

        if (!date || !time) return;

        try {
            const res = await fetch(`http://127.0.0.1:5000/api/reserved-tables?date=${date}&time=${time}`);
            const data = await res.json();

            console.log("Reserved Tables:", data);

            // Reset all tables
            tables.forEach(t => {
                t.classList.remove('reserved');
            });

            // Apply reserved
            data.reserved_tables.forEach(id => {
                const table = document.querySelector(`.t-${id}`);
                if (table) table.classList.add('reserved');
            });

        } catch (err) {
            console.error("Error loading reserved tables", err);
        }
    }

    // =========================
    // TABLE CLICK HANDLER
    // =========================
    tables.forEach(table => {
        table.addEventListener('click', () => {

            // ❌ block reserved tables
            if (table.classList.contains('reserved')) {
                alert("This table is already booked for selected time");
                return;
            }

            // Deselect previous
            if (selectedTable) {
                selectedTable.classList.remove('selected');
            }

            // Toggle selection
            if (selectedTable === table) {
                selectedTable = null;
                updateSummary(null);
            } else {
                table.classList.add('selected');
                selectedTable = table;
                updateSummary(table);
            }

            validateForm();
        });
    });

    // =========================
    // UPDATE SUMMARY
    // =========================
    function updateSummary(table) {
        if (table) {
            const tableId = table.getAttribute('data-table');
            const seats = table.getAttribute('data-seats');

            selectionSummary.innerHTML = `
                <p><strong>Selected Table:</strong> T${tableId}</p>
                <p><strong>Capacity:</strong> ${seats} Seats</p>
                <p style="color: #4cd137;">✓ Ready to reserve</p>
            `;
        } else {
            selectionSummary.innerHTML = `<p>No table selected</p>`;
        }
    }

    // =========================
    // VALIDATION
    // =========================
    function validateForm() {
        const isTableSelected = selectedTable !== null;
        const isFormValid = bookingForm.checkValidity();
        confirmBtn.disabled = !(isTableSelected && isFormValid);
    }

    // =========================
    // DATE/TIME CHANGE → LOAD TABLES
    // =========================
    document.getElementById('date').addEventListener('change', loadReservedTables);
    document.getElementById('time').addEventListener('change', loadReservedTables);

    // =========================
    // FORM SUBMIT (API)
    // =========================
    bookingForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        if (!selectedTable) {
            alert("Please select a table");
            return;
        }

        confirmBtn.innerHTML = 'Processing...';
        confirmBtn.disabled = true;

        const tableId = selectedTable.getAttribute('data-table');

        const bookingData = {
            table_id: parseInt(tableId),
            date: document.getElementById('date').value,
            time: document.getElementById('time').value,
            guest: parseInt(document.getElementById('guests').value)
        };

        try {
            const res = await fetch("http://127.0.0.1:5000/api/book-table", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(bookingData)
            });

            const data = await res.json();

            console.log("Booking Response:", data);

            if (res.ok) {
                successModal.style.display = 'flex';

                // 🔥 refresh reserved tables immediately
                loadReservedTables();

            } else {
                alert(data.message);
            }

        } catch (err) {
            console.error("Booking Error:", err);
            alert("Server error");
        }

        confirmBtn.innerHTML = 'Confirm Booking';
        confirmBtn.disabled = false;
    });

    // =========================
    // FULLSCREEN
    // =========================
    const fullscreenBtn = document.getElementById('fullscreenBtn');
    const floorPlanWrapper = document.querySelector('.floor-plan-wrapper');

    if (fullscreenBtn && floorPlanWrapper) {
        fullscreenBtn.addEventListener('click', () => {
            if (!document.fullscreenElement) {
                floorPlanWrapper.requestFullscreen();
            } else {
                document.exitFullscreen();
            }
        });
    }

    const exitFullscreenBtn = document.getElementById('exitFullscreenBtn');
    if (exitFullscreenBtn) {
        exitFullscreenBtn.addEventListener('click', () => {
            if (document.fullscreenElement) {
                document.exitFullscreen();
            }
        });
    }

    // =========================
    // INITIAL LOAD
    // =========================
    loadReservedTables();

});

// =========================
// CLOSE MODAL
// =========================
function closeModal() {
    document.getElementById('successModal').style.display = 'none';
    window.location.href = '../Home Page/index.html';
}