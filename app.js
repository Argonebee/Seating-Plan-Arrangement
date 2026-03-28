// ===== State =====
const state = {
    departments: [], // { id, deptName, semester, subjectName, subjectCode, studentCount, rollPrefix, rollStart }
    classrooms: [],  // { id, roomName, rows, cols }
    nextDeptId: 1,
    nextRoomId: 1,
};

// ===== DOM References =====
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

// Step sections
const step1 = $('#step1');
const step2 = $('#step2');
const step3 = $('#step3');

// Step 1 inputs
const deptNameInput = $('#deptName');
const semesterInput = $('#semester');
const subjectNameInput = $('#subjectName');
const subjectCodeInput = $('#subjectCode');
const studentCountInput = $('#studentCount');
const rollPrefixInput = $('#rollPrefix');
const rollStartInput = $('#rollStart');
const addDeptBtn = $('#addDeptBtn');
const deptEntries = $('#deptEntries');
const toStep2Btn = $('#toStep2');

// Step 2 inputs
const roomNameInput = $('#roomName');
const roomRowsInput = $('#roomRows');
const roomColsInput = $('#roomCols');
const addRoomBtn = $('#addRoomBtn');
const roomEntries = $('#roomEntries');
const capacitySummary = $('#capacitySummary');
const totalStudentsEl = $('#totalStudents');
const totalSeatsEl = $('#totalSeats');
const statusTextEl = $('#statusText');
const generateBtn = $('#generateBtn');
const backToStep1Btn = $('#backToStep1');

// Step 3
const seatingOutput = $('#seatingOutput');
const printBtn = $('#printBtn');
const backToStep2Btn = $('#backToStep2');

// ===== Navigation =====
function showStep(stepNum) {
    [step1, step2, step3].forEach((s) => s.classList.remove('active'));
    $$('.step').forEach((s) => {
        const sn = parseInt(s.dataset.step);
        s.classList.remove('active', 'completed');
        if (sn < stepNum) s.classList.add('completed');
        if (sn === stepNum) s.classList.add('active');
    });
    $$('.step-line').forEach((line, i) => {
        line.classList.toggle('active', i < stepNum - 1);
    });
    const sections = [step1, step2, step3];
    sections[stepNum - 1].classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

toStep2Btn.addEventListener('click', () => showStep(2));
backToStep1Btn.addEventListener('click', () => showStep(1));
backToStep2Btn.addEventListener('click', () => showStep(2));

// ===== Step 1: Add Department/Subject Group =====
addDeptBtn.addEventListener('click', () => {
    const deptName = deptNameInput.value.trim();
    const semester = semesterInput.value;
    const subjectName = subjectNameInput.value.trim();
    const subjectCode = subjectCodeInput.value.trim();
    const studentCount = parseInt(studentCountInput.value);
    const rollPrefix = rollPrefixInput.value.trim();
    const rollStart = parseInt(rollStartInput.value);

    if (!deptName || !semester || !subjectName || !subjectCode || !studentCount || !rollPrefix || isNaN(rollStart)) {
        alert('Please fill in all fields.');
        return;
    }

    if (studentCount < 1) {
        alert('Student count must be at least 1.');
        return;
    }

    const entry = {
        id: state.nextDeptId++,
        deptName,
        semester,
        subjectName,
        subjectCode,
        studentCount,
        rollPrefix,
        rollStart,
    };

    state.departments.push(entry);
    renderDeptEntries();
    clearDeptInputs();
    updateStep1Navigation();
});

function clearDeptInputs() {
    deptNameInput.value = '';
    semesterInput.value = '';
    subjectNameInput.value = '';
    subjectCodeInput.value = '';
    studentCountInput.value = '';
    rollPrefixInput.value = '';
    rollStartInput.value = '';
    deptNameInput.focus();
}

function renderDeptEntries() {
    if (state.departments.length === 0) {
        deptEntries.innerHTML = '<p class="empty-message">No subject groups added yet.</p>';
        return;
    }

    deptEntries.innerHTML = state.departments
        .map(
            (d) => `
        <div class="entry-card">
            <div class="entry-info">
                <span class="entry-tag tag-dept">${escapeHtml(d.deptName)}</span>
                <span class="entry-tag tag-sem">Sem ${escapeHtml(d.semester)}</span>
                <span class="entry-tag tag-subject">${escapeHtml(d.subjectCode)} - ${escapeHtml(d.subjectName)}</span>
                <span class="entry-tag tag-students">${d.studentCount} students (${escapeHtml(d.rollPrefix)}${d.rollStart}–${escapeHtml(d.rollPrefix)}${d.rollStart + d.studentCount - 1})</span>
            </div>
            <button class="btn btn-danger" onclick="removeDept(${d.id})">Remove</button>
        </div>
    `
        )
        .join('');
}

function removeDept(id) {
    state.departments = state.departments.filter((d) => d.id !== id);
    renderDeptEntries();
    updateStep1Navigation();
}

function updateStep1Navigation() {
    toStep2Btn.disabled = state.departments.length === 0;
}

// ===== Step 2: Add Classroom =====
addRoomBtn.addEventListener('click', () => {
    const roomName = roomNameInput.value.trim();
    const rows = parseInt(roomRowsInput.value);
    const cols = parseInt(roomColsInput.value);

    if (!roomName || !rows || !cols) {
        alert('Please fill in all classroom fields.');
        return;
    }

    if (rows < 1 || cols < 1) {
        alert('Rows and columns must be at least 1.');
        return;
    }

    const entry = {
        id: state.nextRoomId++,
        roomName,
        rows,
        cols,
    };

    state.classrooms.push(entry);
    renderRoomEntries();
    clearRoomInputs();
    updateCapacitySummary();
});

function clearRoomInputs() {
    roomNameInput.value = '';
    roomRowsInput.value = '';
    roomColsInput.value = '';
    roomNameInput.focus();
}

function renderRoomEntries() {
    if (state.classrooms.length === 0) {
        roomEntries.innerHTML = '<p class="empty-message">No classrooms added yet.</p>';
        return;
    }

    roomEntries.innerHTML = state.classrooms
        .map(
            (r) => `
        <div class="entry-card">
            <div class="entry-info">
                <span class="entry-tag tag-room">${escapeHtml(r.roomName)}</span>
                <span class="entry-tag tag-seats">${r.rows} × ${r.cols} = ${r.rows * r.cols} seats</span>
            </div>
            <button class="btn btn-danger" onclick="removeRoom(${r.id})">Remove</button>
        </div>
    `
        )
        .join('');
}

function removeRoom(id) {
    state.classrooms = state.classrooms.filter((r) => r.id !== id);
    renderRoomEntries();
    updateCapacitySummary();
}

function updateCapacitySummary() {
    const totalStudents = state.departments.reduce((sum, d) => sum + d.studentCount, 0);
    const totalSeats = state.classrooms.reduce((sum, r) => sum + r.rows * r.cols, 0);

    if (state.classrooms.length > 0) {
        capacitySummary.style.display = 'flex';
        totalStudentsEl.textContent = totalStudents;
        totalSeatsEl.textContent = totalSeats;

        if (totalSeats >= totalStudents) {
            statusTextEl.textContent = '✓ Sufficient seats available';
            statusTextEl.className = 'summary-value status-ok';
        } else {
            statusTextEl.textContent = `✗ Need ${totalStudents - totalSeats} more seats`;
            statusTextEl.className = 'summary-value status-error';
        }

        generateBtn.disabled = totalSeats < totalStudents || state.departments.length < 2;
    } else {
        capacitySummary.style.display = 'none';
        generateBtn.disabled = true;
    }
}

// ===== Step 3: Generate Seating Plan =====
generateBtn.addEventListener('click', () => {
    const plan = generateSeatingPlan();
    if (plan) {
        renderSeatingPlan(plan);
        showStep(3);
    }
});

printBtn.addEventListener('click', () => {
    window.print();
});

/**
 * Core algorithm: Assigns students to seats such that no two horizontally
 * adjacent students (left/right) share the same subject.
 * Vertically adjacent students (front/back) MAY have the same subject.
 *
 * Strategy: Fill each column with students from the same subject, then
 * alternate subjects across columns so horizontal neighbors always differ.
 */
function generateSeatingPlan() {
    // Build student list per subject
    const subjectGroups = state.departments.map((dept) => {
        const students = [];
        for (let i = 0; i < dept.studentCount; i++) {
            students.push({
                rollNumber: `${dept.rollPrefix}${dept.rollStart + i}`,
                subjectCode: dept.subjectCode,
                subjectName: dept.subjectName,
                deptName: dept.deptName,
                semester: dept.semester,
            });
        }
        return {
            subjectCode: dept.subjectCode,
            subjectName: dept.subjectName,
            deptName: dept.deptName,
            semester: dept.semester,
            students,
        };
    });

    // Build a flat queue of students grouped by subject, filling columns
    // with the same subject. Each column holds `rows` seats, so we take
    // up to `rows` students from one subject before moving to the next.
    const queues = subjectGroups.map((g) => [...g.students]);

    // Assign students to rooms, filling column-by-column
    const roomPlans = [];
    let queueIdx = 0; // which subject queue we're pulling from

    for (const room of state.classrooms) {
        // Initialize empty grid
        const grid = Array.from({ length: room.rows }, () => Array(room.cols).fill(null));
        const subjectsInRoom = new Map();

        for (let c = 0; c < room.cols; c++) {
            // Find the next subject queue that has students
            let startQueueIdx = queueIdx;
            let tried = 0;
            while (tried < queues.length && queues[queueIdx].length === 0) {
                queueIdx = (queueIdx + 1) % queues.length;
                tried++;
            }
            if (tried >= queues.length) break; // all queues empty

            // Determine which subject is in the previous column to avoid reuse
            let prevColSubject = null;
            if (c > 0 && grid[0][c - 1]) {
                prevColSubject = grid[0][c - 1].subjectCode;
            }

            // If current queue has the same subject as the previous column,
            // try the next queue
            if (prevColSubject && queues[queueIdx].length > 0 &&
                queues[queueIdx][0].subjectCode === prevColSubject) {
                let altIdx = (queueIdx + 1) % queues.length;
                let found = false;
                for (let t = 0; t < queues.length - 1; t++) {
                    if (queues[altIdx].length > 0 &&
                        queues[altIdx][0].subjectCode !== prevColSubject) {
                        queueIdx = altIdx;
                        found = true;
                        break;
                    }
                    altIdx = (altIdx + 1) % queues.length;
                }
                // If no alternative found, continue with current (will cause conflict)
            }

            // Fill this column from the current queue
            for (let r = 0; r < room.rows; r++) {
                if (queues[queueIdx].length === 0) {
                    // Current subject exhausted mid-column, pick next subject
                    let nextIdx = (queueIdx + 1) % queues.length;
                    let found = false;
                    for (let t = 0; t < queues.length; t++) {
                        if (queues[nextIdx].length > 0) {
                            queueIdx = nextIdx;
                            found = true;
                            break;
                        }
                        nextIdx = (nextIdx + 1) % queues.length;
                    }
                    if (!found) break;
                }

                const student = queues[queueIdx].shift();
                grid[r][c] = student;
                subjectsInRoom.set(
                    student.subjectCode,
                    (subjectsInRoom.get(student.subjectCode) || 0) + 1
                );
            }

            // Advance to the next subject queue for the next column
            queueIdx = (queueIdx + 1) % queues.length;
        }

        roomPlans.push({
            roomName: room.roomName,
            rows: room.rows,
            cols: room.cols,
            grid,
            subjectsInRoom,
        });
    }

    // Validate: check adjacency conflicts and try to fix via local swaps
    for (const plan of roomPlans) {
        resolveConflicts(plan);
    }

    return roomPlans;
}

/**
 * Checks for horizontal adjacency conflicts (same subject left/right)
 * and attempts to resolve them by swapping seats within the room.
 */
function resolveConflicts(plan) {
    const { grid, rows, cols } = plan;
    const maxIterations = rows * cols * 10;
    let iteration = 0;

    while (iteration < maxIterations) {
        const conflict = findConflict(grid, rows, cols);
        if (!conflict) break; // No conflicts found

        const [r1, c1, r2, c2] = conflict;
        // Try to swap the student at (r1, c1) with a non-conflicting seat
        let resolved = false;

        for (let r = 0; r < rows && !resolved; r++) {
            for (let c = 0; c < cols && !resolved; c++) {
                if (r === r1 && c === c1) continue;
                if (r === r2 && c === c2) continue;
                if (!grid[r][c]) continue;

                // Check if swapping (r1,c1) with (r,c) resolves without new conflicts
                if (canSwap(grid, rows, cols, r1, c1, r, c)) {
                    const temp = grid[r1][c1];
                    grid[r1][c1] = grid[r][c];
                    grid[r][c] = temp;
                    resolved = true;
                }
            }
        }

        iteration++;
        if (!resolved) break; // Can't resolve this conflict
    }
}

function findConflict(grid, rows, cols) {
    // Only check horizontal neighbors (left/right)
    const directions = [
        [0, 1],   // right
        [0, -1],  // left
    ];

    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            if (!grid[r][c]) continue;
            for (const [dr, dc] of directions) {
                const nr = r + dr;
                const nc = c + dc;
                if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && grid[nr][nc]) {
                    if (grid[r][c].subjectCode === grid[nr][nc].subjectCode) {
                        return [r, c, nr, nc];
                    }
                }
            }
        }
    }
    return null;
}

function canSwap(grid, rows, cols, r1, c1, r2, c2) {
    const a = grid[r1][c1];
    const b = grid[r2][c2];
    if (!a || !b) return false;
    if (a.subjectCode === b.subjectCode) return false;

    // Simulate the swap and check neighbors of both positions
    // Temporarily swap
    grid[r1][c1] = b;
    grid[r2][c2] = a;

    const ok = !hasLocalConflict(grid, rows, cols, r1, c1) &&
               !hasLocalConflict(grid, rows, cols, r2, c2);

    // Swap back
    grid[r1][c1] = a;
    grid[r2][c2] = b;

    return ok;
}

function hasLocalConflict(grid, rows, cols, r, c) {
    if (!grid[r][c]) return false;
    // Only check horizontal neighbors (left/right)
    const directions = [
        [0, 1],
        [0, -1],
    ];
    for (const [dr, dc] of directions) {
        const nr = r + dr;
        const nc = c + dc;
        if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && grid[nr][nc]) {
            if (grid[r][c].subjectCode === grid[nr][nc].subjectCode) {
                return true;
            }
        }
    }
    return false;
}

// ===== Render Seating Plan =====
function renderSeatingPlan(plan) {
    if (!Array.isArray(plan) || plan.length === 0) {
        seatingOutput.innerHTML = '<p class="empty-message">No seating plan generated.</p>';
        return;
    }

    // Keep subject colors consistent across all rooms.
    const allSubjectCodes = [...new Set(state.departments.map((d) => d.subjectCode))];
    const subjectColorClass = new Map();
    allSubjectCodes.forEach((code, i) => {
        subjectColorClass.set(code, `subj-color-${i % 12}`);
    });

    const getRowLabel = (rowIndex) => {
        // A, B, C ... Z, AA, AB ... style labels.
        let n = rowIndex;
        let label = '';
        do {
            label = String.fromCharCode(65 + (n % 26)) + label;
            n = Math.floor(n / 26) - 1;
        } while (n >= 0);
        return label;
    };

    seatingOutput.innerHTML = plan
        .map((roomPlan) => {
            const { roomName, rows, cols, grid, subjectsInRoom } = roomPlan;
            const occupied = Array.from({ length: rows }, (_, r) =>
                Array.from({ length: cols }, (_, c) => (grid[r] && grid[r][c] ? 1 : 0)).reduce((a, b) => a + b, 0)
            ).reduce((a, b) => a + b, 0);
            const capacity = rows * cols;

            const legendItems = Array.from(subjectsInRoom.entries())
                .sort((a, b) => a[0].localeCompare(b[0]))
                .map(([subjectCode, count]) => {
                    const colorClass = subjectColorClass.get(subjectCode) || 'subj-color-0';
                    return `
                        <div class="legend-item">
                            <span class="legend-color ${colorClass}"></span>
                            <span>${escapeHtml(subjectCode)} (${count})</span>
                        </div>
                    `;
                })
                .join('');

            const subjectSummaryRows = Array.from(subjectsInRoom.entries())
                .sort((a, b) => a[0].localeCompare(b[0]))
                .map(([subjectCode, count]) => {
                    const dept = state.departments.find((d) => d.subjectCode === subjectCode);
                    return `
                        <tr>
                            <td>${escapeHtml(subjectCode)}</td>
                            <td>${escapeHtml(dept ? dept.subjectName : '-')}</td>
                            <td>${escapeHtml(dept ? dept.deptName : '-')}</td>
                            <td>${escapeHtml(dept ? `Sem ${dept.semester}` : '-')}</td>
                            <td>${count}</td>
                        </tr>
                    `;
                })
                .join('');

            const columnHeaders = Array.from({ length: cols }, (_, c) => `<th>Col ${c + 1}</th>`).join('');

            const seatRows = Array.from({ length: rows }, (_, r) => {
                const cells = Array.from({ length: cols }, (_, c) => {
                    const student = grid[r] ? grid[r][c] : null;
                    if (!student) {
                        return `
                            <td>
                                <div class="seat-empty">Empty</div>
                            </td>
                        `;
                    }

                    const colorClass = subjectColorClass.get(student.subjectCode) || 'subj-color-0';
                    return `
                        <td>
                            <div class="seat ${colorClass}">
                                <div class="seat-roll">${escapeHtml(student.rollNumber)}</div>
                                <div class="seat-subject">${escapeHtml(student.subjectCode)}</div>
                            </div>
                        </td>
                    `;
                }).join('');

                return `
                    <tr>
                        <td class="row-label">${getRowLabel(r)}</td>
                        ${cells}
                    </tr>
                `;
            }).join('');

            return `
                <article class="room-plan">
                    <div class="room-header">
                        <h3>${escapeHtml(roomName)}</h3>
                        <span>${occupied}/${capacity} occupied (${rows} x ${cols})</span>
                    </div>

                    <div class="room-legend">
                        ${legendItems || '<span class="empty-message">No subjects assigned</span>'}
                    </div>

                    <div class="seating-grid">
                        <table>
                            <thead>
                                <tr>
                                    <th></th>
                                    ${columnHeaders}
                                </tr>
                            </thead>
                            <tbody>
                                ${seatRows}
                            </tbody>
                        </table>
                    </div>

                    <div class="room-summary">
                        <table>
                            <thead>
                                <tr>
                                    <th>Subject Code</th>
                                    <th>Subject</th>
                                    <th>Department</th>
                                    <th>Semester</th>
                                    <th>Students</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${subjectSummaryRows || '<tr><td colspan="5">No assigned students</td></tr>'}
                            </tbody>
                        </table>
                    </div>
                </article>
            `;
        })
        .join('');
}

// ===== Utility: HTML escaping to prevent XSS =====
function escapeHtml(str) {
    if (str == null) return '';
    const text = String(str);
    const div = document.createElement('div');
    div.appendChild(document.createTextNode(text));
    return div.innerHTML;
}
