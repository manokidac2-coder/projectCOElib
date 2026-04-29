document.addEventListener('DOMContentLoaded', function () {
    const addFolderBtn = document.getElementById('add-folder-btn');
    const addFolderModal = document.getElementById('add-folder-modal');
    const closeFolderModalBtn = document.getElementById('close-folder-modal-btn');
    const addFolderForm = document.getElementById('add-folder-form');
    const folderNameInput = document.getElementById('folder-name');
    const foldersList = document.getElementById('folders-list');
    const uploadFileModal = document.getElementById('upload-file-modal');
    const closeUploadModalBtn = document.getElementById('close-upload-modal-btn');
    const uploadFileForm = document.getElementById('upload-file-form');
    const fileUploadInput = document.getElementById('file-upload');
    const cameraUploadInput = document.getElementById('camera-upload');
    const uploadFileName = document.getElementById('upload-file-name');
    const libraryUploadPageForm = document.getElementById('library-upload-page-form');
    const libraryUploadFolderSelect = document.getElementById('library-upload-folder');
    const libraryUploadFolderNameInput = document.getElementById('library-upload-folder-name');
    const libraryUploadCourseSelect = document.getElementById('library-upload-course');
    const libraryUploadLessonPageInput = document.getElementById('library-upload-lesson-page');
    const libraryUploadDriveLinkInput = document.getElementById('library-upload-drive-link');
    const libraryUploadFileInput = document.getElementById('library-upload-file');
    const libraryUploadCameraInput = document.getElementById('library-upload-camera');
    const libraryUploadFileName = document.getElementById('library-upload-file-name');
    const libraryList = document.getElementById('library-list');
    const folderSection = document.getElementById('folder-section');
    const folderDetailSection = document.getElementById('folder-detail-section');
    const folderBackBtn = document.getElementById('folder-back-btn');
    const folderDetailTitle = document.getElementById('folder-detail-title');
    const folderDetailList = document.getElementById('folder-detail-list');
    const filePreviewModal = document.getElementById('file-preview-modal');
    const closePreviewModalBtn = document.getElementById('close-preview-modal-btn');
    const previewFileName = document.getElementById('preview-file-name');
    const previewFileDetails = document.getElementById('preview-file-details');
    const previewFileContent = document.getElementById('preview-file-content');
    const taskPostModal = document.getElementById('task-post-modal');
    const closeTaskPostModalBtn = document.getElementById('close-task-post-modal-btn');
    const taskPostTitle = document.getElementById('task-post-title');
    const taskPostDetails = document.getElementById('task-post-details');
    const taskPostBody = document.getElementById('task-post-body');
    const editFileModal = document.getElementById('edit-file-modal');
    const closeEditModalBtn = document.getElementById('close-edit-modal-btn');
    const editFileForm = document.getElementById('edit-file-form');
    const editUploadDisciplineSelect = document.getElementById('edit-upload-discipline');
    const editUploadLessonInput = document.getElementById('edit-upload-lesson');
    const editFileUploadInput = document.getElementById('edit-file-upload');
    const editCameraUploadInput = document.getElementById('edit-camera-upload');
    const editFileNameDisplay = document.getElementById('edit-file-name-display');
    const editSelectedFileName = document.getElementById('edit-selected-file-name');
    const uploadedFiles = [];
    let editingFileIndex = null;
    let currentFolderIndex = null;
    const disciplineSelect = document.getElementById('discipline-select');
    const uploadDisciplineSelect = document.getElementById('upload-discipline');
    const uploadLessonInput = document.getElementById('upload-lesson');
    const LOCAL_STORAGE_TASKS = 'coeLearningTasks';
    const LOCAL_STORAGE_FILES = 'coeLearningFiles';
    const LOCAL_STORAGE_USERS = 'studentWorkplaceUsers';
    const taskSummaryCards = document.getElementById('task-summary-cards');
    const taskMetricsContainer = document.getElementById('task-metrics');
    const newProblemForm = document.getElementById('new-problem-form');
    const topicInput = document.getElementById('topic-input');
    const homeTodoForm = document.getElementById('home-todo-form');
    const homeTodoInput = document.getElementById('home-todo-input');
    const homeTodoDateInput = document.getElementById('home-todo-date');
    const homeTodoPrioritySelect = document.getElementById('home-todo-priority');
    const homeTodoList = document.getElementById('home-todo-list');
    const homeCompletedList = document.getElementById('home-completed-list');
    const homeTodoStats = {
        total: document.getElementById('todo-total-count'),
        pending: document.getElementById('todo-pending-count'),
        completed: document.getElementById('todo-completed-count')
    };
    const homeTodoSearchInput = document.getElementById('home-todo-search');
    const homeTodoFilterSelect = document.getElementById('home-todo-filter');
    const homeTodoSortSelect = document.getElementById('home-todo-sort');
    const focusHeadline = document.getElementById('focus-headline');
    const focusSummary = document.getElementById('focus-summary');
    const focusScoreValue = document.getElementById('focus-score-value');
    const focusDueTodayValue = document.getElementById('focus-due-today-value');
    const overviewOverdueCount = document.getElementById('overview-overdue-count');
    const overviewOverdueCopy = document.getElementById('overview-overdue-copy');
    const overviewUpcomingTitle = document.getElementById('overview-upcoming-title');
    const overviewUpcomingCopy = document.getElementById('overview-upcoming-copy');
    const overviewLibraryCount = document.getElementById('overview-library-count');
    const overviewLibraryCopy = document.getElementById('overview-library-copy');
    const overviewProblemCount = document.getElementById('overview-problem-count');
    const overviewProblemCopy = document.getElementById('overview-problem-copy');
    const librarySearchInput = document.getElementById('library-search');
    const libraryDisciplineFilter = document.getElementById('library-discipline-filter');
    const libraryTotalCount = document.getElementById('library-total-count');
    const libraryImageCount = document.getElementById('library-image-count');
    const libraryTextCount = document.getElementById('library-text-count');
    const quickCreateFolderBtn = document.getElementById('quick-create-folder');
    const quickUploadFileBtn = document.getElementById('quick-upload-file');
    const quickAddProblemBtn = document.getElementById('quick-add-problem');
    const quickOpenLibraryBtn = document.getElementById('quick-open-library');
    const recentActivityList = document.getElementById('recent-activity-list');
    const accountListContainer = document.getElementById('account-list');
    const LOCAL_STORAGE_CURRENT_USER = 'studentWorkplaceCurrentUser';
    const currentUser = JSON.parse(localStorage.getItem(LOCAL_STORAGE_CURRENT_USER) || 'null');
    const currentUsername = currentUser?.username || '';
    const isAdmin = currentUser && currentUser.role === 'ADMIN';
    const topAccountName = document.getElementById('top-account-name');
    const topAccountRole = document.getElementById('top-account-role');
    const topAccountAvatar = document.getElementById('top-account-avatar');
    const refreshDashboardBtn = document.getElementById('refresh-dashboard-btn');
    const logoutBtn = document.getElementById('logout-btn');
    const adminAccountLogs = document.getElementById('admin-account-logs');
    const adminCreateAccountForm = document.getElementById('admin-create-account-form');
    const adminCreateUsernameInput = document.getElementById('admin-create-username');
    const adminCreateNameInput = document.getElementById('admin-create-name');
    const adminCreatePasswordInput = document.getElementById('admin-create-password');
    const adminCreateCourseSelect = document.getElementById('admin-create-course');
    const adminCreateRoleSelect = document.getElementById('admin-create-role');
    const themeToggleBtn = document.getElementById('theme-toggle-btn');
    const clearStorageBtn = document.getElementById('clear-storage-btn');
    const profileForm = document.getElementById('profile-form');
    const profileNameInput = document.getElementById('profile-name-input');
    const profileCourseSelect = document.getElementById('profile-course-select');
    const profilePictureInput = document.getElementById('profile-picture-input');
    const profilePictureName = document.getElementById('profile-picture-name');
    const homeTodos = [];
    const activityLog = [];
    const MAX_ACTIVITY_ITEMS = 6;
    let activitySaveTimer = null;
    const LOCAL_STORAGE_HOME_TODOS = 'coeHomeTodos';
    const LOCAL_STORAGE_ACTIVITY = 'coeRecentActivity';
    const lessonSelect = document.getElementById('lesson-select');
    const admins = [
        { username: '@engr.rssll', password: 'admin123', name: 'Engr. Rssll', role: 'ADMIN', total: 45, topics: ['Machine 2: 3', 'Advance Math for Engr: 2', 'Transformer: 40'] },
        { username: '@asnawe', password: 'admin123', name: 'Asnawe', role: 'ADMIN', total: 20, topics: ['DC Machines: 20'] },
        { username: 'Manoki', password: 'Manoki.24', name: 'Manoki', role: 'ADMIN', total: 0, topics: [] }
    ];
    const classContributors = [];
    const members = [
        { username: '@espera', name: 'Maria Santos', role: 'STUDENT', total: 30, topics: ['Transformer: 30'] },
        { username: '@panahon', name: 'Matt Rivera', role: 'STUDENT', total: 15, topics: ['Advance Math for Engr: 15'] },
        { username: '@dianalan', name: 'Diana Alan', role: 'STUDENT', total: 12, topics: ['Power Electronics: 12'] }
    ];
    const contributorsGrid = document.getElementById('contributors-grid');
    const addLessonBtn = document.getElementById('add-lesson-btn');
    const problemPhotoUploadInput = document.getElementById('problem-photo-upload');
    const problemPhotoCameraUploadInput = document.getElementById('problem-photo-camera-upload');
    const problemPhotoFileName = document.getElementById('problem-photo-file-name');
    const solutionUploadInput = document.getElementById('solution-upload');
    const solutionCameraUploadInput = document.getElementById('solution-camera-upload');
    const selectedFileName = document.getElementById('selected-file-name');
    const tasks = [];
    const LIBRARY_RENDER_DELAY_MS = 120;
    let libraryRenderTimer = null;
    const taskSearchInput = document.getElementById('task-search-input');
    const taskCourseFilter = document.getElementById('task-course-filter');
    const taskAttachmentFilter = document.getElementById('task-attachment-filter');
    const taskSortSelect = document.getElementById('task-sort-select');
    const taskSpotlightTitle = document.getElementById('task-spotlight-title');
    const taskSpotlightCopy = document.getElementById('task-spotlight-copy');
    const homeTodoViewState = {
        query: '',
        filter: 'active',
        sort: 'dueSoon'
    };
    const taskViewState = {
        query: '',
        course: 'All',
        attachment: 'all',
        sort: 'newest'
    };

    const pageLinks = document.querySelectorAll('.sidebar-nav a[data-page]');
    const pagePanels = document.querySelectorAll('.page-panel');
    const menuButtons = document.querySelectorAll('.top-menu-button');
    const inlinePageButtons = document.querySelectorAll('button[data-page]:not(.top-menu-button)');
    const adminNavLink = document.querySelector('.sidebar-nav a[data-page="admin"]');
    const adminTopButton = document.querySelector('.top-menu-button[data-page="admin"]');
    const LOCAL_STORAGE_FOLDERS = 'coeLearningFolders';

    if (!currentUser) {
        window.location.href = 'login.html';
        return;
    }

    function setTopAccountPanel() {
        if (!topAccountName || !topAccountRole || !topAccountAvatar) return;
        const name = currentUser?.name || currentUser?.username || 'Guest';
        topAccountName.textContent = name;
        topAccountRole.textContent = currentUser?.role ? currentUser.role : 'Visitor';
        if (currentUser && currentUser.profilePicture) {
            topAccountAvatar.style.backgroundImage = `url('${currentUser.profilePicture}')`;
            topAccountAvatar.textContent = '';
            topAccountAvatar.classList.add('has-image');
        } else {
            topAccountAvatar.style.backgroundImage = '';
            topAccountAvatar.classList.remove('has-image');
            topAccountAvatar.textContent = name.charAt(0).toUpperCase();
        }
    }

    function displayAdminLogs() {
        if (!adminAccountLogs) return;
        const accounts = initStoredUsers();
        if (!accounts.length) {
            adminAccountLogs.innerHTML = '<p class="empty-accounts">No account logs available.</p>';
            return;
        }
        adminAccountLogs.innerHTML = accounts.map(account => `
            <div class="admin-log-item">
                <div>
                    <h4>${escapeHtml(account.username)}</h4>
                    <p>${escapeHtml(account.name || 'No name provided')} | ${escapeHtml(account.role || 'STUDENT')} | Course: ${escapeHtml(account.discipline || 'N/A')}</p>
                </div>
                <div>
                    <p>${escapeHtml(account.email || 'No email')}</p>
                    <p>Created: ${escapeHtml(account.createdAt || 'N/A')}</p>
                </div>
            </div>
        `).join('');
    }

    function hideAdminLinksIfNeeded() {
        if (!isAdmin) {
            if (adminNavLink) adminNavLink.style.display = 'none';
            if (adminTopButton) adminTopButton.style.display = 'none';
        }
    }

    function setPageAccess(pageKey) {
        if (pageKey === 'admin' && !isAdmin) {
            alert('Admin access only.');
            return false;
        }
        return true;
    }

    function setActiveNav(pageKey) {
        pageLinks.forEach(link => {
            link.classList.toggle('active', link.getAttribute('data-page') === pageKey);
        });
    }

    function showPage(pageKey) {
        if (!setPageAccess(pageKey)) return;
        pagePanels.forEach(panel => panel.classList.add('hidden'));
        const selectedPanels = document.querySelectorAll(`.page-panel[data-page="${pageKey}"]`);
        if (selectedPanels.length) {
            selectedPanels.forEach(panel => panel.classList.remove('hidden'));
        }
        setActiveNav(pageKey);
    }

    pageLinks.forEach(link => {
        link.addEventListener('click', function (event) {
            event.preventDefault();
            const pageKey = this.getAttribute('data-page');
            if (pageKey) showPage(pageKey);
        });
    });

    menuButtons.forEach(button => {
        button.addEventListener('click', function () {
            const pageKey = this.getAttribute('data-page');
            if (pageKey) showPage(pageKey);
        });
    });

    inlinePageButtons.forEach(button => {
        button.addEventListener('click', function () {
            const pageKey = this.getAttribute('data-page');
            if (pageKey) showPage(pageKey);
        });
    });

    logoutBtn?.addEventListener('click', function () {
        if (confirm('Logout and return to login page?')) {
            localStorage.removeItem(LOCAL_STORAGE_CURRENT_USER);
            window.location.href = 'login.html';
        }
    });

    quickCreateFolderBtn?.addEventListener('click', function () {
        addFolderModal.style.display = 'block';
    });

    quickUploadFileBtn?.addEventListener('click', function () {
        if (folders.length === 0) {
            addFolderModal.style.display = 'block';
            addActivity('Opened folder creation because no folders exist yet.');
            return;
        }
        showPage('library-upload');
    });

    quickAddProblemBtn?.addEventListener('click', function () {
        showPage('tasks');
    });

    quickOpenLibraryBtn?.addEventListener('click', function () {
        showPage('library');
    });

    refreshDashboardBtn?.addEventListener('click', refreshDashboard);

    librarySearchInput?.addEventListener('input', scheduleLibraryRender);
    libraryDisciplineFilter?.addEventListener('change', displayLibrary);
    recentActivityList?.addEventListener('click', function (event) {
        const button = event.target.closest('.activity-view-btn');
        if (!button) return;

        const activityIndex = parseInt(button.getAttribute('data-activity-index'), 10);
        const activity = activityLog[activityIndex];
        if (activity?.taskId) {
            const taskIndex = findTaskIndexByActivity(activity);
            if (taskIndex >= 0) {
                openTaskPostModal(tasks[taskIndex].id, taskIndex);
                return;
            }
        } else {
            const fileIndex = activity?.fileId
                ? findUploadedFileIndex(activity.fileId)
                : (typeof activity?.fileIndex === 'number' ? activity.fileIndex : -1);
            if (fileIndex >= 0) {
                openFilePreviewModal(fileIndex);
                return;
            }
        }

        alert('This recent activity item is no longer available.');
    });

    themeToggleBtn?.addEventListener('click', toggleTheme);
    clearStorageBtn?.addEventListener('click', function () {
        if (confirm('Clear all saved app data? This will remove folders, uploads, tasks, activity, and registered accounts.')) {
            localStorage.clear();
            location.reload();
        }
    });
    profilePictureInput?.addEventListener('change', function () {
        if (!profilePictureName) return;
        profilePictureName.textContent = this.files?.[0] ? this.files[0].name : 'Keep current photo';
    });

    loadSavedTheme();
    setTopAccountPanel();
    populateProfileForm();
    hideAdminLinksIfNeeded();
    displayAdminLogs();

    const folders = [];

    foldersList?.addEventListener('click', function (event) {
        const uploadButton = event.target.closest('.upload-file-btn');
        if (uploadButton) {
            openFileUploadModal(uploadButton.getAttribute('data-index'));
            return;
        }

        const viewButton = event.target.closest('.view-folder-btn');
        if (viewButton) {
            const folderIndex = parseInt(viewButton.getAttribute('data-index'), 10);
            if (!Number.isNaN(folderIndex)) {
                openFolderDetail(folderIndex);
            }
            return;
        }

        const renameButton = event.target.closest('.rename-folder-btn');
        if (renameButton) {
            const folderIndex = parseInt(renameButton.getAttribute('data-index'), 10);
            if (!Number.isNaN(folderIndex)) {
                renameFolder(folderIndex);
            }
        }
    });

    function handleLibraryAction(event) {
        const reviewButton = event.target.closest('.review-file-btn');
        if (reviewButton) {
            const fileIndex = parseInt(reviewButton.getAttribute('data-index'), 10);
            if (!Number.isNaN(fileIndex)) {
                openFilePreviewModal(fileIndex);
            }
            return;
        }

        const editButton = event.target.closest('.edit-file-btn');
        if (editButton) {
            const fileIndex = parseInt(editButton.getAttribute('data-index'), 10);
            if (!Number.isNaN(fileIndex)) {
                openEditFileModal(fileIndex);
            }
            return;
        }

        const deleteButton = event.target.closest('.delete-file-btn');
        if (deleteButton) {
            const fileIndex = parseInt(deleteButton.getAttribute('data-index'), 10);
            if (!Number.isNaN(fileIndex)) {
                deleteUploadedFile(fileIndex);
            }
        }
    }

    libraryList?.addEventListener('click', handleLibraryAction);
    folderDetailList?.addEventListener('click', handleLibraryAction);

    function handleTodoToggle(event) {
        const input = event.target.closest('.todo-item-label input');
        if (!input) return;

        const index = parseInt(input.getAttribute('data-index'), 10);
        if (Number.isNaN(index) || !homeTodos[index]) return;

        homeTodos[index].completed = input.checked;
        saveHomeTodos();
        displayHomeTodos();
    }

    function handleTodoDelete(event) {
        const button = event.target.closest('.todo-delete-btn');
        if (!button) return;

        const index = parseInt(button.getAttribute('data-index'), 10);
        if (Number.isNaN(index) || !homeTodos[index]) return;

        homeTodos.splice(index, 1);
        saveHomeTodos();
        displayHomeTodos();
    }

    homeTodoList?.addEventListener('change', handleTodoToggle);
    homeCompletedList?.addEventListener('change', handleTodoToggle);
    homeTodoList?.addEventListener('click', handleTodoDelete);
    homeCompletedList?.addEventListener('click', handleTodoDelete);

    taskSummaryCards?.addEventListener('click', function (event) {
        const viewButton = event.target.closest('.task-view-btn');
        if (viewButton) {
            const taskId = viewButton.getAttribute('data-task-id');
            const taskIndex = parseInt(viewButton.getAttribute('data-index'), 10);
            if (taskId) {
                openTaskPostModal(taskId, taskIndex);
            }
            return;
        }

        const deleteButton = event.target.closest('.task-delete-btn');
        if (deleteButton) {
            const index = parseInt(deleteButton.getAttribute('data-index'), 10);
            if (!Number.isNaN(index)) {
                removeTaskAtIndex(index);
            }
        }
    });

    accountListContainer?.addEventListener('click', function (event) {
        const toggleButton = event.target.closest('.account-role-toggle-btn');
        if (toggleButton) {
            const username = toggleButton.getAttribute('data-username');
            const nextRole = toggleButton.getAttribute('data-next-role');
            if (username && nextRole) {
                updateStoredUserRole(username, nextRole);
            }
            return;
        }

        const deleteButton = event.target.closest('.account-delete-btn');
        if (!deleteButton) return;

        const username = deleteButton.getAttribute('data-username');
        if (!username) return;

        const users = getStoredUsers();
        const role = (users.find(user => user.username.toLowerCase() === username.toLowerCase()) || {}).role || 'STUDENT';
        const adminUsers = users.filter(user => (user.role || user.type || 'STUDENT').toUpperCase() === 'ADMIN');
        if (role.toUpperCase() === 'ADMIN' && adminUsers.length <= 1) {
            alert('Cannot remove the last admin account.');
            return;
        }

        if (confirm(`Delete account ${username}?`)) {
            deleteStoredUser(username);
        }
    });

    function scheduleLibraryRender() {
        if (libraryRenderTimer) {
            clearTimeout(libraryRenderTimer);
        }

        libraryRenderTimer = setTimeout(function () {
            displayLibrary();
            libraryRenderTimer = null;
        }, LIBRARY_RENDER_DELAY_MS);
    }

    function normalizeFolderName(value) {
        return String(value || '').trim().replace(/\s+/g, ' ');
    }

    function findFolderIndexByName(name, excludedIndex = -1) {
        return folders.findIndex(function (folder, index) {
            return index !== excludedIndex && normalizeFolderName(folder.name).toLowerCase() === name.toLowerCase();
        });
    }

    function getSafeDriveUrl(value) {
        try {
            const parsedUrl = new URL(String(value || ''));
            const hostname = parsedUrl.hostname.toLowerCase();
            const isSafeHost = hostname === 'drive.google.com' || hostname === 'docs.google.com';
            const isSafeProtocol = parsedUrl.protocol === 'https:' || parsedUrl.protocol === 'http:';
            return isSafeHost && isSafeProtocol ? parsedUrl.toString() : '';
        } catch (error) {
            return '';
        }
    }

    function isSafeImageSource(value) {
        return /^(data:image\/[a-z0-9.+-]+;base64,|https?:\/\/)/i.test(String(value || ''));
    }

    function getLibraryFilters() {
        return {
            query: librarySearchInput ? librarySearchInput.value.trim().toLowerCase() : '',
            discipline: libraryDisciplineFilter ? libraryDisciplineFilter.value : 'All'
        };
    }

    function getLibraryPreviewText(uploaded) {
        if (uploaded.previewType === 'image') {
            return 'Image preview available in Review.';
        }

        if (uploaded.previewType === 'link') {
            return 'Google Drive link available in Review.';
        }

        const rawContent = String(uploaded.content || '').trim();
        if (!rawContent || rawContent === 'Preview not available for this file type.') {
            return 'Preview not available for this file type.';
        }

        return `${rawContent.slice(0, 120)}${rawContent.length > 120 ? '...' : ''}`;
    }

    function renderLibraryCard(uploaded) {
        const folderName = folders[uploaded.folderIndex] ? folders[uploaded.folderIndex].name : 'Unknown';
        const previewText = getLibraryPreviewText(uploaded);

        return `
            <div class="library-card">
                <div class="library-card-info">
                    <div class="library-card-top">
                        <h3>${escapeHtml(uploaded.name || 'Untitled File')}</h3>
                        <span class="library-file-badge">Course: ${escapeHtml(uploaded.discipline || 'Unknown')}</span>
                    </div>
                    <p>Lesson: ${escapeHtml(uploaded.lesson || 'General')}</p>
                    <p>Folder: ${escapeHtml(folderName)}</p>
                    <p>Type: ${escapeHtml(uploaded.type || 'Unknown')} | Size: ${formatFileSize(uploaded.size)}</p>
                    <p class="library-preview-snippet">${escapeHtml(previewText)}</p>
                </div>
                <div class="library-actions">
                    <button class="review-file-btn" data-index="${uploaded.sourceIndex}">Review</button>
                    <button class="edit-file-btn" data-index="${uploaded.sourceIndex}">Edit</button>
                    <button class="delete-file-btn" data-index="${uploaded.sourceIndex}">Delete</button>
                </div>
            </div>
        `;
    }

    function displayFolders() {
        if (!foldersList) return;

        if (!folders.length) {
            foldersList.innerHTML = '<p class="empty-folder-detail">No folders yet. Create one to organize uploads.</p>';
            return;
        }

        foldersList.innerHTML = folders.map(function (folder, index) {
            return `
                <div class="folder-card">
                    <div class="folder-card-info">
                        <h3>${escapeHtml(folder.name)}</h3>
                    </div>
                    <div class="folder-card-actions">
                        <button class="view-folder-btn" data-index="${index}">Open Folder</button>
                        <button class="upload-file-btn" data-index="${index}">Upload File</button>
                        <button class="rename-folder-btn" data-index="${index}">Rename</button>
                    </div>
                </div>
            `;
        }).join('');
    }

    function displayLibrary() {
        if (!libraryList) return;

        const { query, discipline } = getLibraryFilters();
        const filteredFiles = uploadedFiles
            .map(function (file, index) {
                return { ...file, sourceIndex: index };
            })
            .filter(function (file) {
                if (!isAdmin && file.ownerUsername !== currentUsername) return false;
                const matchesCourse = discipline === 'All' || file.discipline === discipline;
                const searchable = `${file.name || ''} ${file.discipline || ''} ${file.lesson || ''} ${file.type || ''}`.toLowerCase();
                const matchesQuery = !query || searchable.includes(query);
                return matchesCourse && matchesQuery;
            })
            .sort(function (left, right) {
                return `${left.discipline || ''}${left.lesson || ''}${left.name || ''}`.localeCompare(`${right.discipline || ''}${right.lesson || ''}${right.name || ''}`);
            });

        if (libraryTotalCount) {
            libraryTotalCount.textContent = String(filteredFiles.length);
        }
        if (libraryImageCount) {
            libraryImageCount.textContent = String(filteredFiles.filter(file => (file.previewType || '').toLowerCase() === 'image').length);
        }
        if (libraryTextCount) {
            libraryTextCount.textContent = String(filteredFiles.filter(file => (file.previewType || '').toLowerCase() !== 'image').length);
        }

        if (!filteredFiles.length) {
            libraryList.innerHTML = '<p class="empty-library">No files match your search or filter.</p>';
            return;
        }

        const groupedByCourse = filteredFiles.reduce(function (accumulator, file) {
            const courseKey = file.discipline || 'Unassigned';
            const lessonKey = file.lesson || 'General';

            if (!accumulator[courseKey]) {
                accumulator[courseKey] = {};
            }

            if (!accumulator[courseKey][lessonKey]) {
                accumulator[courseKey][lessonKey] = [];
            }

            accumulator[courseKey][lessonKey].push(file);
            return accumulator;
        }, {});

        libraryList.innerHTML = Object.keys(groupedByCourse).sort().map(function (courseKey) {
            const lessons = groupedByCourse[courseKey];
            const lessonMarkup = Object.keys(lessons).sort().map(function (lessonKey) {
                const cards = lessons[lessonKey].map(renderLibraryCard).join('');
                return `
                    <div class="library-lesson-group">
                        <div class="library-lesson-header">
                            <span class="material-icons">menu_book</span>
                            <h4>${escapeHtml(lessonKey)}</h4>
                        </div>
                        <div class="library-list">${cards}</div>
                    </div>
                `;
            }).join('');

            return `
                <section class="library-course-group">
                    <div class="library-course-header">
                        <div class="library-course-folder">
                            <span class="material-icons">folder</span>
                            <div>
                                <h3>${escapeHtml(courseKey)} Folder</h3>
                                <p>${Object.values(lessons).flat().length} material(s)</p>
                            </div>
                        </div>
                    </div>
                    ${lessonMarkup}
                </section>
            `;
        }).join('');
    }

    function escapeHtml(value) {
        return String(value ?? '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function formatFileSize(size) {
        const normalizedSize = Number(size) || 0;
        return `${Math.max(1, Math.round(normalizedSize / 1024))} KB`;
    }

    function renameFolder(folderIndex) {
        const folder = folders[folderIndex];
        if (!folder) return;

        const nextName = prompt('Enter a new folder name', folder.name);
        if (!nextName) return;

        const trimmedName = normalizeFolderName(nextName);
        if (!trimmedName) {
            alert('Folder name cannot be empty.');
            return;
        }

        if (findFolderIndexByName(trimmedName, folderIndex) >= 0) {
            alert('A folder with that name already exists.');
            return;
        }

        folder.name = trimmedName;
        saveFolders();
        displayFolders();
        populateLibraryUploadFolders();
        displayLibrary();
        if (currentFolderIndex === folderIndex && !folderDetailSection.classList.contains('hidden')) {
            openFolderDetail(folderIndex);
        }
        addActivity(`Renamed folder to ${trimmedName}`);
    }

    function scheduleActivitySave() {
        if (activitySaveTimer) {
            clearTimeout(activitySaveTimer);
        }
        activitySaveTimer = setTimeout(function () {
            localStorage.setItem(LOCAL_STORAGE_ACTIVITY, JSON.stringify(activityLog));
            activitySaveTimer = null;
        }, 120);
    }

    function addActivity(message, metadata = {}) {
        activityLog.unshift({ message, time: new Date(), ...metadata });
        if (activityLog.length > MAX_ACTIVITY_ITEMS) {
            activityLog.length = MAX_ACTIVITY_ITEMS;
        }
        scheduleActivitySave();
        displayRecentActivity();
    }

    function displayRecentActivity() {
        if (!recentActivityList) return;

        recentActivityList.innerHTML = '';
        if (activityLog.length === 0) {
            recentActivityList.innerHTML = '<p class="empty-activity">No activity yet. Start by adding tasks or uploading material.</p>';
            return;
        }

        const taskIds = new Set(tasks.map(task => task.id));
        recentActivityList.innerHTML = activityLog.map((item, index) => {
            const canViewTask = item.type === 'task'
                ? findTaskIndexByActivity(item) >= 0
                : Boolean(item.taskId && taskIds.has(item.taskId));
            const canViewFile = item.fileId
                ? findUploadedFileIndex(item.fileId) >= 0
                : (typeof item.fileIndex === 'number' && Boolean(uploadedFiles[item.fileIndex]));
            const canView = canViewTask || canViewFile;
            const timeLabel = item.time instanceof Date
                ? item.time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                : new Date(item.time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

            return `
            <div class="activity-item">
                <div class="activity-main">
                    <span class="activity-message">${item.message}</span>
                    <span class="activity-time">${timeLabel}</span>
                </div>
                ${canView ? `<button class="activity-view-btn" data-activity-index="${index}">View</button>` : ''}
            </div>`;
        }).join('');
    }

    function getStoredUsers() {
        const stored = localStorage.getItem(LOCAL_STORAGE_USERS);
        if (!stored) return [];
        try {
            const parsed = JSON.parse(stored) || [];
            return parsed.map(user => ({
                ...user,
                role: user.role || user.type || (user.username.toLowerCase() === 'admin' ? 'ADMIN' : 'STUDENT')
            }));
        } catch (error) {
            console.error('Unable to parse stored users:', error);
            return [];
        }
    }

    function saveStoredUsers(users) {
        localStorage.setItem(LOCAL_STORAGE_USERS, JSON.stringify(users));
        if (contributorsGrid) {
            setTimeout(displayMembers, 0);
        }
    }

    function syncCurrentUser(updatedUser) {
        Object.assign(currentUser, updatedUser);
        localStorage.setItem(LOCAL_STORAGE_CURRENT_USER, JSON.stringify(currentUser));
        setTopAccountPanel();
    }

    function populateProfileForm() {
        if (!profileNameInput || !profileCourseSelect) return;
        profileNameInput.value = currentUser?.name || currentUser?.username || '';
        profileCourseSelect.value = currentUser?.discipline || 'CE';
        if (profilePictureName) {
            profilePictureName.textContent = currentUser?.profilePicture ? 'Current photo saved' : 'Keep current photo';
        }
    }

    function initStoredUsers() {
        const users = getStoredUsers();
        const seedUsers = [
            ...admins.map(user => ({ username: user.username, password: user.password, role: 'ADMIN', name: user.name })),
            ...members.map(user => ({ username: user.username, password: 'student123', role: 'STUDENT', name: user.name }))
        ];
        const mergedUsers = [...users];

        seedUsers.forEach(account => {
            const exists = mergedUsers.some(user => user.username.toLowerCase() === account.username.toLowerCase());
            if (!exists) {
                mergedUsers.push(account);
            }
        });

        if (mergedUsers.length !== users.length || users.length === 0) {
            saveStoredUsers(mergedUsers);
        }

        return mergedUsers;
    }

    function deleteStoredUser(username) {
        const users = getStoredUsers();
        const filtered = users.filter(user => user.username.toLowerCase() !== username.toLowerCase());
        saveStoredUsers(filtered);
        displayAccountList();
        displayAdminLogs();
        displayMembers();
    }

    function updateStoredUserRole(username, nextRole) {
        const users = getStoredUsers();
        const userIndex = users.findIndex(user => user.username.toLowerCase() === username.toLowerCase());
        if (userIndex === -1) return;

        const currentRole = (users[userIndex].role || 'STUDENT').toUpperCase();
        const adminUsers = users.filter(user => (user.role || 'STUDENT').toUpperCase() === 'ADMIN');
        if (currentRole === 'ADMIN' && nextRole === 'STUDENT' && adminUsers.length <= 1) {
            alert('Cannot demote the last admin account.');
            return;
        }

        users[userIndex].role = nextRole;
        saveStoredUsers(users);

        if (currentUsername.toLowerCase() === username.toLowerCase()) {
            syncCurrentUser(users[userIndex]);
        }

        displayAccountList();
        displayAdminLogs();
        displayMembers();
    }

    function updateAdminMetrics(accounts) {
        const totalEl = document.getElementById('admin-total-accounts');
        const adminEl = document.getElementById('admin-count-admin');
        const studentEl = document.getElementById('admin-count-student');
        if (!totalEl || !adminEl || !studentEl) return;

        const adminCount = accounts.filter(account => (account.role || account.type || 'STUDENT').toUpperCase() === 'ADMIN').length;
        const studentCount = accounts.length - adminCount;

        totalEl.textContent = accounts.length;
        adminEl.textContent = adminCount;
        studentEl.textContent = studentCount;
    }

    function displayAccountList() {
        if (!accountListContainer) return;
        if (!isAdmin) {
            accountListContainer.innerHTML = '<p class="empty-accounts">Only admins can view registered accounts.</p>';
            return;
        }
        accountListContainer.innerHTML = '';

        const accounts = initStoredUsers();
        if (accounts.length === 0) {
            accountListContainer.innerHTML = '<p class="empty-accounts">No registered accounts found yet.</p>';
            return;
        }

        accountListContainer.innerHTML = accounts.map(function (account) {
            const role = (account.role || account.type || 'STUDENT').toUpperCase();
            const permissions = role === 'ADMIN'
                ? ['Manage Accounts', 'View Reports', 'Upload Materials', 'Create Tasks']
                : ['View Tasks', 'Upload Files', 'Submit Problems'];

            return `
                <div>
                    <h4>${escapeHtml(account.username)}</h4>
                    <p>${escapeHtml(account.name || account.username)}</p>
                    <div class="permission-list">
                        ${permissions.map(permission => `<span class="permission-chip">${escapeHtml(permission)}</span>`).join('')}
                    </div>
                </div>
                <div class="account-meta">
                    <span class="account-role ${role === 'ADMIN' ? 'role-admin' : 'role-student'}">${escapeHtml(role)}</span>
                    <button class="account-role-toggle-btn" data-username="${escapeHtml(account.username)}" data-next-role="${role === 'ADMIN' ? 'STUDENT' : 'ADMIN'}">
                        ${role === 'ADMIN' ? 'Make Student' : 'Make Admin'}
                    </button>
                    <button class="account-delete-btn" data-username="${escapeHtml(account.username)}">Remove</button>
                </div>
            `;
        }).map(function (markup) {
            return `<div class="account-item">${markup}</div>`;
        }).join('');

        updateAdminMetrics(accounts);
    }

    function loadSavedTheme() {
        if (localStorage.getItem('coeTheme') === 'dark') {
            document.body.classList.add('dark-theme');
        }
        updateThemeLabel();
    }

    function toggleTheme() {
        document.body.classList.toggle('dark-theme');
        localStorage.setItem('coeTheme', document.body.classList.contains('dark-theme') ? 'dark' : 'light');
        updateThemeLabel();
    }

    function updateThemeLabel() {
        if (!themeToggleBtn) return;
        themeToggleBtn.textContent = document.body.classList.contains('dark-theme') ? 'Switch to Light Mode' : 'Enable Dark Mode';
    }

    function renderHomeStats() {
        homeTodoStats.total.textContent = homeTodos.length;
        homeTodoStats.pending.textContent = homeTodos.filter(todo => !todo.completed).length;
        homeTodoStats.completed.textContent = homeTodos.filter(todo => todo.completed).length;
    }

    function formatDate(dateString) {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    }

    function startOfToday() {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        return today;
    }

    function getTodoDueDate(todo) {
        const due = new Date(todo?.dueDate || '');
        due.setHours(0, 0, 0, 0);
        return due;
    }

    function getTodoPriorityWeight(priority) {
        if (priority === 'High') return 3;
        if (priority === 'Normal') return 2;
        return 1;
    }

    function getTodoStatus(todo) {
        if (todo.completed) return 'completed';
        const today = startOfToday().getTime();
        const due = getTodoDueDate(todo).getTime();
        if (Number.isNaN(due)) return 'active';
        if (due < today) return 'overdue';
        if (due === today) return 'today';
        return 'upcoming';
    }

    function priorityLabelClass(priority) {
        return priority === 'High' ? 'priority-high' : priority === 'Low' ? 'priority-low' : 'priority-normal';
    }

    function matchesHomeTodoFilters(todo) {
        const query = homeTodoViewState.query.trim().toLowerCase();
        const status = getTodoStatus(todo);
        const searchable = `${todo.text || ''} ${todo.priority || ''} ${todo.dueDate || ''}`.toLowerCase();
        const matchesQuery = !query || searchable.includes(query);

        let matchesFilter = true;
        if (homeTodoViewState.filter === 'active') matchesFilter = !todo.completed;
        if (homeTodoViewState.filter === 'completed') matchesFilter = todo.completed;
        if (homeTodoViewState.filter === 'high') matchesFilter = !todo.completed && todo.priority === 'High';
        if (homeTodoViewState.filter === 'overdue') matchesFilter = status === 'overdue';

        return matchesQuery && matchesFilter;
    }

    function sortHomeTodos(left, right) {
        if (homeTodoViewState.sort === 'alphabetical') {
            return String(left.text || '').localeCompare(String(right.text || ''));
        }

        if (homeTodoViewState.sort === 'newest') {
            return right.index - left.index;
        }

        if (homeTodoViewState.sort === 'priority') {
            const byPriority = getTodoPriorityWeight(right.priority) - getTodoPriorityWeight(left.priority);
            if (byPriority !== 0) return byPriority;
        }

        const leftDue = getTodoDueDate(left).getTime();
        const rightDue = getTodoDueDate(right).getTime();
        if (Number.isNaN(leftDue) && Number.isNaN(rightDue)) return left.index - right.index;
        if (Number.isNaN(leftDue)) return 1;
        if (Number.isNaN(rightDue)) return -1;
        if (leftDue !== rightDue) return leftDue - rightDue;
        return left.index - right.index;
    }

    function renderWorkspaceOverview() {
        const pendingTodos = homeTodos.filter(todo => !todo.completed);
        const completedTodos = homeTodos.filter(todo => todo.completed);
        const overdueTodos = pendingTodos.filter(todo => getTodoStatus(todo) === 'overdue');
        const dueTodayTodos = pendingTodos.filter(todo => getTodoStatus(todo) === 'today');
        const nextTodo = pendingTodos
            .slice()
            .sort(function (left, right) {
                return sortHomeTodos({ ...left, index: 0 }, { ...right, index: 0 });
            })[0];
        const focusScore = Math.max(0, (completedTodos.length * 12) + (tasks.length * 6) + (uploadedFiles.length * 4) - (overdueTodos.length * 9));

        if (focusHeadline) {
            focusHeadline.textContent = pendingTodos.length
                ? `${pendingTodos.length} active study task${pendingTodos.length === 1 ? '' : 's'} ready to move`
                : 'Plan your strongest study session';
        }
        if (focusSummary) {
            focusSummary.textContent = overdueTodos.length
                ? `${overdueTodos.length} task${overdueTodos.length === 1 ? '' : 's'} need recovery attention. Clear those first, then push into your next reviewer or problem set.`
                : nextTodo
                    ? `Next milestone: ${nextTodo.text}. Your workspace already has ${tasks.length} saved problem entr${tasks.length === 1 ? 'y' : 'ies'} to support the session.`
                    : 'Your task board, reviewer library, and problem entries are summarized here so you can act faster.';
        }
        if (focusScoreValue) focusScoreValue.textContent = String(focusScore);
        if (focusDueTodayValue) focusDueTodayValue.textContent = String(dueTodayTodos.length);
        if (overviewOverdueCount) overviewOverdueCount.textContent = String(overdueTodos.length);
        if (overviewOverdueCopy) {
            overviewOverdueCopy.textContent = overdueTodos.length
                ? 'Oldest due work should be handled first.'
                : 'No overdue work right now.';
        }
        if (overviewUpcomingTitle) {
            overviewUpcomingTitle.textContent = nextTodo ? formatDate(nextTodo.dueDate) : 'Clear';
        }
        if (overviewUpcomingCopy) {
            overviewUpcomingCopy.textContent = nextTodo
                ? nextTodo.text
                : 'Add a dated task to build your next milestone.';
        }
        if (overviewLibraryCount) overviewLibraryCount.textContent = String(uploadedFiles.length);
        if (overviewLibraryCopy) overviewLibraryCopy.textContent = `${folders.length} folder${folders.length === 1 ? '' : 's'} keeping materials review-ready.`;
        if (overviewProblemCount) overviewProblemCount.textContent = String(tasks.length);
        if (overviewProblemCopy) overviewProblemCopy.textContent = `${completedTodos.length} completed task${completedTodos.length === 1 ? '' : 's'} already closed out.`;
    }

    function displayHomeTodos() {
        homeTodoList.innerHTML = '';
        homeCompletedList.innerHTML = '';

        renderHomeStats();
        renderWorkspaceOverview();

        const visibleTodos = homeTodos
            .map((todo, index) => ({ ...todo, index }))
            .filter(matchesHomeTodoFilters)
            .sort(sortHomeTodos);
        const activeTodos = visibleTodos.filter(todo => !todo.completed);
        const completedTodos = visibleTodos.filter(todo => todo.completed);

        function createTodoCard(todo) {
            const status = getTodoStatus(todo);
            const statusLabel = status === 'overdue' ? 'Overdue' : status === 'today' ? 'Due Today' : status === 'completed' ? 'Completed' : 'Upcoming';
            return `
                <div class="todo-item-main ${status === 'overdue' ? 'todo-item-main-alert' : ''}">
                    <label class="todo-item-label">
                        <input type="checkbox" data-index="${todo.index}" ${todo.completed ? 'checked' : ''}>
                        <span class="todo-item-text ${todo.completed ? 'completed' : ''}">${escapeHtml(todo.text)}</span>
                    </label>
                    <div class="todo-item-meta">
                        <span class="todo-meta-date">Due ${formatDate(todo.dueDate)}</span>
                        <span class="todo-status-badge todo-status-${status}">${statusLabel}</span>
                        <span class="todo-priority ${priorityLabelClass(todo.priority)}">${escapeHtml(todo.priority)}</span>
                    </div>
                </div>
                <button class="todo-delete-btn" data-index="${todo.index}">Delete</button>
            `;
        }

        if (activeTodos.length === 0) {
            homeTodoList.innerHTML = `<p class="empty-tasks">${homeTodoViewState.query || homeTodoViewState.filter !== 'active' ? 'No tasks match the current filters.' : 'No active tasks yet. Add a task to start your day.'}</p>`;
        } else {
            homeTodoList.innerHTML = activeTodos.map(function (todo) {
                return `<div class="todo-item">${createTodoCard(todo)}</div>`;
            }).join('');
        }

        if (completedTodos.length === 0) {
            homeCompletedList.innerHTML = '<p class="empty-tasks">No completed tasks yet.</p>';
        } else {
            homeCompletedList.innerHTML = completedTodos.map(function (todo) {
                return `<div class="todo-item">${createTodoCard(todo)}</div>`;
            }).join('');
        }
    }

    function buildContributorLeaderboard() {
        return initStoredUsers()
            .map(function (account) {
                const normalizedUsername = String(account.username || '').toLowerCase();
                const problemCount = tasks.filter(task => (task.ownerUsername || '').toLowerCase() === normalizedUsername).length;
                const uploadCount = uploadedFiles.filter(file => (file.ownerUsername || '').toLowerCase() === normalizedUsername).length;
                return {
                    username: account.username,
                    name: account.name || account.username,
                    role: (account.role || account.type || 'STUDENT').toUpperCase(),
                    discipline: account.discipline || 'N/A',
                    problemCount,
                    uploadCount,
                    score: problemCount + uploadCount
                };
            })
            .sort(function (left, right) {
                if (right.score !== left.score) return right.score - left.score;
                if (right.problemCount !== left.problemCount) return right.problemCount - left.problemCount;
                return left.name.localeCompare(right.name);
            })
            .map(function (account, index) {
                const accentPalette = ['#f59e0b', '#2563eb', '#0f766e', '#9333ea', '#dc2626', '#ea580c'];
                const accent = account.role === 'ADMIN' ? '#f59e0b' : accentPalette[index % accentPalette.length];
                return {
                    rank: `#${index + 1}`,
                    username: account.username,
                    name: `${account.name} | ${account.discipline} | ${account.role}`,
                    score: account.score,
                    label: `${account.problemCount} problems | ${account.uploadCount} uploads`,
                    accent
                };
            });
    }

    function displayMembers() {
        if (!contributorsGrid) return;

        classContributors.length = 0;
        buildContributorLeaderboard().forEach(contributor => classContributors.push(contributor));
        contributorsGrid.innerHTML = '';

        if (!classContributors.length) {
            contributorsGrid.innerHTML = '<p class="empty-tasks">No contributors available yet.</p>';
            return;
        }

        contributorsGrid.innerHTML = classContributors.map(function (contributor) {
            return `
                <div class="contributor-top">
                    <span class="contributor-rank">${escapeHtml(contributor.rank)}</span>
                    <div>
                        <h3>${escapeHtml(contributor.username)}</h3>
                        <p>${escapeHtml(contributor.name)}</p>
                    </div>
                </div>
                <div class="contributor-score" style="background:${contributor.accent}1A;color:${contributor.accent}">
                    <span>${escapeHtml(String(contributor.score))}</span>
                    <small>${escapeHtml(contributor.label)}</small>
                </div>
            `;
        }).map(function (markup) {
            return `<div class="contributor-card">${markup}</div>`;
        }).join('');
    }

    homeTodoDateInput.value = new Date().toISOString().split('T')[0];

    homeTodoForm.addEventListener('submit', function (event) {
        event.preventDefault();

        const text = homeTodoInput.value.trim();
        const dueDate = homeTodoDateInput.value;
        const priority = homeTodoPrioritySelect.value;
        if (!text || !dueDate) return;

        homeTodos.push({ text, dueDate, priority, completed: false });
        saveHomeTodos();
        homeTodoInput.value = '';
        homeTodoDateInput.value = new Date().toISOString().split('T')[0];
        homeTodoPrioritySelect.value = 'Normal';
        displayHomeTodos();
    });

    homeTodoSearchInput?.addEventListener('input', function () {
        homeTodoViewState.query = this.value || '';
        displayHomeTodos();
    });

    homeTodoFilterSelect?.addEventListener('change', function () {
        homeTodoViewState.filter = this.value || 'active';
        displayHomeTodos();
    });

    homeTodoSortSelect?.addEventListener('change', function () {
        homeTodoViewState.sort = this.value || 'dueSoon';
        displayHomeTodos();
    });

    profileForm?.addEventListener('submit', function (event) {
        event.preventDefault();
        const nextName = profileNameInput?.value.trim();
        const nextCourse = profileCourseSelect?.value || 'CE';
        if (!nextName) return;

        function commitProfile(profilePicture = currentUser.profilePicture || '') {
            const users = getStoredUsers();
            const userIndex = users.findIndex(user => user.username.toLowerCase() === currentUsername.toLowerCase());
            if (userIndex === -1) return;

            const updatedUser = {
                ...users[userIndex],
                name: nextName,
                discipline: nextCourse,
                profilePicture
            };

            users[userIndex] = updatedUser;
            saveStoredUsers(users);
            syncCurrentUser(updatedUser);
            populateProfileForm();
            profilePictureInput.value = '';
            if (profilePictureName) profilePictureName.textContent = updatedUser.profilePicture ? 'Current photo saved' : 'Keep current photo';
            alert('Profile updated successfully.');
        }

        const selectedImage = profilePictureInput?.files?.[0];
        if (!selectedImage) {
            commitProfile();
            return;
        }

        const reader = new FileReader();
        reader.onload = function () {
            commitProfile(reader.result);
        };
        reader.onerror = function () {
            alert('Could not read the selected profile picture.');
        };
        reader.readAsDataURL(selectedImage);
    });

    adminCreateAccountForm?.addEventListener('submit', function (event) {
        event.preventDefault();
        if (!isAdmin) {
            alert('Admin access only.');
            return;
        }

        const username = adminCreateUsernameInput?.value.trim();
        const name = adminCreateNameInput?.value.trim();
        const password = adminCreatePasswordInput?.value.trim();
        const course = adminCreateCourseSelect?.value || 'CE';
        const role = adminCreateRoleSelect?.value || 'STUDENT';

        if (!username || !name || !password) {
            alert('Please complete all account fields.');
            return;
        }

        const normalizedUsername = username.startsWith('@') ? username : `@${username}`;
        const users = getStoredUsers();
        if (users.some(user => user.username.toLowerCase() === normalizedUsername.toLowerCase())) {
            alert('That username already exists.');
            return;
        }

        users.push({
            username: normalizedUsername,
            password,
            role,
            name,
            discipline: course,
            createdAt: new Date().toLocaleDateString()
        });

        saveStoredUsers(users);
        displayAccountList();
        displayAdminLogs();
        adminCreateAccountForm.reset();
        alert(`Account ${normalizedUsername} created successfully.`);
    });

    folderBackBtn.addEventListener('click', function () {
        folderDetailSection.classList.add('hidden');
        folderSection.classList.remove('hidden');
    });

    function openFolderDetail(folderIndex) {
        const folder = folders[folderIndex];
        if (!folder) return;

        currentFolderIndex = folderIndex;
        folderDetailTitle.textContent = folder.name;
        folderDetailList.innerHTML = '';

        const filesInFolder = uploadedFiles
            .map((file, index) => ({ ...file, index }))
            .filter(file => file.folderIndex === folderIndex && (isAdmin || file.ownerUsername === currentUsername));

        if (filesInFolder.length === 0) {
            folderDetailList.innerHTML = '<p class="empty-folder-detail">No files inside this folder yet.</p>';
        } else {
            folderDetailList.innerHTML = filesInFolder.map(function (file) {
                return `
                    <div class="folder-detail-item-info">
                        <h4>${escapeHtml(file.name || 'Untitled File')}</h4>
                        <p>Course: ${file.discipline || 'Unknown'} • ${file.type || 'Unknown'} • ${Math.round(file.size / 1024)} KB</p>
                    </div>
                    <div class="folder-detail-actions">
                        <button class="review-file-btn" data-index="${file.index}">Review</button>
                        <button class="edit-file-btn" data-index="${file.index}">Edit</button>
                        <button class="delete-file-btn" data-index="${file.index}">Delete</button>
                    </div>
                `;
                folderDetailList.appendChild(item);
            });

            folderDetailList.querySelectorAll('.review-file-btn').forEach(button => {
                button.addEventListener('click', function () {
                    const fileIndex = parseInt(this.getAttribute('data-index'), 10);
                    openFilePreviewModal(fileIndex);
                });
            });

            folderDetailList.querySelectorAll('.edit-file-btn').forEach(button => {
                button.addEventListener('click', function () {
                    const fileIndex = parseInt(this.getAttribute('data-index'), 10);
                    openEditFileModal(fileIndex);
                });
            });

            folderDetailList.querySelectorAll('.delete-file-btn').forEach(button => {
                button.addEventListener('click', function () {
                    const fileIndex = parseInt(this.getAttribute('data-index'), 10);
                    deleteUploadedFile(fileIndex);
                    openFolderDetail(folderIndex);
                });
            });
        }

        folderSection.classList.add('hidden');
        folderDetailSection.classList.remove('hidden');
    }

    function openFilePreviewModal(fileIndex) {
        const uploaded = uploadedFiles[fileIndex];
        if (!uploaded) return;

        previewFileName.textContent = uploaded.name;
        previewFileDetails.textContent = `Course: ${uploaded.discipline || 'Unknown'} • Folder: ${folders[uploaded.folderIndex] ? folders[uploaded.folderIndex].name : 'Unknown'} | Type: ${uploaded.type || 'Unknown'} | Uploaded: ${uploaded.lastModified}`;
        if (uploaded.previewType === 'image' && uploaded.content) {
            previewFileContent.innerHTML = `<img src="${uploaded.content}" alt="${uploaded.name}" style="max-width:100%;max-height:420px;display:block;margin:0 auto;border-radius:12px;">`;
        } else if (uploaded.previewType === 'link' && uploaded.externalUrl) {
            previewFileContent.innerHTML = `<a href="${uploaded.externalUrl}" target="_blank" rel="noopener noreferrer">Open Google Drive Link</a>`;
        } else {
            previewFileContent.textContent = uploaded.content || 'No preview available for this file type.';
        }
        filePreviewModal.style.display = 'block';
    }

    function openEditFileModal(fileIndex) {
        const uploaded = uploadedFiles[fileIndex];
        if (!uploaded) return;

        editingFileIndex = fileIndex;
        editUploadDisciplineSelect.value = uploaded.discipline || 'CE';
        editUploadLessonInput.value = uploaded.lesson || 'General';
        editFileNameDisplay.textContent = `Current file: ${uploaded.name}`;
        editFileUploadInput.value = '';
        editCameraUploadInput.value = '';
        if (editSelectedFileName) editSelectedFileName.textContent = 'No file selected';
        editFileModal.style.display = 'block';
    }

    function deleteUploadedFile(fileIndex) {
        if (!uploadedFiles[fileIndex]) return;
        if (!confirm('Are you sure you want to delete this uploaded file?')) return;

        uploadedFiles.splice(fileIndex, 1);
        saveFiles();
        displayLibrary();
        if (currentFolderIndex !== null && !folderDetailSection.classList.contains('hidden')) {
            openFolderDetail(currentFolderIndex);
        }
    }

    function loadSavedState() {
        const savedTasks = localStorage.getItem(LOCAL_STORAGE_TASKS);
        const savedFiles = localStorage.getItem(LOCAL_STORAGE_FILES);
        const savedActivity = localStorage.getItem(LOCAL_STORAGE_ACTIVITY);
        const savedFolders = localStorage.getItem(LOCAL_STORAGE_FOLDERS);
        const savedHomeTodos = localStorage.getItem(LOCAL_STORAGE_HOME_TODOS);

        if (savedTasks) {
            try {
                let shouldPersistTasks = false;
                JSON.parse(savedTasks).forEach(savedTask => {
                    const beforeNormalize = JSON.stringify(savedTask);
                    tasks.push(normalizeTaskRecord(savedTask));
                    if (beforeNormalize !== JSON.stringify(savedTask)) {
                        shouldPersistTasks = true;
                    }
                });
                if (shouldPersistTasks) {
                    saveTasks();
                }
            } catch (error) {
                console.error('Unable to load saved tasks:', error);
            }
        }

        if (savedFiles) {
            try {
                let shouldPersistFiles = false;
                JSON.parse(savedFiles).forEach(savedFile => {
                    const beforeNormalize = JSON.stringify(savedFile);
                    uploadedFiles.push(normalizeUploadedFileRecord(savedFile));
                    if (beforeNormalize !== JSON.stringify(savedFile)) {
                        shouldPersistFiles = true;
                    }
                });
                if (shouldPersistFiles) {
                    saveFiles();
                }
            } catch (error) {
                console.error('Unable to load saved files:', error);
            }
        }

        if (savedFolders) {
            try {
                JSON.parse(savedFolders).forEach(savedFolder => folders.push(savedFolder));
            } catch (error) {
                console.error('Unable to load saved folders:', error);
            }
        }

        if (savedHomeTodos) {
            try {
                JSON.parse(savedHomeTodos).forEach(savedTodo => homeTodos.push(savedTodo));
            } catch (error) {
                console.error('Unable to load saved home to-dos:', error);
            }
        }

        if (savedActivity) {
            try {
                JSON.parse(savedActivity).forEach(savedItem => {
                    activityLog.push({
                        ...savedItem,
                        time: savedItem.time ? new Date(savedItem.time) : new Date()
                    });
                });
            } catch (error) {
                console.error('Unable to load saved activity:', error);
            }
        }
    }

    function clearLoadedState() {
        tasks.length = 0;
        uploadedFiles.length = 0;
        folders.length = 0;
        homeTodos.length = 0;
        activityLog.length = 0;
        currentFolderIndex = null;
    }

    function saveTasks() {
        localStorage.setItem(LOCAL_STORAGE_TASKS, JSON.stringify(tasks));
        renderWorkspaceOverview();
    }

    function saveFiles() {
        localStorage.setItem(LOCAL_STORAGE_FILES, JSON.stringify(uploadedFiles));
        renderWorkspaceOverview();
    }

    function saveFolders() {
        localStorage.setItem(LOCAL_STORAGE_FOLDERS, JSON.stringify(folders));
        renderWorkspaceOverview();
    }

    function saveHomeTodos() {
        localStorage.setItem(LOCAL_STORAGE_HOME_TODOS, JSON.stringify(homeTodos));
    }

    function refreshDashboard() {
        clearLoadedState();
        loadSavedState();
        displayFolders();
        populateLibraryUploadFolders();
        displayLibrary();
        displayTaskSummary();
        displayHomeTodos();
        displayMembers();
        displayAccountList();
        displayRecentActivity();

        if (refreshDashboardBtn) {
            refreshDashboardBtn.textContent = 'Refreshed';
            refreshDashboardBtn.disabled = true;
            setTimeout(function () {
                refreshDashboardBtn.textContent = 'Refresh Tasks';
                refreshDashboardBtn.disabled = false;
            }, 900);
        }
    }

    function getSelectedFile(...inputs) {
        for (const input of inputs) {
            const file = input?.files?.[0];
            if (file) return file;
        }
        return null;
    }

    function isGoogleDriveLink(value) {
        return /^https?:\/\/(drive\.google\.com|docs\.google\.com)\//i.test(value || '');
    }

    function readFileForPreview(file, onComplete) {
        if (!file) {
            onComplete({ content: '', previewType: 'text', fileType: '' });
            return;
        }

        const fileExtension = file.name.split('.').pop().toLowerCase();
        const textTypes = ['txt', 'md', 'json', 'js', 'css', 'html', 'csv', 'xml'];
        const isText = file.type.startsWith('text/') || textTypes.includes(fileExtension);
        const isImage = file.type.startsWith('image/');

        if (!isText && !isImage) {
            onComplete({
                content: 'Preview not available for this file type.',
                previewType: 'text',
                fileType: file.type || fileExtension
            });
            return;
        }

        const reader = new FileReader();
        reader.onload = function () {
            onComplete({
                content: reader.result,
                previewType: isImage ? 'image' : 'text',
                fileType: file.type || fileExtension
            });
        };
        reader.onerror = function () {
            onComplete({
                content: 'Unable to load preview content.',
                previewType: 'text',
                fileType: file.type || fileExtension
            });
        };

        if (isImage) {
            reader.readAsDataURL(file);
        } else {
            reader.readAsText(file);
        }
    }

    function ensureTaskId(task) {
        if (!task.id) {
            task.id = `task-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
        }
        return task.id;
    }

    function normalizeTaskRecord(task) {
        ensureTaskId(task);
        if (!task.ownerUsername) {
            task.ownerUsername = currentUsername;
        }
        if (!task.attachmentName) {
            task.attachmentName = task.fileName || 'No attachment';
        }
        if (!task.attachmentPreviewType) {
            task.attachmentPreviewType = 'text';
        }
        if (!task.attachmentFileType) {
            task.attachmentFileType = '';
        }
        return task;
    }

    function findTaskIndexByActivity(activity) {
        if (!activity) return -1;

        if (activity.taskId) {
            const directIndex = tasks.findIndex(task => task.id === activity.taskId);
            if (directIndex >= 0) return directIndex;
        }

        if (activity.taskTitle) {
            return tasks.findIndex(task =>
                (task.title || '').toLowerCase() === String(activity.taskTitle).toLowerCase() &&
                (!activity.taskOwnerUsername || task.ownerUsername === activity.taskOwnerUsername)
            );
        }

        return -1;
    }

    function ensureUploadedFileId(file) {
        if (!file.id) {
            file.id = `file-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
        }
        return file.id;
    }

    function normalizeUploadedFileRecord(file) {
        ensureUploadedFileId(file);
        return file;
    }

    function findUploadedFileIndex(fileId) {
        if (!fileId) return -1;
        return uploadedFiles.findIndex(file => file.id === fileId);
    }

    function getTaskAttachmentLabel(task) {
        if (!task.attachmentName || task.attachmentName === 'No file selected' || task.attachmentName === 'No attachment') {
            return 'No attachment';
        }

        if (task.attachmentPreviewType === 'image') {
            return `Image attachment: ${task.attachmentName}`;
        }

        return task.attachmentFileType
            ? `${task.attachmentName} (${task.attachmentFileType})`
            : task.attachmentName;
    }

    function openTaskPostModal(taskId, fallbackIndex = null) {
        let task = tasks.find(item => item.id === taskId);
        if (!task && fallbackIndex !== null && !Number.isNaN(fallbackIndex)) {
            task = tasks[fallbackIndex];
        }
        if (!task) return;
        normalizeTaskRecord(task);

        taskPostTitle.textContent = task.title || 'Problem Post';
        taskPostDetails.textContent = `${task.discipline || 'N/A'} | ${task.topic || 'No topic'} | ${task.lesson || 'No lesson'} | Attachment: ${getTaskAttachmentLabel(task)}`;
        taskPostBody.innerHTML = `
            <div class="task-post-section">
                <strong>Problem Statement</strong>
                <p>${task.notes || 'No working notes.'}</p>
            </div>
            <div class="task-post-section">
                <strong>Problem Photo</strong>
                ${task.problemPhotoContent
                    ? `<img src="${task.problemPhotoContent}" alt="${task.title || 'Problem photo'}" class="task-post-image">`
                    : '<p>No problem photo attached.</p>'}
            </div>
            <div class="task-post-section">
                <strong>Final Answer</strong>
                <p>${task.answer || 'No final answer.'}</p>
            </div>
            <div class="task-post-section">
                <strong>Attachment</strong>
                ${task.attachmentPreviewType === 'image' && task.attachmentContent
                    ? `<img src="${task.attachmentContent}" alt="${task.fileName || 'Attachment'}" class="task-post-image">`
                    : `<p>${getTaskAttachmentLabel(task)}</p><p>${task.attachmentContent || 'No attachment preview available.'}</p>`}
            </div>
        `;
        taskPostModal.style.display = 'block';
    }

    function displayTaskSummary() {
        if (!taskMetricsContainer || !taskSummaryCards) return;

        taskMetricsContainer.innerHTML = '';
        taskSummaryCards.innerHTML = '';

        const visibleItems = tasks
            .map((task, index) => ({ task: normalizeTaskRecord(task), index }))
            .filter(item => isAdmin || item.task.ownerUsername === currentUsername);

        const totalProblems = visibleItems.length;
        const ceProblems = visibleItems.filter(item => item.task.discipline === 'CE').length;
        const eeProblems = visibleItems.filter(item => item.task.discipline === 'EE').length;
        const attachedFiles = visibleItems.filter(item => item.task.attachmentName && item.task.attachmentName !== 'No file selected' && item.task.attachmentName !== 'No attachment').length;

        taskMetricsContainer.innerHTML = `
            <div class="metric-card">
                <h3>${totalProblems}</h3>
                <p>Total Problems</p>
            </div>
            <div class="metric-card">
                <h3>${ceProblems}</h3>
                <p>CE Tasks</p>
            </div>
            <div class="metric-card">
                <h3>${eeProblems}</h3>
                <p>EE Tasks</p>
            </div>
            <div class="metric-card">
                <h3>${attachedFiles}</h3>
                <p>Attachments</p>
            </div>
        `;

        if (visibleItems.length === 0) {
            taskSummaryCards.innerHTML = '<p class="empty-tasks">No problem entries yet. Use the New Problem Entry form below to add your first item.</p>';
            return;
        }

        visibleItems.forEach(({ task, index }) => {
            const taskCard = document.createElement('div');
            taskCard.classList.add('task-card');
            taskCard.innerHTML = `
                <div class="task-card-top">
                    <div>
                        <h3>${task.title}</h3>
                        <p><strong>${task.discipline || 'N/A'}</strong> • ${task.topic} • ${task.lesson}</p>
                    </div>
                </div>
                <div class="task-card-notes">
                    <strong>Problem Statement</strong>
                    <p>${task.notes || 'No working notes.'}</p>
                </div>
                <p class="task-card-meta">Answer: ${task.answer || 'No final answer'} • Attachment: ${getTaskAttachmentLabel(task)}</p>
            `;
            taskCard.innerHTML += `
                <div class="task-card-actions">
                    <button class="task-view-btn" data-task-id="${task.id}" data-index="${index}">View Post</button>
                    <button class="task-delete-btn" data-index="${index}">Delete</button>
                </div>
            `;
            taskSummaryCards.appendChild(taskCard);
        });

        document.querySelectorAll('.task-view-btn').forEach(button => {
            button.addEventListener('click', function () {
                const taskId = this.getAttribute('data-task-id');
                const taskIndex = parseInt(this.getAttribute('data-index'), 10);
                if (taskId) {
                    openTaskPostModal(taskId, taskIndex);
                }
            });
        });

        document.querySelectorAll('.task-delete-btn').forEach(button => {
            button.addEventListener('click', function () {
                const index = parseInt(this.getAttribute('data-index'), 10);
                tasks.splice(index, 1);
                saveTasks();
                displayTaskSummary();
            });
        });
    }

    addLessonBtn.addEventListener('click', function () {
        const newLesson = prompt('Enter a lesson name');
        if (newLesson) {
            const option = document.createElement('option');
            option.value = newLesson;
            option.textContent = newLesson;
            lessonSelect.appendChild(option);
            lessonSelect.value = newLesson;
        }
    });

    function updateSelectedSolutionFileName() {
        const selectedFile = getSelectedFile(solutionUploadInput, solutionCameraUploadInput);
        selectedFileName.textContent = selectedFile ? selectedFile.name : 'No file selected';
    }

    function updateProblemPhotoFileName() {
        const selectedFile = getSelectedFile(problemPhotoUploadInput, problemPhotoCameraUploadInput);
        if (problemPhotoFileName) {
            problemPhotoFileName.textContent = selectedFile ? selectedFile.name : 'No photo selected';
        }
    }

    function updateUploadFileName() {
        const selectedFile = getSelectedFile(fileUploadInput, cameraUploadInput);
        if (uploadFileName) {
            uploadFileName.textContent = selectedFile ? selectedFile.name : 'No file selected';
        }
    }

    function updateEditUploadFileName() {
        const selectedFile = getSelectedFile(editFileUploadInput, editCameraUploadInput);
        if (editSelectedFileName) {
            editSelectedFileName.textContent = selectedFile ? selectedFile.name : 'No file selected';
        }
    }

    function updateLibraryUploadPageFileName() {
        const selectedFile = getSelectedFile(libraryUploadFileInput, libraryUploadCameraInput);
        if (libraryUploadFileName) {
            libraryUploadFileName.textContent = selectedFile ? selectedFile.name : 'No file selected';
        }
    }

    function populateLibraryUploadFolders() {
        if (!libraryUploadFolderSelect) return;
        libraryUploadFolderSelect.innerHTML = '';
        if (!folders.length) {
            libraryUploadFolderSelect.innerHTML = '<option value="">Create a folder first</option>';
            return;
        }

        folders.forEach((folder, index) => {
            const option = document.createElement('option');
            option.value = String(index);
            option.textContent = folder.name;
            libraryUploadFolderSelect.appendChild(option);
        });
    }

    function resolveLibraryUploadFolderIndex() {
        const typedFolderName = normalizeFolderName(libraryUploadFolderNameInput?.value);
        if (typedFolderName) {
            const existingIndex = findFolderIndexByName(typedFolderName);
            if (existingIndex >= 0) {
                return existingIndex;
            }

            folders.push({ name: typedFolderName });
            saveFolders();
            displayFolders();
            populateLibraryUploadFolders();
            const newIndex = folders.length - 1;
            if (libraryUploadFolderSelect) {
                libraryUploadFolderSelect.value = String(newIndex);
            }
            addActivity(`Created folder: ${typedFolderName}`);
            return newIndex;
        }

        const selectedIndex = parseInt(libraryUploadFolderSelect?.value || '', 10);
        return Number.isNaN(selectedIndex) ? -1 : selectedIndex;
    }

    function uploadMaterialToLibrary({ folderIndex, course, lessonName, file, onComplete }) {
        const fileExtension = file.name.split('.').pop().toLowerCase();
        const textTypes = ['txt', 'md', 'json', 'js', 'css', 'html', 'csv', 'xml'];
        const isText = file.type.startsWith('text/') || textTypes.includes(fileExtension);
        const isImage = file.type.startsWith('image/');

        function addUploadedFile(content) {
            const uploadedFile = normalizeUploadedFileRecord({
                folderIndex,
                discipline: course,
                lesson: lessonName,
                name: file.name,
                type: file.type || fileExtension,
                size: file.size,
                lastModified: new Date(file.lastModified).toLocaleString(),
                content: content || 'Preview not available for this file type.',
                previewType: isImage ? 'image' : 'text',
                ownerUsername: currentUsername
            });
            uploadedFiles.push(uploadedFile);
            const uploadedFileIndex = uploadedFiles.length - 1;

            saveFiles();
            addActivity(`Uploaded file: ${file.name} to ${folders[folderIndex].name}`, { type: 'file', fileIndex: uploadedFileIndex, fileId: uploadedFile.id });
            displayLibrary();
            if (typeof onComplete === 'function') onComplete();
        }

        if (isText || isImage) {
            const reader = new FileReader();
            reader.onload = function () {
                addUploadedFile(reader.result);
            };
            reader.onerror = function () {
                addUploadedFile('Unable to load preview content.');
            };
            if (isImage) {
                reader.readAsDataURL(file);
            } else {
                reader.readAsText(file);
            }
            return;
        }

        addUploadedFile('Preview not available for this file type.');
    }

    solutionUploadInput.addEventListener('change', updateSelectedSolutionFileName);
    solutionCameraUploadInput.addEventListener('change', updateSelectedSolutionFileName);
    problemPhotoUploadInput?.addEventListener('change', updateProblemPhotoFileName);
    problemPhotoCameraUploadInput?.addEventListener('change', updateProblemPhotoFileName);
    fileUploadInput.addEventListener('change', updateUploadFileName);
    cameraUploadInput.addEventListener('change', updateUploadFileName);
    editFileUploadInput.addEventListener('change', updateEditUploadFileName);
    editCameraUploadInput.addEventListener('change', updateEditUploadFileName);
    libraryUploadFileInput?.addEventListener('change', updateLibraryUploadPageFileName);
    libraryUploadCameraInput?.addEventListener('change', updateLibraryUploadPageFileName);

    newProblemForm.addEventListener('submit', function (event) {
        event.preventDefault();
        const selectedSolutionFile = getSelectedFile(solutionUploadInput, solutionCameraUploadInput);
        const selectedProblemPhoto = getSelectedFile(problemPhotoUploadInput, problemPhotoCameraUploadInput);
        if (!selectedSolutionFile) {
            alert('Please choose a file or take a photo for the solution before submitting.');
            return;
        }

        readFileForPreview(selectedSolutionFile, function (attachment) {
            if (selectedProblemPhoto) {
                readFileForPreview(selectedProblemPhoto, finishTaskSave);
            } else {
                finishTaskSave({ content: '', previewType: 'text', fileType: '' });
            }

            function finishTaskSave(problemPhoto) {
                const task = {
                    id: `task-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
                    discipline: disciplineSelect.value,
                    topic: topicInput.value.trim(),
                    lesson: lessonSelect.value,
                    title: document.getElementById('problem-title').value.trim(),
                    notes: document.getElementById('problem-notes').value.trim(),
                    answer: document.getElementById('final-answer').value.trim(),
                    fileName: selectedSolutionFile.name,
                    attachmentName: selectedSolutionFile.name,
                    problemPhotoContent: problemPhoto.content,
                    problemPhotoPreviewType: problemPhoto.previewType,
                    attachmentContent: attachment.content,
                    attachmentPreviewType: attachment.previewType,
                    attachmentFileType: attachment.fileType,
                    ownerUsername: currentUsername
                };

                tasks.push(normalizeTaskRecord(task));
                saveTasks();
                addActivity(`Saved problem: ${task.title || 'Untitled Problem'}`, {
                    type: 'task',
                    taskId: task.id,
                    taskTitle: task.title || 'Untitled Problem',
                    taskOwnerUsername: task.ownerUsername
                });
                displayTaskSummary();

                newProblemForm.reset();
                problemPhotoCameraUploadInput.value = '';
                solutionCameraUploadInput.value = '';
                topicInput.value = '';
                selectedFileName.textContent = 'No file selected';
                if (problemPhotoFileName) problemPhotoFileName.textContent = 'No photo selected';
                alert('Problem saved successfully and added to your task summary.');
            }
        });
    });

    // Open Add Folder Modal
    addFolderBtn.addEventListener('click', function () {
        addFolderModal.style.display = 'block';
    });

    // Close Add Folder Modal
    closeFolderModalBtn.addEventListener('click', function () {
        addFolderModal.style.display = 'none';
    });

    // Close File Upload Modal
    closeUploadModalBtn.addEventListener('click', function () {
        uploadFileModal.style.display = 'none';
    });

    // Close File Preview Modal
    closePreviewModalBtn.addEventListener('click', function () {
        filePreviewModal.style.display = 'none';
    });

    closeTaskPostModalBtn?.addEventListener('click', function () {
        taskPostModal.style.display = 'none';
    });

    // Close modal if user clicks outside of it
    window.addEventListener('click', function (event) {
        if (event.target === addFolderModal) {
            addFolderModal.style.display = 'none';
        } else if (event.target === uploadFileModal) {
            uploadFileModal.style.display = 'none';
        } else if (event.target === filePreviewModal) {
            filePreviewModal.style.display = 'none';
        } else if (event.target === taskPostModal) {
            taskPostModal.style.display = 'none';
        } else if (event.target === editFileModal) {
            editFileModal.style.display = 'none';
        }
    });

    closeEditModalBtn.addEventListener('click', function () {
        editFileModal.style.display = 'none';
    });

    editFileForm.addEventListener('submit', function (event) {
        event.preventDefault();
        if (editingFileIndex === null || !uploadedFiles[editingFileIndex]) return;

        const fileRecord = uploadedFiles[editingFileIndex];
        fileRecord.discipline = editUploadDisciplineSelect.value;
        fileRecord.lesson = editUploadLessonInput.value.trim() || 'General';

        function finalizeEdit() {
            saveFiles();
            displayLibrary();
            if (currentFolderIndex !== null && !folderSection.classList.contains('hidden')) {
                openFolderDetail(currentFolderIndex);
            } else if (currentFolderIndex !== null && !folderDetailSection.classList.contains('hidden')) {
                openFolderDetail(currentFolderIndex);
            }
            editFileModal.style.display = 'none';
        }

        const selectedReplacementFile = getSelectedFile(editFileUploadInput, editCameraUploadInput);
        if (!selectedReplacementFile) {
            finalizeEdit();
            return;
        }

        const file = selectedReplacementFile;
        const fileExtension = file.name.split('.').pop().toLowerCase();
        const textTypes = ['txt', 'md', 'json', 'js', 'css', 'html', 'csv', 'xml'];
        const isText = file.type.startsWith('text/') || textTypes.includes(fileExtension);
        const isImage = file.type.startsWith('image/');

        fileRecord.name = file.name;
        fileRecord.type = file.type || fileExtension;
        fileRecord.size = file.size;
        fileRecord.lastModified = new Date(file.lastModified).toLocaleString();

        if (isText || isImage) {
            const reader = new FileReader();
            reader.onload = function () {
                fileRecord.content = reader.result;
                fileRecord.previewType = isImage ? 'image' : 'text';
                finalizeEdit();
            };
            reader.onerror = function () {
                fileRecord.content = 'Unable to load preview content.';
                fileRecord.previewType = 'text';
                finalizeEdit();
            };
            if (isImage) {
                reader.readAsDataURL(file);
            } else {
                reader.readAsText(file);
            }
            return;
        }

        fileRecord.content = 'Preview not available for this file type.';
        fileRecord.previewType = 'text';
        finalizeEdit();
    });

    // Create new folder
    addFolderForm.addEventListener('submit', function (event) {
        event.preventDefault();

        const newFolder = {
            name: folderNameInput.value
        };

        folders.push(newFolder);
        saveFolders();
        addActivity(`Created folder: ${newFolder.name}`);
        displayFolders();
        populateLibraryUploadFolders();
        addFolderModal.style.display = 'none';
        addFolderForm.reset();
    });

    // Open File Upload Modal
    function openFileUploadModal(folderIndex) {
        uploadFileModal.style.display = 'block';
        uploadFileForm.setAttribute('data-folder-index', folderIndex);
    }

    uploadFileForm.addEventListener('submit', function (event) {
        event.preventDefault();

        const folderIndex = parseInt(uploadFileForm.getAttribute('data-folder-index'), 10);
        const file = getSelectedFile(fileUploadInput, cameraUploadInput);

        if (!file || isNaN(folderIndex) || !folders[folderIndex]) {
            alert('Please select a valid folder and file before uploading.');
            return;
        }

        const lessonName = uploadLessonInput?.value.trim() || 'General';
        uploadMaterialToLibrary({
            folderIndex,
            course: uploadDisciplineSelect.value,
            lessonName,
            file,
            onComplete: function () {
                alert(`File ${file.name} uploaded to folder: ${folders[folderIndex].name}`);
                uploadFileModal.style.display = 'none';
                uploadFileForm.reset();
                cameraUploadInput.value = '';
                if (uploadFileName) uploadFileName.textContent = 'No file selected';
            }
        });
    });

    libraryUploadPageForm?.addEventListener('submit', function (event) {
        event.preventDefault();
        const folderIndex = resolveLibraryUploadFolderIndex();
        const file = getSelectedFile(libraryUploadFileInput, libraryUploadCameraInput);
        const driveLink = libraryUploadDriveLinkInput?.value.trim() || '';
        if (isNaN(folderIndex) || !folders[folderIndex]) {
            alert('Please choose a folder or type a new folder name before uploading to the library.');
            return;
        }

        if (!file && !driveLink) {
            alert('Please choose a file, take a photo, or paste a Google Drive link.');
            return;
        }

        if (driveLink && !isGoogleDriveLink(driveLink)) {
            alert('Please enter a valid Google Drive link.');
            return;
        }

        if (driveLink && !file) {
            const uploadedFile = normalizeUploadedFileRecord({
                folderIndex,
                discipline: libraryUploadCourseSelect?.value || 'CE',
                lesson: libraryUploadLessonPageInput?.value.trim() || 'General',
                name: 'Google Drive Material',
                type: 'Google Drive Link',
                size: 0,
                lastModified: new Date().toLocaleString(),
                content: driveLink,
                previewType: 'link',
                externalUrl: driveLink,
                ownerUsername: currentUsername
            });
            uploadedFiles.push(uploadedFile);
            const uploadedFileIndex = uploadedFiles.length - 1;
            saveFiles();
            addActivity('Added Google Drive link to the library', { type: 'file', fileIndex: uploadedFileIndex, fileId: uploadedFile.id });
            displayLibrary();
            libraryUploadPageForm.reset();
            if (libraryUploadFileName) libraryUploadFileName.textContent = 'No file selected';
            if (libraryUploadFolderNameInput) libraryUploadFolderNameInput.value = '';
            populateLibraryUploadFolders();
            showPage('library');
            alert('Google Drive link added to the library successfully.');
            return;
        }

        uploadMaterialToLibrary({
            folderIndex,
            course: libraryUploadCourseSelect?.value || 'CE',
            lessonName: libraryUploadLessonPageInput?.value.trim() || 'General',
            file,
            onComplete: function () {
                libraryUploadPageForm.reset();
                libraryUploadCameraInput.value = '';
                if (libraryUploadFileName) libraryUploadFileName.textContent = 'No file selected';
                if (libraryUploadFolderNameInput) libraryUploadFolderNameInput.value = '';
                populateLibraryUploadFolders();
                showPage('library');
                alert(`File ${file.name} uploaded to the library successfully.`);
            }
        });
    });

    addFolderForm.addEventListener('submit', function (event) {
        event.preventDefault();
        event.stopImmediatePropagation();

        const normalizedName = normalizeFolderName(folderNameInput.value);
        if (!normalizedName) {
            alert('Folder name cannot be empty.');
            return;
        }

        if (findFolderIndexByName(normalizedName) >= 0) {
            alert('A folder with that name already exists.');
            return;
        }

        folders.push({ name: normalizedName });
        saveFolders();
        addActivity(`Created folder: ${normalizedName}`);
        displayFolders();
        populateLibraryUploadFolders();
        addFolderModal.style.display = 'none';
        addFolderForm.reset();
    }, true);

    profileForm?.addEventListener('submit', function () {
        setTimeout(displayMembers, 0);
    });

    adminCreateAccountForm?.addEventListener('submit', function () {
        setTimeout(displayMembers, 0);
    });

    uploadFileForm.addEventListener('submit', function () {
        setTimeout(displayMembers, 0);
    });

    libraryUploadPageForm?.addEventListener('submit', function () {
        setTimeout(displayMembers, 0);
    });

    newProblemForm.addEventListener('submit', function () {
        setTimeout(displayMembers, 0);
    });

    function displayRecentActivity() {
        if (!recentActivityList) return;

        recentActivityList.innerHTML = '';
        if (activityLog.length === 0) {
            recentActivityList.innerHTML = '<p class="empty-activity">No activity yet. Start by adding tasks or uploading material.</p>';
            return;
        }

        const taskIds = new Set(tasks.map(task => task.id));
        recentActivityList.innerHTML = activityLog.map(function (item, index) {
            const canViewTask = item.type === 'task'
                ? findTaskIndexByActivity(item) >= 0
                : Boolean(item.taskId && taskIds.has(item.taskId));
            const canViewFile = item.fileId
                ? findUploadedFileIndex(item.fileId) >= 0
                : (typeof item.fileIndex === 'number' && Boolean(uploadedFiles[item.fileIndex]));
            const canView = canViewTask || canViewFile;
            const timeLabel = item.time instanceof Date
                ? item.time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                : new Date(item.time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

            return `
                <div class="activity-item">
                    <div class="activity-main">
                        <span class="activity-message">${escapeHtml(item.message)}</span>
                        <span class="activity-time">${escapeHtml(timeLabel)}</span>
                    </div>
                    ${canView ? `<button class="activity-view-btn" data-activity-index="${index}">View</button>` : ''}
                </div>
            `;
        }).join('');
    }

    function loadSavedState() {
        const savedTasks = localStorage.getItem(LOCAL_STORAGE_TASKS);
        const savedFiles = localStorage.getItem(LOCAL_STORAGE_FILES);
        const savedActivity = localStorage.getItem(LOCAL_STORAGE_ACTIVITY);
        const savedFolders = localStorage.getItem(LOCAL_STORAGE_FOLDERS);
        const savedHomeTodos = localStorage.getItem(LOCAL_STORAGE_HOME_TODOS);

        if (savedTasks) {
            try {
                let shouldPersistTasks = false;
                JSON.parse(savedTasks).forEach(function (savedTask) {
                    const snapshot = JSON.stringify(savedTask);
                    const normalizedTask = normalizeTaskRecord({ ...savedTask });
                    tasks.push(normalizedTask);
                    if (snapshot !== JSON.stringify(normalizedTask)) {
                        shouldPersistTasks = true;
                    }
                });
                if (shouldPersistTasks) {
                    saveTasks();
                }
            } catch (error) {
                console.error('Unable to load saved tasks:', error);
            }
        }

        if (savedFiles) {
            try {
                let shouldPersistFiles = false;
                JSON.parse(savedFiles).forEach(function (savedFile) {
                    const snapshot = JSON.stringify(savedFile);
                    const normalizedFile = normalizeUploadedFileRecord({ ...savedFile });
                    uploadedFiles.push(normalizedFile);
                    if (snapshot !== JSON.stringify(normalizedFile)) {
                        shouldPersistFiles = true;
                    }
                });
                if (shouldPersistFiles) {
                    saveFiles();
                }
            } catch (error) {
                console.error('Unable to load saved files:', error);
            }
        }

        if (savedFolders) {
            try {
                JSON.parse(savedFolders).forEach(function (savedFolder) {
                    const normalizedName = normalizeFolderName(savedFolder?.name);
                    if (!normalizedName) return;
                    folders.push({ ...savedFolder, name: normalizedName });
                });
            } catch (error) {
                console.error('Unable to load saved folders:', error);
            }
        }

        if (savedHomeTodos) {
            try {
                JSON.parse(savedHomeTodos).forEach(function (savedTodo) {
                    if (!savedTodo?.text || !savedTodo?.dueDate) return;
                    homeTodos.push({
                        text: String(savedTodo.text).trim(),
                        dueDate: savedTodo.dueDate,
                        priority: savedTodo.priority || 'Normal',
                        completed: Boolean(savedTodo.completed)
                    });
                });
            } catch (error) {
                console.error('Unable to load saved home to-dos:', error);
            }
        }

        if (savedActivity) {
            try {
                JSON.parse(savedActivity).forEach(function (savedItem) {
                    activityLog.push({
                        ...savedItem,
                        time: savedItem.time ? new Date(savedItem.time) : new Date()
                    });
                });
            } catch (error) {
                console.error('Unable to load saved activity:', error);
            }
        }
    }

    function uploadMaterialToLibrary({ folderIndex, course, lessonName, file, onComplete }) {
        const fileExtension = file.name.split('.').pop().toLowerCase();
        const textTypes = ['txt', 'md', 'json', 'js', 'css', 'html', 'csv', 'xml'];
        const isText = file.type.startsWith('text/') || textTypes.includes(fileExtension);
        const isImage = file.type.startsWith('image/');

        function addUploadedFile(content) {
            const uploadedFile = normalizeUploadedFileRecord({
                folderIndex,
                discipline: course,
                lesson: lessonName,
                name: file.name,
                type: file.type || fileExtension,
                size: file.size,
                lastModified: new Date(file.lastModified).toLocaleString(),
                content: content || 'Preview not available for this file type.',
                previewType: isImage ? 'image' : 'text',
                ownerUsername: currentUsername
            });
            uploadedFiles.push(uploadedFile);
            const uploadedFileIndex = uploadedFiles.length - 1;

            saveFiles();
            addActivity(`Uploaded file: ${file.name} to ${folders[folderIndex].name}`, { type: 'file', fileIndex: uploadedFileIndex, fileId: uploadedFile.id });
            displayLibrary();
            displayMembers();
            if (typeof onComplete === 'function') onComplete();
        }

        if (isText || isImage) {
            const reader = new FileReader();
            reader.onload = function () {
                addUploadedFile(reader.result);
            };
            reader.onerror = function () {
                addUploadedFile('Unable to load preview content.');
            };
            if (isImage) {
                reader.readAsDataURL(file);
            } else {
                reader.readAsText(file);
            }
            return;
        }

        addUploadedFile('Preview not available for this file type.');
    }

    function openFolderDetail(folderIndex) {
        const folder = folders[folderIndex];
        if (!folder) return;

        currentFolderIndex = folderIndex;
        folderDetailTitle.textContent = folder.name;

        const filesInFolder = uploadedFiles
            .map(function (file, index) {
                return { ...file, index };
            })
            .filter(function (file) {
                return file.folderIndex === folderIndex && (isAdmin || file.ownerUsername === currentUsername);
            });

        folderDetailList.innerHTML = filesInFolder.length
            ? filesInFolder.map(function (file) {
                return `
                    <div class="folder-detail-item">
                        <div class="folder-detail-item-info">
                            <h4>${escapeHtml(file.name || 'Untitled File')}</h4>
                            <p>Course: ${escapeHtml(file.discipline || 'Unknown')} | ${escapeHtml(file.type || 'Unknown')} | ${formatFileSize(file.size)}</p>
                        </div>
                        <div class="folder-detail-actions">
                            <button class="review-file-btn" data-index="${file.index}">Review</button>
                            <button class="edit-file-btn" data-index="${file.index}">Edit</button>
                            <button class="delete-file-btn" data-index="${file.index}">Delete</button>
                        </div>
                    </div>
                `;
            }).join('')
            : '<p class="empty-folder-detail">No files inside this folder yet.</p>';

        folderSection.classList.add('hidden');
        folderDetailSection.classList.remove('hidden');
    }

    function openFilePreviewModal(fileIndex) {
        const uploaded = uploadedFiles[fileIndex];
        if (!uploaded) return;

        previewFileName.textContent = uploaded.name || 'File Preview';
        previewFileDetails.textContent = `Course: ${uploaded.discipline || 'Unknown'} | Folder: ${folders[uploaded.folderIndex] ? folders[uploaded.folderIndex].name : 'Unknown'} | Type: ${uploaded.type || 'Unknown'} | Uploaded: ${uploaded.lastModified}`;

        if (uploaded.previewType === 'image' && isSafeImageSource(uploaded.content)) {
            previewFileContent.innerHTML = `<img src="${escapeHtml(uploaded.content)}" alt="${escapeHtml(uploaded.name || 'Preview image')}" style="max-width:100%;max-height:420px;display:block;margin:0 auto;border-radius:12px;">`;
        } else if (uploaded.previewType === 'link') {
            const safeDriveUrl = getSafeDriveUrl(uploaded.externalUrl || uploaded.content);
            previewFileContent.innerHTML = safeDriveUrl
                ? `<a href="${escapeHtml(safeDriveUrl)}" target="_blank" rel="noopener noreferrer">Open Google Drive Link</a>`
                : 'Saved link is no longer available.';
        } else {
            previewFileContent.textContent = uploaded.content || 'No preview available for this file type.';
        }

        filePreviewModal.style.display = 'block';
    }

    function deleteUploadedFile(fileIndex) {
        const uploadedFile = uploadedFiles[fileIndex];
        if (!uploadedFile) return;
        if (!confirm('Are you sure you want to delete this uploaded file?')) return;

        uploadedFiles.splice(fileIndex, 1);
        saveFiles();
        addActivity(`Deleted file: ${uploadedFile.name || 'Untitled File'}`);
        displayLibrary();
        displayMembers();
        if (currentFolderIndex !== null && !folderDetailSection.classList.contains('hidden')) {
            openFolderDetail(currentFolderIndex);
        }
    }

    function openTaskPostModal(taskId, fallbackIndex = null) {
        let task = tasks.find(item => item.id === taskId);
        if (!task && fallbackIndex !== null && !Number.isNaN(fallbackIndex)) {
            task = tasks[fallbackIndex];
        }
        if (!task) return;
        normalizeTaskRecord(task);

        const problemPhotoMarkup = task.problemPhotoContent && isSafeImageSource(task.problemPhotoContent)
            ? `<img src="${escapeHtml(task.problemPhotoContent)}" alt="${escapeHtml(task.title || 'Problem photo')}" class="task-post-image">`
            : '<p>No problem photo attached.</p>';

        const attachmentMarkup = task.attachmentPreviewType === 'image' && isSafeImageSource(task.attachmentContent)
            ? `<img src="${escapeHtml(task.attachmentContent)}" alt="${escapeHtml(task.fileName || 'Attachment')}" class="task-post-image">`
            : `<p>${escapeHtml(getTaskAttachmentLabel(task))}</p><p>${escapeHtml(task.attachmentContent || 'No attachment preview available.')}</p>`;

        taskPostTitle.textContent = task.title || 'Problem Post';
        taskPostDetails.textContent = `${task.discipline || 'N/A'} | ${task.topic || 'No topic'} | ${task.lesson || 'No lesson'} | Attachment: ${getTaskAttachmentLabel(task)}`;
        taskPostBody.innerHTML = `
            <div class="task-post-section">
                <strong>Problem Statement</strong>
                <p>${escapeHtml(task.notes || 'No working notes.')}</p>
            </div>
            <div class="task-post-section">
                <strong>Problem Photo</strong>
                ${problemPhotoMarkup}
            </div>
            <div class="task-post-section">
                <strong>Final Answer</strong>
                <p>${escapeHtml(task.answer || 'No final answer.')}</p>
            </div>
            <div class="task-post-section">
                <strong>Attachment</strong>
                ${attachmentMarkup}
            </div>
        `;
        taskPostModal.style.display = 'block';
    }

    function removeTaskAtIndex(index) {
        const task = tasks[index];
        if (!task) return;
        if (!confirm(`Delete ${task.title || 'this problem'}?`)) return;

        tasks.splice(index, 1);
        saveTasks();
        addActivity(`Deleted problem: ${task.title || 'Untitled Problem'}`, {
            type: 'task',
            taskTitle: task.title || 'Untitled Problem',
            taskOwnerUsername: task.ownerUsername
        });
        displayTaskSummary();
        displayMembers();
    }

    function displayTaskSummary() {
        if (!taskMetricsContainer || !taskSummaryCards) return;

        const visibleItems = tasks
            .map(function (task, index) {
                return { task: normalizeTaskRecord(task), index };
            })
            .filter(function (item) {
                return isAdmin || item.task.ownerUsername === currentUsername;
            });

        const totalProblems = visibleItems.length;
        const ceProblems = visibleItems.filter(item => item.task.discipline === 'CE').length;
        const eeProblems = visibleItems.filter(item => item.task.discipline === 'EE').length;
        const attachedFiles = visibleItems.filter(function (item) {
            return item.task.attachmentName && item.task.attachmentName !== 'No file selected' && item.task.attachmentName !== 'No attachment';
        }).length;

        taskMetricsContainer.innerHTML = `
            <div class="metric-card">
                <h3>${totalProblems}</h3>
                <p>Total Problems</p>
            </div>
            <div class="metric-card">
                <h3>${ceProblems}</h3>
                <p>CE Tasks</p>
            </div>
            <div class="metric-card">
                <h3>${eeProblems}</h3>
                <p>EE Tasks</p>
            </div>
            <div class="metric-card">
                <h3>${attachedFiles}</h3>
                <p>Attachments</p>
            </div>
        `;

        if (!visibleItems.length) {
            taskSummaryCards.innerHTML = '<p class="empty-tasks">No problem entries yet. Use the New Problem Entry form below to add your first item.</p>';
            return;
        }

        taskSummaryCards.innerHTML = visibleItems.map(function ({ task, index }) {
            return `
                <div class="task-card">
                    <div class="task-card-top">
                        <div>
                            <h3>${escapeHtml(task.title || 'Untitled Problem')}</h3>
                            <p><strong>${escapeHtml(task.discipline || 'N/A')}</strong> | ${escapeHtml(task.topic || 'No topic')} | ${escapeHtml(task.lesson || 'No lesson')}</p>
                        </div>
                    </div>
                    <div class="task-card-notes">
                        <strong>Problem Statement</strong>
                        <p>${escapeHtml(task.notes || 'No working notes.')}</p>
                    </div>
                    <p class="task-card-meta">Answer: ${escapeHtml(task.answer || 'No final answer')} | Attachment: ${escapeHtml(getTaskAttachmentLabel(task))}</p>
                    <div class="task-card-actions">
                        <button class="task-view-btn" data-task-id="${task.id}" data-index="${index}">View Post</button>
                        <button class="task-delete-btn" data-index="${index}">Delete</button>
                    </div>
                </div>
            `;
        }).join('');
    }

    function displayAdminLogs() {
        if (!adminAccountLogs) return;
        adminAccountLogs.innerHTML = '';
        adminAccountLogs.hidden = true;
    }

    function displayAccountList() {
        if (!accountListContainer) return;
        accountListContainer.innerHTML = '';
        accountListContainer.hidden = true;
    }

    function displayMembers() {
        if (!contributorsGrid) return;

        const totalContributions = tasks.length + uploadedFiles.length;
        const pendingTodos = homeTodos.filter(todo => !todo.completed).length;
        const completedTodos = homeTodos.filter(todo => todo.completed).length;
        const completionRate = homeTodos.length ? Math.round((completedTodos / homeTodos.length) * 100) : 0;
        const attachmentCount = tasks.filter(task => task.attachmentName && task.attachmentName !== 'No attachment' && task.attachmentName !== 'No file selected').length;
        const ceItems = tasks.filter(task => task.discipline === 'CE').length + uploadedFiles.filter(file => file.discipline === 'CE').length;
        const eeItems = tasks.filter(task => task.discipline === 'EE').length + uploadedFiles.filter(file => file.discipline === 'EE').length;
        const courseTotal = ceItems + eeItems;
        const cePercent = courseTotal ? Math.round((ceItems / courseTotal) * 100) : 0;
        const eePercent = courseTotal ? 100 - cePercent : 0;
        const problemPercent = totalContributions ? Math.round((tasks.length / totalContributions) * 100) : 0;
        const uploadPercent = totalContributions ? 100 - problemPercent : 0;
        const activeDays = new Set(activityLog.map(function (item) {
            const date = item.time instanceof Date ? item.time : new Date(item.time);
            return Number.isNaN(date.getTime()) ? '' : date.toDateString();
        }).filter(Boolean)).size;
        const nextTodo = homeTodos
            .filter(todo => !todo.completed && todo.dueDate)
            .sort(function (left, right) {
                return new Date(left.dueDate) - new Date(right.dueDate);
            })[0];
        const flowScore = (tasks.length * 3) + (uploadedFiles.length * 2) + completedTodos;
        const recentActivity = activityLog.slice(0, 4);

        const cards = [
            {
                title: 'Class Contribution',
                value: String(totalContributions),
                detail: `${tasks.length} problem entr${tasks.length === 1 ? 'y' : 'ies'} and ${uploadedFiles.length} library upload${uploadedFiles.length === 1 ? '' : 's'} saved so far.`
            },
            {
                title: 'Flow Score',
                value: String(flowScore),
                detail: 'Built from saved problems, uploads, and completed focus items.'
            },
            {
                title: 'Saved Problems',
                value: String(tasks.length),
                detail: `${attachmentCount} entries include attachments ready for review.`
            },
            {
                title: 'Library Depth',
                value: String(uploadedFiles.length),
                detail: `${folders.length} folder${folders.length === 1 ? '' : 's'} keeping materials organized.`
            },
            {
                title: 'Focus Queue',
                value: String(pendingTodos),
                detail: `${completedTodos} completed task${completedTodos === 1 ? '' : 's'} already closed out.`
            },
            {
                title: 'Completion Rate',
                value: `${completionRate}%`,
                detail: homeTodos.length ? 'Based on your current task board progress.' : 'Add tasks to start tracking completion rhythm.'
            },
            {
                title: 'Course Mix',
                value: `${ceItems} | ${eeItems}`,
                detail: 'CE items first, EE items second, for a quick balance check.'
            },
            {
                title: 'Active Days',
                value: String(activeDays),
                detail: 'Counts the number of days with saved activity in this workspace.'
            },
            {
                title: 'Next Deadline',
                value: nextTodo ? formatDate(nextTodo.dueDate) : 'Clear',
                detail: nextTodo ? escapeHtml(nextTodo.text) : 'No pending due dates right now.'
            }
        ];

        const cardMarkup = cards.map(function (card) {
            return `
                <article class="insight-card">
                    <span class="insight-label">${escapeHtml(card.title)}</span>
                    <strong class="insight-value">${escapeHtml(card.value)}</strong>
                    <p class="insight-detail">${escapeHtml(card.detail)}</p>
                </article>
            `;
        }).join('');

        const recentMarkup = recentActivity.length
            ? recentActivity.map(function (item) {
                const timeLabel = item.time instanceof Date
                    ? item.time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                    : new Date(item.time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
                return `
                    <div class="insight-list-item">
                        <span>${escapeHtml(item.message)}</span>
                        <small>${escapeHtml(timeLabel)}</small>
                    </div>
                `;
            }).join('')
            : '<p class="insight-empty">No recent activity yet. Start by adding a task or uploading a file.</p>';

        const contributionBreakdown = [
            {
                label: 'Problem Entries',
                count: tasks.length,
                percent: problemPercent,
                accentClass: 'accent-problem'
            },
            {
                label: 'Library Uploads',
                count: uploadedFiles.length,
                percent: uploadPercent,
                accentClass: 'accent-upload'
            },
            {
                label: 'CE Contribution',
                count: ceItems,
                percent: cePercent,
                accentClass: 'accent-ce'
            },
            {
                label: 'EE Contribution',
                count: eeItems,
                percent: eePercent,
                accentClass: 'accent-ee'
            }
        ].map(function (item) {
            return `
                <div class="contribution-row">
                    <div class="contribution-meta">
                        <span>${escapeHtml(item.label)}</span>
                        <strong>${escapeHtml(String(item.count))}</strong>
                    </div>
                    <div class="contribution-bar">
                        <span class="contribution-fill ${item.accentClass}" style="width:${item.percent}%"></span>
                    </div>
                    <small class="contribution-caption">${escapeHtml(String(item.percent))}% of the current mix</small>
                </div>
            `;
        }).join('');

        contributorsGrid.innerHTML = `
            ${cardMarkup}
            <article class="insight-card insight-card-wide">
                <span class="insight-label">Contribution Breakdown</span>
                <strong class="insight-value">Class Output Mix</strong>
                <div class="contribution-stack">
                    ${contributionBreakdown}
                </div>
            </article>
            <article class="insight-card insight-card-wide">
                <span class="insight-label">Recent Momentum</span>
                <strong class="insight-value">Live Activity</strong>
                <div class="insight-list">
                    ${recentMarkup}
                </div>
            </article>
        `;
    }

    function getTaskCreatedAt(task, fallbackIndex = 0) {
        const match = String(task?.id || '').match(/^task-(\d+)-/);
        return match ? Number(match[1]) : fallbackIndex;
    }

    function taskHasAttachment(task) {
        return Boolean(task.attachmentName && task.attachmentName !== 'No file selected' && task.attachmentName !== 'No attachment');
    }

    function getVisibleTaskItems() {
        const query = taskViewState.query.trim().toLowerCase();

        return tasks
            .map((task, index) => ({ task: normalizeTaskRecord(task), index }))
            .filter(function (item) {
                if (!isAdmin && item.task.ownerUsername !== currentUsername) return false;
                if (taskViewState.course !== 'All' && item.task.discipline !== taskViewState.course) return false;
                if (taskViewState.attachment === 'with' && !taskHasAttachment(item.task)) return false;
                if (taskViewState.attachment === 'without' && taskHasAttachment(item.task)) return false;

                const searchable = `${item.task.title || ''} ${item.task.topic || ''} ${item.task.lesson || ''} ${item.task.notes || ''} ${item.task.answer || ''}`.toLowerCase();
                return !query || searchable.includes(query);
            })
            .sort(function (left, right) {
                if (taskViewState.sort === 'title') {
                    return String(left.task.title || '').localeCompare(String(right.task.title || ''));
                }
                if (taskViewState.sort === 'course') {
                    return `${left.task.discipline || ''}${left.task.title || ''}`.localeCompare(`${right.task.discipline || ''}${right.task.title || ''}`);
                }
                if (taskViewState.sort === 'lesson') {
                    return `${left.task.lesson || ''}${left.task.title || ''}`.localeCompare(`${right.task.lesson || ''}${right.task.title || ''}`);
                }
                return getTaskCreatedAt(right.task, right.index) - getTaskCreatedAt(left.task, left.index);
            });
    }

    function renderTaskSpotlight(visibleItems) {
        if (!taskSpotlightTitle || !taskSpotlightCopy) return;

        if (!visibleItems.length) {
            taskSpotlightTitle.textContent = 'No saved problems yet';
            taskSpotlightCopy.textContent = 'Your strongest problem entry, review target, or latest solved item will appear here.';
            return;
        }

        const attachmentCandidate = visibleItems.find(function (item) {
            return taskHasAttachment(item.task);
        });
        const spotlight = attachmentCandidate || visibleItems[0];

        taskSpotlightTitle.textContent = spotlight.task.title || 'Untitled Problem';
        taskSpotlightCopy.textContent = `${spotlight.task.discipline || 'N/A'} | ${spotlight.task.topic || 'No topic'} | ${spotlight.task.lesson || 'No lesson'} | ${taskHasAttachment(spotlight.task) ? 'Attachment ready for review.' : 'No attachment yet, but notes are saved.'}`;
    }

    function openTaskPostModal(taskId, fallbackIndex = null) {
        let task = tasks.find(item => item.id === taskId);
        if (!task && fallbackIndex !== null && !Number.isNaN(fallbackIndex)) {
            task = tasks[fallbackIndex];
        }
        if (!task) return;
        normalizeTaskRecord(task);

        const problemPhotoMarkup = task.problemPhotoContent && isSafeImageSource(task.problemPhotoContent)
            ? `<img src="${escapeHtml(task.problemPhotoContent)}" alt="${escapeHtml(task.title || 'Problem photo')}" class="task-post-image">`
            : '<p>No problem photo attached.</p>';
        const attachmentMarkup = task.attachmentPreviewType === 'image' && isSafeImageSource(task.attachmentContent)
            ? `<img src="${escapeHtml(task.attachmentContent)}" alt="${escapeHtml(task.fileName || 'Attachment')}" class="task-post-image">`
            : `<p>${escapeHtml(getTaskAttachmentLabel(task))}</p><p>${escapeHtml(task.attachmentContent || 'No attachment preview available.')}</p>`;

        taskPostTitle.textContent = task.title || 'Problem Post';
        taskPostDetails.textContent = `${task.discipline || 'N/A'} | ${task.topic || 'No topic'} | ${task.lesson || 'No lesson'} | Attachment: ${getTaskAttachmentLabel(task)}`;
        taskPostBody.innerHTML = `
            <div class="task-post-section">
                <strong>Problem Statement</strong>
                <p>${escapeHtml(task.notes || 'No working notes.')}</p>
            </div>
            <div class="task-post-section">
                <strong>Problem Photo</strong>
                ${problemPhotoMarkup}
            </div>
            <div class="task-post-section">
                <strong>Final Answer</strong>
                <p>${escapeHtml(task.answer || 'No final answer.')}</p>
            </div>
            <div class="task-post-section">
                <strong>Attachment</strong>
                ${attachmentMarkup}
            </div>
        `;
        taskPostModal.style.display = 'block';
    }

    function displayTaskSummary() {
        if (!taskMetricsContainer || !taskSummaryCards) return;

        const visibleItems = getVisibleTaskItems();
        const totalProblems = visibleItems.length;
        const ceProblems = visibleItems.filter(item => item.task.discipline === 'CE').length;
        const eeProblems = visibleItems.filter(item => item.task.discipline === 'EE').length;
        const attachedFiles = visibleItems.filter(item => taskHasAttachment(item.task)).length;

        renderTaskSpotlight(visibleItems);

        taskMetricsContainer.innerHTML = `
            <div class="metric-card">
                <h3>${totalProblems}</h3>
                <p>Total Problems</p>
            </div>
            <div class="metric-card">
                <h3>${ceProblems}</h3>
                <p>CE Tasks</p>
            </div>
            <div class="metric-card">
                <h3>${eeProblems}</h3>
                <p>EE Tasks</p>
            </div>
            <div class="metric-card">
                <h3>${attachedFiles}</h3>
                <p>Attachments</p>
            </div>
        `;

        if (!visibleItems.length) {
            taskSummaryCards.innerHTML = `<p class="empty-tasks">${taskViewState.query || taskViewState.course !== 'All' || taskViewState.attachment !== 'all' ? 'No problem entries match the current filters.' : 'No problem entries yet. Use the New Problem Entry form below to add your first item.'}</p>`;
            return;
        }

        taskSummaryCards.innerHTML = visibleItems.map(function ({ task, index }) {
            return `
                <div class="task-card">
                    <div class="task-card-top">
                        <div>
                            <h3>${escapeHtml(task.title || 'Untitled Problem')}</h3>
                            <p><strong>${escapeHtml(task.discipline || 'N/A')}</strong> | ${escapeHtml(task.topic || 'No topic')} | ${escapeHtml(task.lesson || 'No lesson')}</p>
                        </div>
                        <span class="task-card-badge">${taskHasAttachment(task) ? 'Attachment Ready' : 'Notes Only'}</span>
                    </div>
                    <div class="task-card-notes">
                        <strong>Problem Statement</strong>
                        <p>${escapeHtml(task.notes || 'No working notes.')}</p>
                    </div>
                    <p class="task-card-meta">Answer: ${escapeHtml(task.answer || 'No final answer')} | Attachment: ${escapeHtml(getTaskAttachmentLabel(task))}</p>
                    <div class="task-card-actions">
                        <button class="task-view-btn" data-task-id="${task.id}" data-index="${index}">View Post</button>
                        <button class="task-delete-btn" data-index="${index}">Delete</button>
                    </div>
                </div>
            `;
        }).join('');
    }

    taskSearchInput?.addEventListener('input', function () {
        taskViewState.query = this.value || '';
        displayTaskSummary();
    });

    taskCourseFilter?.addEventListener('change', function () {
        taskViewState.course = this.value || 'All';
        displayTaskSummary();
    });

    taskAttachmentFilter?.addEventListener('change', function () {
        taskViewState.attachment = this.value || 'all';
        displayTaskSummary();
    });

    taskSortSelect?.addEventListener('change', function () {
        taskViewState.sort = this.value || 'newest';
        displayTaskSummary();
    });

    // Initial folder, library, task summary, and home displays
    loadSavedState();
    displayFolders();
    populateLibraryUploadFolders();
    displayLibrary();
    displayTaskSummary();
    displayHomeTodos();
    displayMembers();
    displayAccountList();
    showPage('home');
});
