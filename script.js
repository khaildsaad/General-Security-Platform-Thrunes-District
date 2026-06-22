document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    const requestList = [
        { id: 1, name: 'محمد السعيد', status: 'pending', age: 24, experience: 'سنة', discordId: '1327693951712497859', reason: 'أريد المساعدة' },
        { id: 2, name: 'سلمان الحربي', status: 'accepted', age: 29, experience: '3 سنوات', discordId: '1327693951712497860', reason: 'لخدمة المجتمع' },
        { id: 3, name: 'يوسف الشمري', status: 'pending', age: 22, experience: '6 أشهر', discordId: '1327693951712497861', reason: 'أريد تجربة جديدة' }
    ];

    const totalRequestsEl = document.getElementById('totalRequests');
    const acceptedRequestsEl = document.getElementById('acceptedRequests');
    const pendingRequestsEl = document.getElementById('pendingRequests');
    const applicantsListEl = document.getElementById('applicantsList');
    const statisticsContent = document.getElementById('statisticsContent');
    const topNotice = document.getElementById('topNotice');
    const adminNameEl = document.getElementById('adminName');
    const logoutBtn = document.getElementById('logoutBtn');

    function renderStatistics() {
        const total = requestList.length;
        const accepted = requestList.filter(r => r.status === 'accepted').length;
        const pending = requestList.filter(r => r.status === 'pending').length;

        if (totalRequestsEl) totalRequestsEl.textContent = total;
        if (acceptedRequestsEl) acceptedRequestsEl.textContent = accepted;
        if (pendingRequestsEl) pendingRequestsEl.textContent = pending;

        if (applicantsListEl) {
            applicantsListEl.innerHTML = '';
            requestList.forEach(request => {
                const li = document.createElement('li');
                li.className = 'applicant-item';

                const info = document.createElement('div');
                info.className = 'applicant-info';
                info.innerHTML = `
                    <strong>${request.name}</strong>
                    <span>الحالة: <strong>${request.status === 'accepted' ? 'مقبول' : request.status === 'rejected' ? 'مرفوض' : 'معلقة'}</strong></span>
                    <span>العمر: ${request.age}</span>
                    <span>الخبرة: ${request.experience}</span>
                    <span>Discord: ${request.discordId}</span>
                `;

                const actions = document.createElement('div');
                actions.className = 'applicant-actions';

                if (request.status !== 'accepted') {
                    const acceptBtn = document.createElement('button');
                    acceptBtn.type = 'button';
                    acceptBtn.className = 'btn btn-primary small';
                    acceptBtn.textContent = 'قبول';
                    acceptBtn.addEventListener('click', () => {
                        request.status = 'accepted';
                        renderStatistics();
                        if (topNotice) {
                            topNotice.textContent = 'تم قبول طلبك';
                            topNotice.classList.remove('hidden');
                            setTimeout(() => {
                                topNotice.classList.add('hidden');
                            }, 1800);
                        }
                    });
                    actions.appendChild(acceptBtn);
                }

                if (request.status !== 'rejected') {
                    const rejectBtn = document.createElement('button');
                    rejectBtn.type = 'button';
                    rejectBtn.className = 'btn btn-outline small';
                    rejectBtn.textContent = 'رفض';
                    rejectBtn.addEventListener('click', () => {
                        request.status = 'rejected';
                        renderStatistics();
                    });
                    actions.appendChild(rejectBtn);
                }

                const deleteBtn = document.createElement('button');
                deleteBtn.type = 'button';
                deleteBtn.className = 'btn btn-danger small';
                deleteBtn.textContent = 'حذف';
                deleteBtn.addEventListener('click', () => {
                    const index = requestList.findIndex(item => item.id === request.id);
                    if (index !== -1) {
                        requestList.splice(index, 1);
                        renderStatistics();
                    }
                });
                actions.appendChild(deleteBtn);

                li.appendChild(info);
                li.appendChild(actions);
                applicantsListEl.appendChild(li);
            });
        }
    }

    function showStatisticsSection() {
        if (statisticsContent) {
            statisticsContent.classList.remove('hidden');
        }
    }

    function hideStatisticsSection() {
        if (statisticsContent) {
            statisticsContent.classList.add('hidden');
        }
    }

    function logoutAdmin() {
        hideStatisticsSection();
        if (adminNameEl) adminNameEl.textContent = 'admin';
        if (topNotice) topNotice.classList.add('hidden');
    }

    hideStatisticsSection();
    renderStatistics();

    const recruitmentForm = document.getElementById('recruitmentForm');
    if (recruitmentForm) {
        recruitmentForm.onsubmit = function(e) {
            e.preventDefault();
            const name = document.getElementById('applicantName').value.trim();
            const age = document.getElementById('applicantAge').value.trim();
            const experience = document.getElementById('applicantExperience').value.trim();
            const discordId = document.getElementById('applicantDiscord').value.trim();
            const reason = document.getElementById('applicantReason').value.trim();

            if (name && age && experience && discordId) {
                const nextId = requestList.length ? Math.max(...requestList.map(r => r.id)) + 1 : 1;
                requestList.push({ id: nextId, name, status: 'pending', age, experience, discordId, reason });
                renderStatistics();
                alert('تم استلام طلبك بنجاح! سيتم التواصل معك عبر الدسكورد.');
                this.reset();
            } else {
                alert('يرجى تعبئة جميع الحقول المطلوبة بشكل صحيح.');
            }
        };
    }

    const adminLoginForm = document.getElementById('adminLoginForm');
    const loginMessage = document.getElementById('loginMessage');
    if (adminLoginForm) {
        adminLoginForm.onsubmit = function(e) {
            e.preventDefault();

            const password = document.getElementById('loginPassword').value.trim();
            const username = document.getElementById('loginUsername').value.trim();

            if (!username) {
                loginMessage.textContent = 'يرجى إدخال اسم مستخدم.';
                loginMessage.className = 'login-message error';
                return;
            }

            if (password === 'admin1212') {
                loginMessage.textContent = `مرحباً ${username}! تم تسجيل الدخول بنجاح.`;
                loginMessage.className = 'login-message success';
                if (adminNameEl) adminNameEl.textContent = username;
                showStatisticsSection();
                renderStatistics();
                const target = document.getElementById('statistics');
                if (target) target.scrollIntoView({ behavior: 'smooth' });
                adminLoginForm.reset();
            } else {
                loginMessage.textContent = 'كلمة المرور غير صحيحة. يرجى المحاولة مرة أخرى.';
                loginMessage.className = 'login-message error';
            }
        };
    }

    if (logoutBtn) {
        logoutBtn.addEventListener('click', function() {
            logoutAdmin();
        });
    }
});
