document.addEventListener('DOMContentLoaded', () => {
    let projects = [];
    let teamMembers = [];
    let currentFilter = 'all';
    let searchTerm = '';

    // Main elements
    const projectList = document.getElementById('project-list');
    const dashboard = document.getElementById('dashboard');
    const searchInput = document.getElementById('searchInput');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const teamMemberList = document.getElementById('team-member-list');

    // Project Modal
    const projectForm = document.getElementById('projectForm');
    const projectModalEl = document.getElementById('projectModal');
    const projectModal = new bootstrap.Modal(projectModalEl);

    // Task List Modal
    const taskModalEl = document.getElementById('taskModal');
    const taskModal = new bootstrap.Modal(taskModalEl);
    const taskModalBody = document.getElementById('taskModalBody');

    // Edit Task Modal
    const editTaskModalEl = document.getElementById('editTaskModal');
    const editTaskModal = new bootstrap.Modal(editTaskModalEl);
    const editTaskForm = document.getElementById('editTaskForm');


    // Fetch data from JSON file
    async function fetchData() {
        try {
            const response = await fetch('data.json');
            const data = await response.json();
            projects = data.projects;
            teamMembers = data.teamMembers;
            renderAll();
        } catch (error) {
            console.error('Error fetching data:', error);
            projectList.innerHTML = '<p class="text-danger">Could not load project data.</p>';
        }
    }

    function renderAll() {
        renderDashboard();
        renderProjects();
        renderTeamMembers();
        renderNotifications();
    }

    // Render Overdue Notifications
    function renderNotifications() {
        const notificationArea = document.getElementById('notification-area');
        notificationArea.innerHTML = ''; // Clear old notifications

        const overdueProjects = projects.filter(p => new Date(p.endDate) < new Date() && p.status !== 'completed');

        if (overdueProjects.length > 0) {
            const notification = `
                <div class="alert alert-danger alert-dismissible fade show" role="alert">
                    <strong>Attention:</strong> You have ${overdueProjects.length} overdue project(s).
                    <ul class="mb-0">
                        ${overdueProjects.map(p => `<li>${p.name} (Due: ${p.endDate})</li>`).join('')}
                    </ul>
                    <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
                </div>
            `;
            notificationArea.innerHTML = notification;
        }
    }

    // Render Team Members
    function renderTeamMembers() {
        teamMemberList.innerHTML = '';
        teamMembers.forEach(member => {
            const li = `<li class="list-group-item">${member.name}</li>`;
            teamMemberList.insertAdjacentHTML('beforeend', li);
        });
    }

    // Render Dashboard Summary
    function renderDashboard() {
        // Summary Cards
        const totalProjects = projects.length;
        const activeProjects = projects.filter(p => p.status === 'active').length;
        const completedProjects = projects.filter(p => p.status === 'completed').length;
        const pendingProjects = projects.filter(p => p.status === 'pending').length;

        dashboard.innerHTML = `
            <div class="col-md-3">
                <div class="card text-white bg-primary mb-3">
                    <div class="card-body">
                        <h5 class="card-title">${totalProjects}</h5>
                        <p class="card-text">Total Projects</p>
                    </div>
                </div>
            </div>
            <div class="col-md-3">
                <div class="card text-white bg-success mb-3">
                    <div class="card-body">
                        <h5 class="card-title">${activeProjects}</h5>
                        <p class="card-text">Active</p>
                    </div>
                </div>
            </div>
            <div class="col-md-3">
                <div class="card text-white bg-info mb-3">
                    <div class="card-body">
                        <h5 class="card-title">${completedProjects}</h5>
                        <p class="card-text">Completed</p>
                    </div>
                </div>
            </div>
            <div class="col-md-3">
                <div class="card text-white bg-warning mb-3">
                    <div class="card-body">
                        <h5 class="card-title">${pendingProjects}</h5>
                        <p class="card-text">Pending</p>
                    </div>
                </div>
            </div>
        `;

        // Overall Progress Bar
        const totalProgress = projects.map(p => calculateProgress(p)).reduce((sum, current) => sum + current, 0);
        const overallAverage = projects.length > 0 ? Math.round(totalProgress / projects.length) : 0;

        const progressBar = document.getElementById('overall-progress-bar');
        progressBar.style.width = `${overallAverage}%`;
        progressBar.setAttribute('aria-valuenow', overallAverage);
        progressBar.textContent = `${overallAverage}%`;
    }

    // Render Project List
    function renderProjects() {
        projectList.innerHTML = '';
        const filteredProjects = projects.filter(p => {
            const statusMatch = currentFilter === 'all' || p.status === currentFilter;
            const searchMatch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
            return statusMatch && searchMatch;
        });

        if (filteredProjects.length === 0) {
            projectList.innerHTML = '<p>No projects found.</p>';
            return;
        }

        filteredProjects.forEach(project => {
            const progress = calculateProgress(project);
            const statusColors = { active: 'primary', completed: 'success', pending: 'warning' };
            const isOverdue = new Date(project.endDate) < new Date() && project.status !== 'completed';

            const card = `
                <div class="col-md-4 mb-4">
                    <div class="card project-card">
                        <div class="card-body" data-project-id="${project.id}">
                            <div class="d-flex justify-content-between">
                                <h5 class="card-title">${project.name}</h5>
                                <span class="badge rounded-pill bg-${statusColors[project.status]} status-badge">${project.status}</span>
                            </div>
                            <p class="card-text text-muted">${project.description.substring(0, 100)}...</p>
                            <div class="progress mb-2" style="height: 20px;">
                                <div class="progress-bar" role="progressbar" style="width: ${progress}%;" aria-valuenow="${progress}" aria-valuemin="0" aria-valuemax="100">${progress}%</div>
                            </div>
                            <small class="text-muted">Due: ${project.endDate} ${isOverdue ? '<span class="overdue">(Overdue)</span>' : ''}</small>
                        </div>
                        <div class="card-footer bg-transparent border-top-0 text-end">
                            <button class="btn btn-sm btn-outline-secondary edit-project-btn" data-project-id="${project.id}">Edit</button>
                            <button class="btn btn-sm btn-outline-danger delete-project-btn" data-project-id="${project.id}">Delete</button>
                        </div>
                    </div>
                </div>
            `;
            projectList.insertAdjacentHTML('beforeend', card);
        });
    }

    function calculateProgress(project) {
        if (!project.tasks || project.tasks.length === 0) return 0;
        const completedTasks = project.tasks.filter(t => t.status === 'done').length;
        return Math.round((completedTasks / project.tasks.length) * 100);
    }

    // Handle Project Form Submission (Add/Edit)
    projectForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const projectId = document.getElementById('projectId').value;
        const projectData = {
            id: projectId ? parseInt(projectId) : Date.now(),
            name: document.getElementById('projectName').value,
            description: document.getElementById('projectDescription').value,
            startDate: document.getElementById('startDate').value,
            endDate: document.getElementById('endDate').value,
            status: document.getElementById('projectStatus').value,
        };

        if (projectId) { // Editing existing project
            const projectIndex = projects.findIndex(p => p.id === projectData.id);
            projectData.tasks = projects[projectIndex].tasks; // Keep existing tasks
            projects[projectIndex] = projectData;
        } else { // Adding new project
            projectData.tasks = [];
            projects.push(projectData);
        }

        projectModal.hide();
        renderAll();
    });

    // Reset project modal on close
    projectModalEl.addEventListener('hidden.bs.modal', () => {
        projectForm.reset();
        document.getElementById('projectId').value = '';
        document.getElementById('projectModalLabel').textContent = 'Add Project';
    });

    // Event Delegation for Project buttons
    projectList.addEventListener('click', (e) => {
        const projId = e.target.dataset.projectId;

        if (e.target.classList.contains('edit-project-btn')) {
            const project = projects.find(p => p.id === parseInt(projId));
            document.getElementById('projectId').value = project.id;
            document.getElementById('projectName').value = project.name;
            document.getElementById('projectDescription').value = project.description;
            document.getElementById('startDate').value = project.startDate;
            document.getElementById('endDate').value = project.endDate;
            document.getElementById('projectStatus').value = project.status;
            document.getElementById('projectModalLabel').textContent = 'Edit Project';
            projectModal.show();
        } else if (e.target.classList.contains('delete-project-btn')) {
            if (confirm('Are you sure you want to delete this project?')) {
                projects = projects.filter(p => p.id !== parseInt(projId));
                renderAll();
            }
        } else if (e.target.closest('.card-body')) {
             const cardBody = e.target.closest('.card-body');
             const projectId = cardBody.dataset.projectId;
             if (projectId) {
                renderTasks(parseInt(projectId));
                taskModal.show();
             }
        }
    });

    // Search and Filter Listeners
    searchInput.addEventListener('input', (e) => { searchTerm = e.target.value; renderProjects(); });
    filterBtns.forEach(btn => {
        btn.addEventListener('click', (e) => { e.preventDefault(); currentFilter = e.target.dataset.status; renderProjects(); });
    });

    // Render Tasks in Modal
    function renderTasks(projectId) {
        const project = projects.find(p => p.id === projectId);
        document.getElementById('taskModalLabel').textContent = `Tasks for: ${project.name}`;

        if (!project) return;

        const memberOptions = teamMembers.map(m => `<option value="${m.name}">${m.name}</option>`).join('');

        let content = `
            <ul class="list-group">
                ${project.tasks.map(task => `
                    <li class="list-group-item task-list-group-item">
                        <div>
                            <strong>${task.name}</strong> (${task.status.replace('_', ' ')})<br>
                            <small class="text-muted">PIC: ${task.pic} | Deadline: ${task.deadline}</small>
                        </div>
                        <div>
                           <button class="btn btn-sm btn-outline-secondary edit-task-btn" data-project-id="${projectId}" data-task-id="${task.id}">Edit</button>
                           <button class="btn btn-sm btn-outline-danger delete-task-btn" data-project-id="${projectId}" data-task-id="${task.id}">Delete</button>
                        </div>
                    </li>
                `).join('') || '<li class="list-group-item">No tasks yet.</li>'}
            </ul>
            <hr>
            <h5>Add New Task</h5>
            <form id="taskForm">
                <input type="hidden" id="taskProjectId" value="${projectId}">
                <div class="row">
                    <div class="col-md-6 mb-3"><input type="text" class="form-control" id="taskName" placeholder="Task Name" required></div>
                    <div class="col-md-6 mb-3">
                        <select class="form-select" id="taskPic" required>
                            <option value="">Assign to...</option>
                            ${memberOptions}
                        </select>
                    </div>
                </div>
                 <div class="row">
                    <div class="col-md-6 mb-3"><input type="date" class="form-control" id="taskDeadline" required></div>
                    <div class="col-md-6 mb-3">
                         <select class="form-select" id="taskStatus">
                            <option value="todo">To Do</option><option value="in_progress">In Progress</option><option value="done">Done</option>
                        </select>
                    </div>
                </div>
                <button type="submit" class="btn btn-primary">Add Task</button>
            </form>
        `;
        taskModalBody.innerHTML = content;

        document.getElementById('taskForm').addEventListener('submit', handleAddTask);
    }

    // Event delegation for task modal
    taskModalBody.addEventListener('click', (e) => {
        const projectId = e.target.dataset.projectId;
        const taskId = e.target.dataset.taskId;

        if (e.target.classList.contains('edit-task-btn')) {
            const project = projects.find(p => p.id === parseInt(projectId));
            const task = project.tasks.find(t => t.id === parseInt(taskId));

            document.getElementById('editTaskProjectId').value = projectId;
            document.getElementById('editTaskId').value = taskId;
            document.getElementById('editTaskName').value = task.name;
            document.getElementById('editTaskDeadline').value = task.deadline;
            document.getElementById('editTaskStatus').value = task.status;

            const picSelect = document.getElementById('editTaskPic');
            picSelect.innerHTML = teamMembers.map(m => `<option value="${m.name}">${m.name}</option>`).join('');
            picSelect.value = task.pic;

            editTaskModal.show();

        } else if (e.target.classList.contains('delete-task-btn')) {
            if (confirm('Are you sure you want to delete this task?')) {
                const project = projects.find(p => p.id === parseInt(projectId));
                project.tasks = project.tasks.filter(t => t.id !== parseInt(taskId));
                renderTasks(parseInt(projectId));
                renderAll(); // Re-render projects to update progress bar
            }
        }
    });

    // Handle Add Task Form
    function handleAddTask(e) {
        e.preventDefault();
        const projectId = parseInt(document.getElementById('taskProjectId').value);
        const project = projects.find(p => p.id === projectId);

        const newTask = {
            id: Date.now(),
            name: document.getElementById('taskName').value,
            description: '',
            pic: document.getElementById('taskPic').value,
            deadline: document.getElementById('taskDeadline').value,
            status: document.getElementById('taskStatus').value
        };

        project.tasks.push(newTask);

        renderTasks(projectId);
        renderAll();
    }

    // Handle Edit Task Form
    editTaskForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const projectId = parseInt(document.getElementById('editTaskProjectId').value);
        const taskId = parseInt(document.getElementById('editTaskId').value);

        const project = projects.find(p => p.id === projectId);
        const task = project.tasks.find(t => t.id === taskId);

        task.name = document.getElementById('editTaskName').value;
        task.pic = document.getElementById('editTaskPic').value;
        task.deadline = document.getElementById('editTaskDeadline').value;
        task.status = document.getElementById('editTaskStatus').value;

        editTaskModal.hide();
        renderTasks(projectId);
        renderAll();
    });

    // Initial load
    fetchData();
});
