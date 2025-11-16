// قاعدة بيانات المستخدمين
const users = {
    // التلاميذ
    "elasri": { 
        password: "Elasri2024!", 
        name: "El asri", 
        role: "student",
        email: "elasri@tcs-islamique.com"
    },
    "lamrisi": { 
        password: "Lamrisi2024!", 
        name: "Lamrisi", 
        role: "student",
        email: "lamrisi@tcs-islamique.com"
    },
    "hjaoui": { 
        password: "Hjaoui2024!", 
        name: "Hjaoui", 
        role: "student",
        email: "hjaoui@tcs-islamique.com"
    },
    "kassimi": { 
        password: "Kassimi2024!", 
        name: "Kassimi", 
        role: "student",
        email: "kassimi@tcs-islamique.com"
    },
    "elalouani": { 
        password: "Elalouani2024!", 
        name: "Elalouani", 
        role: "student",
        email: "elalouani@tcs-islamique.com"
    },
    "elassemy": { 
        password: "Elassemy2024!", 
        name: "Elassemy", 
        role: "student",
        email: "elassemy@tcs-islamique.com"
    },
    "aitaissa": { 
        password: "Aitaissa2024!", 
        name: "Ait aissa", 
        role: "student",
        email: "aitaissa@tcs-islamique.com"
    },
    "aitoubi": { 
        password: "Aitoubi2024!", 
        name: "Aitoubi", 
        role: "student",
        email: "aitoubi@tcs-islamique.com"
    },
    "aboulasri": { 
        password: "Aboulasri2024!", 
        name: "Aboulasri", 
        role: "student",
        email: "aboulasri@tcs-islamique.com"
    },
    "bakka": { 
        password: "Bakka2024!", 
        name: "Bakka", 
        role: "student",
        email: "bakka@tcs-islamique.com"
    },
    "mahboub": { 
        password: "Mahboub2024!", 
        name: "Mahboub", 
        role: "student",
        email: "mahboub@tcs-islamique.com"
    },
    
    // الأستاذ
    "prof": { 
        password: "Prof2024!", 
        name: "الأستاذ", 
        role: "teacher",
        email: "prof@tcs-islamique.com"
    },
    
    // المسؤول
    "adminlhh": { 
        password: "Admin2024!", 
        name: "المسؤول", 
        role: "admin",
        email: "adminlhh@tcs-islamique.com"
    }
};

// المشاريع المخزنة
let projects = [];
let quranProjects = [];
let valuesProjects = [];
let magazineArticles = [];

// عناصر DOM
const loginScreen = document.getElementById('loginScreen');
const mainSite = document.getElementById('mainSite');
const loginForm = document.getElementById('userLoginForm');
const loginMessage = document.getElementById('loginMessage');
const uploadForm = document.getElementById('uploadForm');
const uploadMessage = document.getElementById('uploadMessage');
const projectsList = document.getElementById('projectsList');
const myProjectsList = document.getElementById('myProjectsList');
const fileUploadArea = document.getElementById('fileUploadArea');
const fileUpload = document.getElementById('fileUpload');
const fileInfo = document.getElementById('fileInfo');
const userName = document.getElementById('userName');
const userRoleDisplay = document.getElementById('userRoleDisplay');
const welcomeTitle = document.getElementById('welcomeTitle');
const projectsCount = document.getElementById('projectsCount');
const magazineCount = document.getElementById('magazineCount');
const adminProjectsCount = document.getElementById('adminProjectsCount');
const adminMagazineCount = document.getElementById('adminMagazineCount');
const adminProjectsList = document.getElementById('adminProjectsList');
const adminMagazineList = document.getElementById('adminMagazineList');
const gradingProjectsList = document.getElementById('gradingProjectsList');
const uploadLink = document.getElementById('uploadLink');
const myProjectsLink = document.getElementById('myProjectsLink');
const adminLink = document.getElementById('adminLink');
const gradingLink = document.getElementById('gradingLink');
const adminSection = document.getElementById('admin');
const gradingSection = document.getElementById('grading');
const logoutBtn = document.getElementById('logoutBtn');

// عناصر القرآن الكريم
const quranUploadForm = document.getElementById('quranUploadForm');
const quranUploadMessage = document.getElementById('quranUploadMessage');
const quranProjectsList = document.getElementById('quranProjectsList');
const quranFileUploadArea = document.getElementById('quranFileUploadArea');
const quranFileUpload = document.getElementById('quranFileUpload');
const quranFileInfo = document.getElementById('quranFileInfo');

// عناصر المداخل
const valuesUploadForm = document.getElementById('valuesUploadForm');
const valuesUploadMessage = document.getElementById('valuesUploadMessage');
const valuesProjectsList = document.getElementById('valuesProjectsList');
const valueFileUploadArea = document.getElementById('valueFileUploadArea');
const valueFileUpload = document.getElementById('valueFileUpload');
const valueFileInfo = document.getElementById('valueFileInfo');

// عناصر المجلة المدرسية
const magazineUploadForm = document.getElementById('magazineUploadForm');
const magazineUploadMessage = document.getElementById('magazineUploadMessage');
const magazineArticlesList = document.getElementById('magazineArticlesList');
const magazineFileUploadArea = document.getElementById('magazineFileUploadArea');
const magazineFileUpload = document.getElementById('magazineFileUpload');
const magazineFileInfo = document.getElementById('magazineFileInfo');

// المستخدم الحالي
let currentUser = null;

// تهيئة التطبيق
document.addEventListener('DOMContentLoaded', function() {
    loadProjects();
    loadQuranProjects();
    loadValuesProjects();
    loadMagazineArticles();
    setupEventListeners();
    checkExistingLogin();
});

// إعداد مستمعي الأحداث
function setupEventListeners() {
    // تسجيل الدخول
    loginForm.addEventListener('submit', handleLogin);
    
    // رفع المشاريع
    uploadForm.addEventListener('submit', handleProjectUpload);
    
    // رفع مشاريع القرآن
    quranUploadForm.addEventListener('submit', handleQuranUpload);
    
    // رفع مشاريع المداخل
    valuesUploadForm.addEventListener('submit', handleValuesUpload);
    
    // رفع مقالات المجلة
    magazineUploadForm.addEventListener('submit', handleMagazineUpload);
    
    // تحميل الملفات
    fileUploadArea.addEventListener('click', () => fileUpload.click());
    fileUpload.addEventListener('change', handleFileSelect);
    
    quranFileUploadArea.addEventListener('click', () => quranFileUpload.click());
    quranFileUpload.addEventListener('change', handleQuranFileSelect);
    
    valueFileUploadArea.addEventListener('click', () => valueFileUpload.click());
    valueFileUpload.addEventListener('change', handleValueFileSelect);
    
    magazineFileUploadArea.addEventListener('click', () => magazineFileUpload.click());
    magazineFileUpload.addEventListener('change', handleMagazineFileSelect);
    
    // تسجيل الخروج
    logoutBtn.addEventListener('click', handleLogout);
    
    // الفلترة
    setupFilterButtons();
    setupValuesFilterButtons();
    setupMagazineFilterButtons();
    setupMyProjectsFilterButtons();
    
    // سحب وإفلات الملفات
    setupDragAndDrop();
}

// إعداد سحب وإفلات الملفات
function setupDragAndDrop() {
    setupDragArea(fileUploadArea, fileUpload, handleFileSelect);
    setupDragArea(quranFileUploadArea, quranFileUpload, handleQuranFileSelect);
    setupDragArea(valueFileUploadArea, valueFileUpload, handleValueFileSelect);
    setupDragArea(magazineFileUploadArea, magazineFileUpload, handleMagazineFileSelect);
}

function setupDragArea(uploadArea, fileInput, handler) {
    uploadArea.addEventListener('dragover', (e) => {
        e.preventDefault();
        uploadArea.style.borderColor = '#4CAF50';
        uploadArea.style.background = '#E8F5E9';
    });
    
    uploadArea.addEventListener('dragleave', (e) => {
        e.preventDefault();
        uploadArea.style.borderColor = '#EDF2F7';
        uploadArea.style.background = '';
    });
    
    uploadArea.addEventListener('drop', (e) => {
        e.preventDefault();
        uploadArea.style.borderColor = '#EDF2F7';
        uploadArea.style.background = '';
        
        const files = e.dataTransfer.files;
        if (files.length > 0) {
            fileInput.files = files;
            handler({ target: { files: files } });
        }
    });
}

// التحقق من تسجيل الدخول السابق
function checkExistingLogin() {
    const userData = JSON.parse(localStorage.getItem('currentUser'));
    if (userData) {
        currentUser = userData;
        showMainSite(userData);
    }
}

// إظهار/إخفاء كلمة المرور
function togglePassword() {
    const passwordInput = document.getElementById('password');
    const toggleIcon = document.querySelector('.toggle-password i');
    
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        toggleIcon.className = 'fas fa-eye-slash';
    } else {
        passwordInput.type = 'password';
        toggleIcon.className = 'fas fa-eye';
    }
}

// معالجة تسجيل الدخول
function handleLogin(e) {
    e.preventDefault();
    
    const username = document.getElementById('username').value.toLowerCase();
    const password = document.getElementById('password').value;
    
    if (users[username] && users[username].password === password) {
        const userData = {
            username: username,
            name: users[username].name,
            role: users[username].role,
            email: users[username].email
        };
        
        currentUser = userData;
        localStorage.setItem('currentUser', JSON.stringify(userData));
        showSuccessMessage('تم تسجيل الدخول بنجاح!');
        
        setTimeout(() => {
            showMainSite(userData);
        }, 1000);
    } else {
        showErrorMessage('اسم المستخدم أو كلمة المرور غير صحيحة!');
    }
}

// عرض الموقع الرئيسي
function showMainSite(userData) {
    loginScreen.classList.add('hidden');
    mainSite.classList.remove('hidden');
    
    updateUIForUser(userData);
    displayProjects();
    displayQuranProjects();
    displayValuesProjects();
    displayMagazineArticles();
    displayMyProjects();
    updateStats();
}

// تحديث الواجهة حسب نوع المستخدم
function updateUIForUser(userData) {
    userName.textContent = userData.name;
    userRoleDisplay.textContent = getRoleText(userData.role);
    welcomeTitle.textContent = `مرحباً ${userData.name} في منصة التربية الإسلامية`;
    
    // إظهار/إخفاء العناصر حسب الصلاحيات
    if (userData.role === 'student') {
        uploadLink.classList.remove('hidden');
        myProjectsLink.classList.remove('hidden');
        adminLink.classList.add('hidden');
        gradingLink.classList.add('hidden');
        adminSection.classList.add('hidden');
        gradingSection.classList.add('hidden');
    } else if (userData.role === 'teacher') {
        uploadLink.classList.remove('hidden');
        myProjectsLink.classList.remove('hidden');
        adminLink.classList.add('hidden');
        gradingLink.classList.remove('hidden');
        adminSection.classList.add('hidden');
        gradingSection.classList.remove('hidden');
        loadGradingPanel();
    } else if (userData.role === 'admin') {
        uploadLink.classList.remove('hidden');
        myProjectsLink.classList.remove('hidden');
        adminLink.classList.remove('hidden');
        gradingLink.classList.remove('hidden');
        adminSection.classList.remove('hidden');
        gradingSection.classList.remove('hidden');
        loadAdminPanel();
        loadGradingPanel();
    }
}

// الحصول على نص الدور
function getRoleText(role) {
    const roles = {
        'admin': 'مسؤول النظام',
        'teacher': 'أستاذ',
        'student': 'تلميذ'
    };
    return roles[role] || 'مستخدم';
}


// معالجة رفع المشاريع
async function handleProjectUpload(e) {
    e.preventDefault();
    
    if (!currentUser) {
        showUploadMessage('يجب تسجيل الدخول لرفع المشاريع', 'error');
        return;
    }
    
    const projectName = document.getElementById('projectName').value;
    const studentName = document.getElementById('studentName').value;
    const groupMembers = document.getElementById('groupMembers').value;
    const projectDescription = document.getElementById('projectDescription').value;
    const fileType = document.getElementById('fileType').value;
    const file = fileUpload.files[0];
    
    if (!file) {
        showUploadMessage('يرجى اختيار ملف!', 'error');
        return;
    }
    
    // التحقق من حجم الملف (100MB كحد أقصى) - تم التعديل من 10MB إلى 100MB
    if (file.size > 100 * 1024 * 1024) {
        showUploadMessage('حجم الملف يجب أن يكون أقل من 100 ميجابايت', 'error');
        return;
    }
    
    try {
        const fileContent = await readFileAsBase64(file);
        
        const newProject = {
            id: Date.now(),
            name: projectName,
            studentName: studentName,
            groupMembers: groupMembers,
            description: projectDescription,
            type: fileType,
            fileName: file.name,
            fileSize: formatFileSize(file.size),
            uploadDate: new Date().toLocaleDateString('ar-EG'),
            uploader: currentUser.name,
            uploaderUsername: currentUser.username,
            uploaderEmail: currentUser.email,
            status: 'active',
            grade: null,
            fileContent: fileContent
        };
        
        projects.push(newProject);
        saveProjects();
        
        showUploadMessage('تم رفع المشروع بنجاح!', 'success');
        uploadForm.reset();
        fileInfo.innerHTML = '';
        displayProjects();
        displayMyProjects();
        updateStats();
        
        if (currentUser.role === 'admin' || currentUser.role === 'teacher') {
            loadAdminPanel();
            loadGradingPanel();
        }
    } catch (error) {
        showUploadMessage('حدث خطأ أثناء رفع الملف', 'error');
        console.error('Upload error:', error);
    }
}
// معالجة رفع مشاريع القرآن الكريم
async function handleQuranUpload(e) {
    e.preventDefault();
    
    if (!currentUser) {
        showQuranUploadMessage('يجب تسجيل الدخول لرفع مشاريع القرآن', 'error');
        return;
    }
    
    const quranProjectName = document.getElementById('quranProjectName').value;
    const quranStudentName = document.getElementById('quranStudentName').value;
    const quranDescription = document.getElementById('quranDescription').value;
    const quranFileType = document.getElementById('quranFileType').value;
    const file = quranFileUpload.files[0];
    
    if (!file) {
        showQuranUploadMessage('يرجى اختيار ملف!', 'error');
        return;
    }
    
    // التحقق من نوع الملف المسموح به
    const allowedTypes = quranFileType === 'pdf' ? ['application/pdf'] : ['audio/mpeg', 'audio/wav', 'audio/mp3'];
    if (!allowedTypes.includes(file.type)) {
        showQuranUploadMessage(`يرجى اختيار ملف من نوع ${quranFileType === 'pdf' ? 'PDF' : 'صوتي'}`, 'error');
        return;
    }
    
    // التحقق من حجم الملف (100MB كحد أقصى) - تم التعديل من 10MB إلى 100MB
    if (file.size > 100 * 1024 * 1024) {
        showQuranUploadMessage('حجم الملف يجب أن يكون أقل من 100 ميجابايت', 'error');
        return;
    }
    
    try {
        const fileContent = await readFileAsBase64(file);
        
        const newQuranProject = {
            id: Date.now(),
            projectName: quranProjectName,
            studentName: quranStudentName,
            description: quranDescription,
            fileType: quranFileType,
            fileName: file.name,
            fileSize: formatFileSize(file.size),
            uploadDate: new Date().toLocaleDateString('ar-EG'),
            uploader: currentUser.name,
            uploaderUsername: currentUser.username,
            uploaderEmail: currentUser.email,
            status: 'active',
            grade: null,
            fileContent: fileContent
        };
        
        quranProjects.push(newQuranProject);
        saveQuranProjects();
        
        showQuranUploadMessage('تم رفع المشروع القرآني بنجاح!', 'success');
        quranUploadForm.reset();
        quranFileInfo.innerHTML = '';
        displayQuranProjects();
        displayMyProjects();
        updateStats();
        
        // إشعار المسؤول والأستاذ
        notifyAdminAndTeacher(`تم رفع مشروع قرآني جديد: ${quranProjectName} بواسطة ${quranStudentName}`);
        
    } catch (error) {
        showQuranUploadMessage('حدث خطأ أثناء رفع الملف', 'error');
        console.error('Quran upload error:', error);
    }
}
// معالجة رفع مشاريع المداخل الإسلامية
async function handleValuesUpload(e) {
    e.preventDefault();
    
    if (!currentUser) {
        showValuesUploadMessage('يجب تسجيل الدخول لرفع مشاريع المداخل', 'error');
        return;
    }
    
    const valueType = document.getElementById('valueType').value;
    const valueStudentName = document.getElementById('valueStudentName').value;
    const valueDescription = document.getElementById('valueDescription').value;
    const valueFileType = document.getElementById('valueFileType').value;
    const file = valueFileUpload.files[0];
    
    if (!file) {
        showValuesUploadMessage('يرجى اختيار ملف!', 'error');
        return;
    }
    
    // التحقق من نوع الملف المسموح به
    const allowedTypes = valueFileType === 'pdf' ? ['application/pdf'] : ['audio/mpeg', 'audio/wav', 'audio/mp3'];
    if (!allowedTypes.includes(file.type)) {
        showValuesUploadMessage(`يرجى اختيار ملف من نوع ${valueFileType === 'pdf' ? 'PDF' : 'صوتي'}`, 'error');
        return;
    }
    
    // التحقق من حجم الملف (100MB كحد أقصى) - تم التعديل من 10MB إلى 100MB
    if (file.size > 100 * 1024 * 1024) {
        showValuesUploadMessage('حجم الملف يجب أن يكون أقل من 100 ميجابايت', 'error');
        return;
    }
    
    try {
        const fileContent = await readFileAsBase64(file);
        
        const newValueProject = {
            id: Date.now(),
            valueType: valueType,
            studentName: valueStudentName,
            description: valueDescription,
            fileType: valueFileType,
            fileName: file.name,
            fileSize: formatFileSize(file.size),
            uploadDate: new Date().toLocaleDateString('ar-EG'),
            uploader: currentUser.name,
            uploaderUsername: currentUser.username,
            uploaderEmail: currentUser.email,
            status: 'active',
            grade: null,
            fileContent: fileContent
        };
        
        valuesProjects.push(newValueProject);
        saveValuesProjects();
        
        showValuesUploadMessage('تم رفع مشروع المدخل بنجاح!', 'success');
        valuesUploadForm.reset();
        valueFileInfo.innerHTML = '';
        displayValuesProjects();
        displayMyProjects();
        updateStats();
        
        // إشعار المسؤول والأستاذ
        notifyAdminAndTeacher(`تم رفع مشروع جديد عن ${getValueTypeText(valueType)} بواسطة ${valueStudentName}`);
        
    } catch (error) {
        showValuesUploadMessage('حدث خطأ أثناء رفع الملف', 'error');
        console.error('Values upload error:', error);
    }
}

// معالجة رفع مقالات المجلة
async function handleMagazineUpload(e) {
    e.preventDefault();
    
    if (!currentUser) {
        showMagazineUploadMessage('يجب تسجيل الدخول لإضافة مقالات المجلة', 'error');
        return;
    }
    
    const articleTitle = document.getElementById('articleTitle').value;
    const articleAuthor = document.getElementById('articleAuthor').value;
    const articleCategory = document.getElementById('articleCategory').value;
    const articleSummary = document.getElementById('articleSummary').value;
    const file = magazineFileUpload.files[0];
    
    if (!file) {
        showMagazineUploadMessage('يرجى اختيار ملف PDF للمقال!', 'error');
        return;
    }
    
    // التحقق من نوع الملف (PDF فقط)
    if (file.type !== 'application/pdf') {
        showMagazineUploadMessage('يرجى اختيار ملف PDF فقط', 'error');
        return;
    }
    
    // التحقق من حجم الملف (100MB كحد أقصى) - تم التعديل من 10MB إلى 100MB
    if (file.size > 100 * 1024 * 1024) {
        showMagazineUploadMessage('حجم الملف يجب أن يكون أقل من 100 ميجابايت', 'error');
        return;
    }
    
    try {
        const fileContent = await readFileAsBase64(file);
        
        const newArticle = {
            id: Date.now(),
            title: articleTitle,
            author: articleAuthor,
            category: articleCategory,
            summary: articleSummary,
            fileName: file.name,
            fileSize: formatFileSize(file.size),
            uploadDate: new Date().toLocaleDateString('ar-EG'),
            uploader: currentUser.name,
            uploaderUsername: currentUser.username,
            uploaderEmail: currentUser.email,
            status: 'pending', // pending, approved, rejected
            fileContent: fileContent
        };
        
        magazineArticles.push(newArticle);
        saveMagazineArticles();
        
        showMagazineUploadMessage('تم إرسال المقال بنجاح! سيتم مراجعته من قبل الإدارة', 'success');
        magazineUploadForm.reset();
        magazineFileInfo.innerHTML = '';
        displayMagazineArticles();
        displayMyProjects();
        updateStats();
        
        // إشعار المسؤول والأستاذ
        notifyAdminAndTeacher(`تم إرسال مقال جديد للمجلة: "${articleTitle}" بواسطة ${articleAuthor}`);
        
    } catch (error) {
        showMagazineUploadMessage('حدث خطأ أثناء رفع الملف', 'error');
        console.error('Magazine upload error:', error);
    }
}

// إشعار المسؤول والأستاذ
function notifyAdminAndTeacher(message) {
    // في التطبيق الحقيقي، يمكن إرسال إشعار أو بريد إلكتروني
    console.log('إشعار للمسؤول والأستاذ:', message);
    
    // عرض إشعار في وحدة التحكم للإدارة
    if (console && console.log) {
        console.log('🔔 ' + message);
    }
}

// قراءة الملف كـ Base64
function readFileAsBase64(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = reject;
        reader.readAsDataURL(file);
    });
}

// معالجة اختيار الملف للمشاريع
function handleFileSelect(e) {
    const file = e.target.files[0];
    if (file) {
        fileInfo.innerHTML = `
            <div>
                <strong>اسم الملف:</strong> ${file.name}<br>
                <strong>الحجم:</strong> ${formatFileSize(file.size)}<br>
                <strong>النوع:</strong> ${file.type || 'غير معروف'}
                ${file.size > 100 * 1024 * 1024 ? '<br><strong style="color: red;">⚠️ حجم الملف كبير جداً (الحد الأقصى 100MB)</strong>' : ''}
            </div>
        `;
    }
}
// معالجة اختيار الملف للقرآن
function handleQuranFileSelect(e) {
    const file = e.target.files[0];
    if (file) {
        const quranFileType = document.getElementById('quranFileType').value;
        const isAllowed = quranFileType === 'pdf' ? 
            file.type === 'application/pdf' : 
            file.type.startsWith('audio/');
        
        quranFileInfo.innerHTML = `
            <div>
                <strong>اسم الملف:</strong> ${file.name}<br>
                <strong>الحجم:</strong> ${formatFileSize(file.size)}<br>
                <strong>النوع:</strong> ${file.type || 'غير معروف'}
                ${!isAllowed ? `<br><strong style="color: red;">⚠️ يجب أن يكون الملف من نوع ${quranFileType === 'pdf' ? 'PDF' : 'صوتي'}</strong>` : ''}
                ${file.size > 100 * 1024 * 1024 ? '<br><strong style="color: red;">⚠️ حجم الملف كبير جداً (الحد الأقصى 100MB)</strong>' : ''}
            </div>
        `;
    }
}
// معالجة اختيار الملف للمداخل
function handleValueFileSelect(e) {
    const file = e.target.files[0];
    if (file) {
        const valueFileType = document.getElementById('valueFileType').value;
        const isAllowed = valueFileType === 'pdf' ? 
            file.type === 'application/pdf' : 
            file.type.startsWith('audio/');
        
        valueFileInfo.innerHTML = `
            <div>
                <strong>اسم الملف:</strong> ${file.name}<br>
                <strong>الحجم:</strong> ${formatFileSize(file.size)}<br>
                <strong>النوع:</strong> ${file.type || 'غير معروف'}
                ${!isAllowed ? `<br><strong style="color: red;">⚠️ يجب أن يكون الملف من نوع ${valueFileType === 'pdf' ? 'PDF' : 'صوتي'}</strong>` : ''}
                ${file.size > 100 * 1024 * 1024 ? '<br><strong style="color: red;">⚠️ حجم الملف كبير جداً (الحد الأقصى 100MB)</strong>' : ''}
            </div>
        `;
    }
}

// معالجة اختيار الملف للمجلة
function handleMagazineFileSelect(e) {
    const file = e.target.files[0];
    if (file) {
        const isPDF = file.type === 'application/pdf';
        magazineFileInfo.innerHTML = `
            <div>
                <strong>اسم الملف:</strong> ${file.name}<br>
                <strong>الحجم:</strong> ${formatFileSize(file.size)}<br>
                <strong>النوع:</strong> ${file.type || 'غير معروف'}
                ${!isPDF ? '<br><strong style="color: red;">⚠️ يجب أن يكون الملف من نوع PDF</strong>' : ''}
                ${file.size > 100 * 1024 * 1024 ? '<br><strong style="color: red;">⚠️ حجم الملف كبير جداً (الحد الأقصى 100MB)</strong>' : ''}
            </div>
        `;
    }
}

// تنسيق حجم الملف
function formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

// عرض المشاريع
function displayProjects(filter = 'all') {
    projectsList.innerHTML = '';
    
    let filteredProjects = projects.filter(project => project.status === 'active');
    
    if (filter !== 'all') {
        filteredProjects = filteredProjects.filter(project => project.type === filter);
    }
    
    if (filteredProjects.length === 0) {
        projectsList.innerHTML = `
            <div class="no-projects">
                <i class="fas fa-folder-open"></i>
                <h3>لا توجد مشاريع لعرضها</h3>
                <p>كن أول من يرفع مشروعاً على المنصة</p>
            </div>
        `;
        return;
    }
    
    filteredProjects.forEach(project => {
        const projectCard = createProjectCard(project);
        projectsList.appendChild(projectCard);
    });
}

// عرض مشاريع القرآن الكريم
function displayQuranProjects() {
    quranProjectsList.innerHTML = '';
    
    const activeQuranProjects = quranProjects.filter(project => project.status === 'active');
    
    if (activeQuranProjects.length === 0) {
        quranProjectsList.innerHTML = `
            <div class="no-projects">
                <i class="fas fa-quran"></i>
                <h3>لا توجد مشاريع للقرآن الكريم</h3>
                <p>كن أول من يرفع مشروعاً عن القرآن الكريم</p>
            </div>
        `;
        return;
    }
    
    activeQuranProjects.forEach(project => {
        const quranCard = createQuranProjectCard(project);
        quranProjectsList.appendChild(quranCard);
    });
}

// عرض مشاريع المداخل الإسلامية
function displayValuesProjects(filter = 'all') {
    valuesProjectsList.innerHTML = '';
    
    let filteredProjects = valuesProjects.filter(project => project.status === 'active');
    
    if (filter !== 'all') {
        filteredProjects = filteredProjects.filter(project => project.valueType === filter);
    }
    
    if (filteredProjects.length === 0) {
        valuesProjectsList.innerHTML = `
            <div class="no-projects">
                <i class="fas fa-star"></i>
                <h3>لا توجد مشاريع للمداخل الإسلامية</h3>
                <p>كن أول من يرفع مشروعاً عن المداخل الإسلامية</p>
            </div>
        `;
        return;
    }
    
    filteredProjects.forEach(project => {
        const valueCard = createValueProjectCard(project);
        valuesProjectsList.appendChild(valueCard);
    });
}

// عرض مقالات المجلة
function displayMagazineArticles(filter = 'all') {
    magazineArticlesList.innerHTML = '';
    
    let filteredArticles = magazineArticles.filter(article => article.status === 'approved');
    
    if (filter !== 'all') {
        filteredArticles = filteredArticles.filter(article => article.category === filter);
    }
    
    if (filteredArticles.length === 0) {
        magazineArticlesList.innerHTML = `
            <div class="no-projects">
                <i class="fas fa-newspaper"></i>
                <h3>لا توجد مقالات معتمدة</h3>
                <p>لا توجد مقالات معتمدة للعرض حالياً</p>
            </div>
        `;
        return;
    }
    
    filteredArticles.forEach(article => {
        const articleCard = createArticleCard(article);
        magazineArticlesList.appendChild(articleCard);
    });
}

// عرض المشاريع الشخصية
function displayMyProjects(filter = 'all') {
    myProjectsList.innerHTML = '';
    
    if (!currentUser) return;
    
    // جمع جميع مشاريع المستخدم
    const myProjects = [];
    
    // المشاريع العامة
    projects.filter(p => p.uploaderUsername === currentUser.username).forEach(project => {
        myProjects.push({
            ...project,
            type: 'projects',
            displayName: project.name,
            category: 'المشاريع العامة'
        });
    });
    
    // مشاريع القرآن
    quranProjects.filter(p => p.uploaderUsername === currentUser.username).forEach(project => {
        myProjects.push({
            ...project,
            type: 'quran',
            displayName: project.projectName,
            category: 'القرآن الكريم'
        });
    });
    
    // مشاريع المداخل
    valuesProjects.filter(p => p.uploaderUsername === currentUser.username).forEach(project => {
        myProjects.push({
            ...project,
            type: 'values',
            displayName: getValueTypeText(project.valueType),
            category: 'المداخل الإسلامية'
        });
    });
    
    // مقالات المجلة
    magazineArticles.filter(p => p.uploaderUsername === currentUser.username).forEach(article => {
        myProjects.push({
            ...article,
            type: 'magazine',
            displayName: article.title,
            category: 'المجلة المدرسية'
        });
    });
    
    // تطبيق الفلترة
    let filteredProjects = myProjects;
    if (filter !== 'all') {
        filteredProjects = myProjects.filter(project => project.type === filter);
    }
    
    if (filteredProjects.length === 0) {
        myProjectsList.innerHTML = `
            <div class="no-projects">
                <i class="fas fa-folder"></i>
                <h3>لا توجد مشاريع شخصية</h3>
                <p>لم تقم برفع أي مشاريع بعد</p>
            </div>
        `;
        return;
    }
    
    filteredProjects.forEach(project => {
        const myProjectCard = createMyProjectCard(project);
        myProjectsList.appendChild(myProjectCard);
    });
}

// إنشاء بطاقة مشروع
function createProjectCard(project) {
    const projectCard = document.createElement('div');
    projectCard.className = 'project-card';
    
    const typeIcons = {
        'pdf': 'fas fa-file-pdf',
        'ppt': 'fas fa-presentation',
        'image': 'fas fa-image',
        'audio': 'fas fa-music',
        'video': 'fas fa-video'
    };
    
    const typeColors = {
        'pdf': '#F44336',
        'ppt': '#FF9800',
        'image': '#4CAF50',
        'audio': '#2196F3',
        'video': '#9C27B0'
    };
    
    const gradeDisplay = project.grade ? `<div class="project-grade">التقييم: ${project.grade}/20</div>` : '';
    
    projectCard.innerHTML = `
        <div class="project-header">
            <div class="project-icon ${project.type}" style="background: ${typeColors[project.type]}">
                <i class="${typeIcons[project.type]}"></i>
            </div>
            <div class="project-title">
                <h3>${project.name}</h3>
                <div class="project-type">${getFileTypeText(project.type)} - ${project.fileSize}</div>
                ${gradeDisplay}
            </div>
        </div>
        <div class="project-body">
            <p class="project-description">${project.description}</p>
            <div class="project-meta">
                <span><i class="fas fa-user"></i> ${project.studentName}</span>
                <span><i class="fas fa-calendar"></i> ${project.uploadDate}</span>
            </div>
            ${project.groupMembers ? `<div class="project-meta"><span><i class="fas fa-users"></i> الأعضاء: ${project.groupMembers}</span></div>` : ''}
        </div>
    `;
    
    return projectCard;
}

// إنشاء بطاقة مشروع القرآن
function createQuranProjectCard(project) {
    const quranCard = document.createElement('div');
    quranCard.className = 'quran-item';
    
    const fileTypeIcon = project.fileType === 'pdf' ? 'fas fa-file-pdf' : 'fas fa-volume-up';
    const fileTypeText = project.fileType === 'pdf' ? 'PDF' : 'تسجيل صوتي';
    
    quranCard.innerHTML = `
        <div class="quran-icon">
            <i class="fas fa-quran"></i>
        </div>
        <div class="quran-content">
            <h3>${project.projectName}</h3>
            <p>${project.description}</p>
            <div class="value-actions">
                <button class="btn btn-primary" onclick="downloadQuranProject(${project.id})">
                    <i class="${fileTypeIcon}"></i> تحميل ${fileTypeText}
                </button>
                <div class="project-meta">
                    <span><i class="fas fa-user"></i> ${project.studentName}</span>
                    <span><i class="fas fa-calendar"></i> ${project.uploadDate}</span>
                </div>
            </div>
        </div>
    `;
    
    return quranCard;
}

// إنشاء بطاقة مشروع المدخل
function createValueProjectCard(project) {
    const valueCard = document.createElement('div');
    valueCard.className = 'value-item';
    
    const valueTypeInfo = getValueTypeInfo(project.valueType);
    const fileTypeIcon = project.fileType === 'pdf' ? 'fas fa-file-pdf' : 'fas fa-volume-up';
    const fileTypeText = project.fileType === 'pdf' ? 'PDF' : 'تسجيل صوتي';
    
    valueCard.innerHTML = `
        <div class="value-icon ${project.valueType}">
            <i class="${valueTypeInfo.icon}"></i>
        </div>
        <div class="value-content">
            <h3>${valueTypeInfo.text}</h3>
            <p>${project.description}</p>
            <div class="value-actions">
                <button class="btn btn-primary" onclick="downloadValueProject(${project.id})">
                    <i class="${fileTypeIcon}"></i> تحميل ${fileTypeText}
                </button>
                <div class="project-meta">
                    <span><i class="fas fa-user"></i> ${project.studentName}</span>
                    <span><i class="fas fa-calendar"></i> ${project.uploadDate}</span>
                </div>
            </div>
        </div>
    `;
    
    return valueCard;
}

// إنشاء بطاقة مقال المجلة
function createArticleCard(article) {
    const articleCard = document.createElement('div');
    articleCard.className = 'article-card';
    
    const categoryText = getCategoryText(article.category);
    
    articleCard.innerHTML = `
        <div class="article-header">
            <span class="article-category">${categoryText}</span>
            <h3>${article.title}</h3>
            <div class="article-author">
                <i class="fas fa-user-edit"></i> ${article.author}
            </div>
        </div>
        <div class="article-body">
            <p class="article-summary">${article.summary}</p>
            <div class="value-actions">
                <button class="btn btn-primary" onclick="downloadMagazineArticle(${article.id})">
                    <i class="fas fa-download"></i> تحميل المقال
                </button>
            </div>
            <div class="article-meta">
                <span><i class="fas fa-calendar"></i> ${article.uploadDate}</span>
            </div>
        </div>
    `;
    
    return articleCard;
}

// إنشاء بطاقة المشروع الشخصي
function createMyProjectCard(project) {
    const myProjectCard = document.createElement('div');
    myProjectCard.className = 'my-project-card';
    
    let typeIcon, typeColor, fileInfo, description;
    
    switch(project.type) {
        case 'projects':
            typeIcon = getFileTypeIcon(project.type);
            typeColor = getFileTypeColor(project.type);
            fileInfo = `${getFileTypeText(project.type)} - ${project.fileSize}`;
            description = project.description;
            break;
        case 'quran':
            typeIcon = 'fas fa-quran';
            typeColor = '#4CAF50';
            fileInfo = `${project.fileType === 'pdf' ? 'PDF' : 'تسجيل صوتي'} - ${project.fileSize}`;
            description = project.description;
            break;
        case 'values':
            typeIcon = getValueTypeInfo(project.valueType).icon;
            typeColor = getValueTypeColor(project.valueType);
            fileInfo = `${project.fileType === 'pdf' ? 'PDF' : 'تسجيل صوتي'} - ${project.fileSize}`;
            description = project.description;
            break;
        case 'magazine':
            typeIcon = 'fas fa-newspaper';
            typeColor = '#2196F3';
            fileInfo = `PDF - ${project.fileSize}`;
            description = project.summary;
            break;
    }
    
    const gradeDisplay = project.grade ? `<div class="project-grade">التقييم: ${project.grade}/20</div>` : '';
    const statusDisplay = project.status === 'pending' ? 
        '<span class="article-status status-pending">قيد المراجعة</span>' : 
        (project.status === 'rejected' ? '<span class="article-status status-rejected">مرفوض</span>' : '');
    
    myProjectCard.innerHTML = `
        <div class="my-project-header">
            <div class="project-icon" style="background: ${typeColor}">
                <i class="${typeIcon}"></i>
            </div>
            <div class="my-project-title">
                <span class="my-project-type">${project.category}</span>
                <h3>${project.displayName}</h3>
                <div class="my-project-info">${fileInfo}</div>
                ${gradeDisplay}
                ${statusDisplay}
            </div>
        </div>
        <div class="my-project-body">
            <p class="my-project-description">${description}</p>
            <div class="my-project-meta">
                <span><i class="fas fa-calendar"></i> ${project.uploadDate}</span>
                <span><i class="fas fa-user"></i> ${project.studentName || project.author}</span>
            </div>
            <div class="my-project-actions">
                <button class="btn btn-primary" onclick="downloadMyProject(${project.id}, '${project.type}')">
                    <i class="fas fa-download"></i> تحميل
                </button>
                <button class="btn btn-danger" onclick="deleteMyProject(${project.id}, '${project.type}')">
                    <i class="fas fa-trash"></i> حذف
                </button>
            </div>
        </div>
    `;
    
    return myProjectCard;
}

// الحصول على معلومات نوع المدخل
function getValueTypeInfo(valueType) {
    const types = {
        'quran': { text: 'القرآن الكريم', icon: 'fas fa-quran' },
        'follow': { text: 'الاقتداء', icon: 'fas fa-hands-helping' },
        'response': { text: 'الاستجابة', icon: 'fas fa-pray' },
        'justice': { text: 'القسط', icon: 'fas fa-balance-scale' },
        'wisdom': { text: 'الحكمة', icon: 'fas fa-lightbulb' }
    };
    return types[valueType] || { text: 'مدخل إسلامي', icon: 'fas fa-star' };
}

// الحصول على لون نوع المدخل
function getValueTypeColor(valueType) {
    const colors = {
        'quran': '#4CAF50',
        'follow': '#2196F3',
        'response': '#FF9800',
        'justice': '#9C27B0',
        'wisdom': '#607D8B'
    };
    return colors[valueType] || '#4CAF50';
}

// الحصول على أيقونة نوع الملف
function getFileTypeIcon(fileType) {
    const icons = {
        'pdf': 'fas fa-file-pdf',
        'ppt': 'fas fa-presentation',
        'image': 'fas fa-image',
        'audio': 'fas fa-music',
        'video': 'fas fa-video'
    };
    return icons[fileType] || 'fas fa-file';
}

// الحصول على لون نوع الملف
function getFileTypeColor(fileType) {
    const colors = {
        'pdf': '#F44336',
        'ppt': '#FF9800',
        'image': '#4CAF50',
        'audio': '#2196F3',
        'video': '#9C27B0'
    };
    return colors[fileType] || '#4CAF50';
}

// الحصول على نص نوع الملف
function getFileTypeText(type) {
    const types = {
        'pdf': 'ملف PDF',
        'ppt': 'عرض تقديمي',
        'image': 'صورة',
        'audio': 'ملف صوتي',
        'video': 'فيديو'
    };
    return types[type] || 'ملف';
}

// الحصول على نص التصنيف
function getCategoryText(category) {
    const categories = {
        'islamic': 'مقال إسلامي',
        'educational': 'مقال تعليمي',
        'cultural': 'مقال ثقافي',
        'social': 'مقال اجتماعي',
        'creative': 'إبداع أدبي'
    };
    return categories[category] || 'مقال';
}

// الحصول على نص الحالة
function getStatusText(status) {
    const statuses = {
        'pending': 'قيد المراجعة',
        'approved': 'معتمد',
        'rejected': 'مرفوض'
    };
    return statuses[status] || status;
}

// الحصول على نص نوع المدخل
function getValueTypeText(valueType) {
    const types = {
        'quran': 'القرآن الكريم',
        'follow': 'الاقتداء',
        'response': 'الاستجابة',
        'justice': 'القسط',
        'wisdom': 'الحكمة'
    };
    return types[valueType] || 'مدخل إسلامي';
}

// إعداد أزرار الفلترة
function setupFilterButtons() {
    const filterButtons = document.querySelectorAll('.projects-filter .filter-btn');
    filterButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            filterButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            displayProjects(this.dataset.filter);
        });
    });
}

// إعداد أزرار فلترة المداخل
function setupValuesFilterButtons() {
    const filterButtons = document.querySelectorAll('.values-filter .filter-btn');
    filterButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            filterButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            displayValuesProjects(this.dataset.filter);
        });
    });
}

// إعداد أزرار فلترة المجلة
function setupMagazineFilterButtons() {
    const filterButtons = document.querySelectorAll('.magazine-filter .filter-btn');
    filterButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            filterButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            displayMagazineArticles(this.dataset.filter);
        });
    });
}

// إعداد أزرار فلترة المشاريع الشخصية
function setupMyProjectsFilterButtons() {
    const filterButtons = document.querySelectorAll('.my-projects-filter .filter-btn');
    filterButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            filterButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            displayMyProjects(this.dataset.filter);
        });
    });
}

// تحديث الإحصائيات
function updateStats() {
    const activeProjects = projects.filter(p => p.status === 'active').length;
    const activeQuranProjects = quranProjects.filter(p => p.status === 'active').length;
    const activeValuesProjects = valuesProjects.filter(p => p.status === 'active').length;
    const approvedArticles = magazineArticles.filter(a => a.status === 'approved').length;
    
    projectsCount.textContent = activeProjects + activeQuranProjects + activeValuesProjects;
    magazineCount.textContent = approvedArticles;
    adminProjectsCount.textContent = projects.length + quranProjects.length + valuesProjects.length;
    adminMagazineCount.textContent = magazineArticles.length;
}

// حذف المشروع الشخصي
function deleteMyProject(projectId, projectType) {
    if (!confirm('هل أنت متأكد من حذف هذا المشروع؟ لا يمكن التراجع عن هذا الإجراء.')) {
        return;
    }
    
    if (!currentUser) {
        showErrorMessage('يجب تسجيل الدخول لحذف المشاريع');
        return;
    }
    
    let projectArray, saveFunction;
    
    switch(projectType) {
        case 'projects':
            projectArray = projects;
            saveFunction = saveProjects;
            break;
        case 'quran':
            projectArray = quranProjects;
            saveFunction = saveQuranProjects;
            break;
        case 'values':
            projectArray = valuesProjects;
            saveFunction = saveValuesProjects;
            break;
        case 'magazine':
            projectArray = magazineArticles;
            saveFunction = saveMagazineArticles;
            break;
        default:
            showErrorMessage('نوع المشروع غير معروف');
            return;
    }
    
    const projectIndex = projectArray.findIndex(p => p.id === projectId && p.uploaderUsername === currentUser.username);
    
    if (projectIndex === -1) {
        showErrorMessage('لا يمكنك حذف هذا المشروع أو المشروع غير موجود');
        return;
    }
    
    // حذف المشروع
    projectArray.splice(projectIndex, 1);
    saveFunction();
    
    // تحديث العروض
    displayProjects();
    displayQuranProjects();
    displayValuesProjects();
    displayMagazineArticles();
    displayMyProjects();
    updateStats();
    
    if (currentUser.role === 'admin' || currentUser.role === 'teacher') {
        loadAdminPanel();
        loadGradingPanel();
    }
    
    showSuccessMessage('تم حذف المشروع بنجاح');
}

// تحميل المشروع الشخصي
function downloadMyProject(projectId, projectType) {
    let projectArray;
    
    switch(projectType) {
        case 'projects':
            projectArray = projects;
            break;
        case 'quran':
            projectArray = quranProjects;
            break;
        case 'values':
            projectArray = valuesProjects;
            break;
        case 'magazine':
            projectArray = magazineArticles;
            break;
        default:
            alert('نوع المشروع غير معروف');
            return;
    }
    
    const project = projectArray.find(p => p.id === projectId);
    if (project && project.fileContent) {
        const link = document.createElement('a');
        link.href = project.fileContent;
        link.download = project.fileName;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    } else {
        alert('لا يمكن تحميل هذا المشروع - الملف غير موجود');
    }
}

// لوحة تحكم المسؤول
function loadAdminPanel() {
    loadAdminProjects();
    loadAdminMagazine();
}

function loadAdminProjects() {
    adminProjectsList.innerHTML = '';
    
    const allProjects = [...projects, ...quranProjects, ...valuesProjects];
    
    if (allProjects.length === 0) {
        adminProjectsList.innerHTML = `
            <div class="no-projects">
                <i class="fas fa-inbox"></i>
                <p>لا توجد مشاريع للإدارة</p>
            </div>
        `;
        return;
    }
    
    allProjects.forEach(project => {
        const projectItem = document.createElement('div');
        projectItem.className = 'admin-project-item';
        
        let projectName, projectType;
        
        if (project.hasOwnProperty('valueType')) {
            // مشروع مدخل
            projectName = getValueTypeText(project.valueType);
            projectType = 'مشروع مدخل - ' + (project.fileType === 'pdf' ? 'PDF' : 'صوتي');
        } else if (project.hasOwnProperty('projectName')) {
            // مشروع قرآن
            projectName = project.projectName;
            projectType = 'مشروع قرآن - ' + (project.fileType === 'pdf' ? 'PDF' : 'صوتي');
        } else {
            // مشروع عادي
            projectName = project.name;
            projectType = getFileTypeText(project.type);
        }
        
        projectItem.innerHTML = `
            <div class="project-info">
                <h4>${projectName}</h4>
                <p>${project.description}</p>
                <small>${projectType} | رفع بواسطة: ${project.studentName} | ${project.uploadDate} | الحالة: ${project.status === 'active' ? 'نشط' : 'مخفي'}</small>
                ${project.groupMembers ? `<br><small>أعضاء المجموعة: ${project.groupMembers}</small>` : ''}
            </div>
            <div class="project-actions">
                <button class="btn btn-danger" onclick="deleteProject(${project.id}, '${getProjectType(project)}')">
                    <i class="fas fa-trash"></i> حذف
                </button>
                <button class="btn btn-warning" onclick="toggleProjectStatus(${project.id}, '${getProjectType(project)}')">
                    <i class="fas fa-eye${project.status === 'active' ? '-slash' : ''}"></i> 
                    ${project.status === 'active' ? 'إخفاء' : 'إظهار'}
                </button>
                <button class="btn btn-primary" onclick="downloadProject(${project.id}, '${getProjectType(project)}')">
                    <i class="fas fa-download"></i> تحميل
                </button>
            </div>
        `;
        
        adminProjectsList.appendChild(projectItem);
    });
}

// الحصول على نوع المشروع
function getProjectType(project) {
    if (project.hasOwnProperty('valueType')) return 'values';
    if (project.hasOwnProperty('projectName')) return 'quran';
    return 'projects';
}

function loadAdminMagazine() {
    adminMagazineList.innerHTML = '';
    
    if (magazineArticles.length === 0) {
        adminMagazineList.innerHTML = `
            <div class="no-projects">
                <i class="fas fa-newspaper"></i>
                <p>لا توجد مقالات للمجلة</p>
            </div>
        `;
        return;
    }
    
    magazineArticles.forEach(article => {
        const articleItem = document.createElement('div');
        articleItem.className = 'admin-project-item';
        
        articleItem.innerHTML = `
            <div class="project-info">
                <h4>${article.title}</h4>
                <p>${article.summary}</p>
                <small>${getCategoryText(article.category)} | كاتب: ${article.author} | ${article.uploadDate} | الحالة: 
                    <span class="article-status status-${article.status}">${getStatusText(article.status)}</span>
                </small>
            </div>
            <div class="project-actions">
                ${article.status === 'pending' ? `
                    <button class="btn btn-success" onclick="updateArticleStatus(${article.id}, 'approved')">
                        <i class="fas fa-check"></i> اعتماد
                    </button>
                    <button class="btn btn-danger" onclick="updateArticleStatus(${article.id}, 'rejected')">
                        <i class="fas fa-times"></i> رفض
                    </button>
                ` : ''}
                <button class="btn btn-primary" onclick="downloadMagazineArticle(${article.id})">
                    <i class="fas fa-download"></i> تحميل
                </button>
                <button class="btn btn-danger" onclick="deleteMagazineArticle(${article.id})">
                    <i class="fas fa-trash"></i> حذف
                </button>
            </div>
        `;
        
        adminMagazineList.appendChild(articleItem);
    });
}

// لوحة التقييم
function loadGradingPanel() {
    gradingProjectsList.innerHTML = '';
    
    const allProjects = [...projects, ...quranProjects, ...valuesProjects];
    
    if (allProjects.length === 0) {
        gradingProjectsList.innerHTML = `
            <div class="no-projects">
                <i class="fas fa-inbox"></i>
                <p>لا توجد مشاريع للتقييم</p>
            </div>
        `;
        return;
    }
    
    allProjects.forEach(project => {
        const gradingItem = document.createElement('div');
        gradingItem.className = 'grading-item';
        
        let projectName;
        
        if (project.hasOwnProperty('valueType')) {
            projectName = getValueTypeText(project.valueType);
        } else if (project.hasOwnProperty('projectName')) {
            projectName = project.projectName;
        } else {
            projectName = project.name;
        }
        
        const currentGrade = project.grade || '';
        
        gradingItem.innerHTML = `
            <div class="grading-header">
                <h4>${projectName}</h4>
                <span style="color: #666;">${project.studentName}</span>
            </div>
            <div class="grading-info">
                <p>${project.description}</p>
                <small>تاريخ الرفع: ${project.uploadDate}</small>
                ${project.groupMembers ? `<br><small>أعضاء المجموعة: ${project.groupMembers}</small>` : ''}
            </div>
            <div class="grading-form">
                <div class="grading-input">
                    <label>التقييم:</label>
                    <input type="number" id="grade-${project.id}" min="0" max="20" step="0.5" 
                           value="${currentGrade}" placeholder="0-20">
                    <span>/20</span>
                </div>
                <button class="btn btn-success" onclick="saveGrade(${project.id}, '${getProjectType(project)}')">
                    <i class="fas fa-save"></i> حفظ التقييم
                </button>
                <button class="btn btn-primary" onclick="downloadProject(${project.id}, '${getProjectType(project)}')">
                    <i class="fas fa-download"></i> تحميل
                </button>
            </div>
        `;
        
        gradingProjectsList.appendChild(gradingItem);
    });
}

// حفظ التقييم
function saveGrade(projectId, projectType) {
    const gradeInput = document.getElementById(`grade-${projectId}`);
    const grade = parseFloat(gradeInput.value);
    
    if (isNaN(grade) || grade < 0 || grade > 20) {
        alert('يرجى إدخال تقييم صحيح بين 0 و 20');
        return;
    }
    
    let projectArray;
    switch(projectType) {
        case 'quran': projectArray = quranProjects; break;
        case 'values': projectArray = valuesProjects; break;
        default: projectArray = projects;
    }
    
    const project = projectArray.find(p => p.id === projectId);
    
    if (project) {
        project.grade = grade;
        switch(projectType) {
            case 'quran': saveQuranProjects(); break;
            case 'values': saveValuesProjects(); break;
            default: saveProjects();
        }
        showSuccessMessage('تم حفظ التقييم بنجاح!');
        displayProjects();
        displayQuranProjects();
        displayValuesProjects();
        displayMyProjects();
    }
}

// تحميل مشروع القرآن
function downloadQuranProject(projectId) {
    const project = quranProjects.find(p => p.id === projectId);
    if (project && project.fileContent) {
        const link = document.createElement('a');
        link.href = project.fileContent;
        link.download = project.fileName;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    } else {
        alert('لا يمكن تحميل هذا المشروع - الملف غير موجود');
    }
}

// تحميل مشروع المدخل
function downloadValueProject(projectId) {
    const project = valuesProjects.find(p => p.id === projectId);
    if (project && project.fileContent) {
        const link = document.createElement('a');
        link.href = project.fileContent;
        link.download = project.fileName;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    } else {
        alert('لا يمكن تحميل هذا المشروع - الملف غير موجود');
    }
}

// تحميل مقال المجلة
function downloadMagazineArticle(articleId) {
    const article = magazineArticles.find(a => a.id === articleId);
    if (article && article.fileContent) {
        const link = document.createElement('a');
        link.href = article.fileContent;
        link.download = article.fileName;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    } else {
        alert('لا يمكن تحميل هذا المقال - الملف غير موجود');
    }
}

// تحميل مشروع معين
function downloadProject(projectId, projectType) {
    let projectArray;
    switch(projectType) {
        case 'quran': projectArray = quranProjects; break;
        case 'values': projectArray = valuesProjects; break;
        default: projectArray = projects;
    }
    
    const project = projectArray.find(p => p.id === projectId);
    if (project && project.fileContent) {
        const link = document.createElement('a');
        link.href = project.fileContent;
        link.download = project.fileName;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    } else {
        alert('لا يمكن تحميل هذا المشروع - الملف غير موجود');
    }
}

// تحميل جميع المشاريع مرة واحدة
function downloadAllProjects() {
    const allProjects = [...projects, ...quranProjects, ...valuesProjects];
    
    if (allProjects.length === 0) {
        alert('لا توجد مشاريع للتحميل');
        return;
    }
    
    // تحميل كل مشروع على حدة
    allProjects.forEach((project, index) => {
        setTimeout(() => {
            if (project.fileContent) {
                const link = document.createElement('a');
                link.href = project.fileContent;
                link.download = project.fileName;
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
            }
        }, index * 500);
    });
    
    showSuccessMessage('جاري تحميل المشاريع...');
}

// حذف المشروع (للمسؤول)
function deleteProject(projectId, projectType) {
    if (confirm('هل أنت متأكد من حذف هذا المشروع؟')) {
        let projectArray, saveFunction, displayFunction;
        
        switch(projectType) {
            case 'quran':
                projectArray = quranProjects;
                saveFunction = saveQuranProjects;
                displayFunction = displayQuranProjects;
                break;
            case 'values':
                projectArray = valuesProjects;
                saveFunction = saveValuesProjects;
                displayFunction = displayValuesProjects;
                break;
            default:
                projectArray = projects;
                saveFunction = saveProjects;
                displayFunction = displayProjects;
        }
        
        projectArray = projectArray.filter(project => project.id !== projectId);
        saveFunction();
        displayFunction();
        displayMyProjects();
        updateStats();
        loadAdminPanel();
        loadGradingPanel();
        showSuccessMessage('تم حذف المشروع بنجاح');
    }
}

// حذف مقال المجلة
function deleteMagazineArticle(articleId) {
    if (confirm('هل أنت متأكد من حذف هذا المقال؟')) {
        magazineArticles = magazineArticles.filter(article => article.id !== articleId);
        saveMagazineArticles();
        displayMagazineArticles();
        displayMyProjects();
        updateStats();
        loadAdminPanel();
        showSuccessMessage('تم حذف المقال بنجاح');
    }
}

// تبديل حالة المشروع
function toggleProjectStatus(projectId, projectType) {
    let projectArray, saveFunction, displayFunction;
    
    switch(projectType) {
        case 'quran':
            projectArray = quranProjects;
            saveFunction = saveQuranProjects;
            displayFunction = displayQuranProjects;
            break;
        case 'values':
            projectArray = valuesProjects;
            saveFunction = saveValuesProjects;
            displayFunction = displayValuesProjects;
            break;
        default:
            projectArray = projects;
            saveFunction = saveProjects;
            displayFunction = displayProjects;
    }
    
    const project = projectArray.find(p => p.id === projectId);
    if (project) {
        project.status = project.status === 'active' ? 'hidden' : 'active';
        saveFunction();
        displayFunction();
        displayMyProjects();
        loadAdminPanel();
        loadGradingPanel();
        showSuccessMessage('تم تحديث حالة المشروع');
    }
}

// تحديث حالة مقال المجلة
function updateArticleStatus(articleId, status) {
    const article = magazineArticles.find(a => a.id === articleId);
    if (article) {
        article.status = status;
        saveMagazineArticles();
        displayMagazineArticles();
        displayMyProjects();
        loadAdminPanel();
        showSuccessMessage(`تم ${status === 'approved' ? 'اعتماد' : 'رفض'} المقال بنجاح`);
    }
}

// تسجيل الخروج
function handleLogout() {
    currentUser = null;
    localStorage.removeItem('currentUser');
    mainSite.classList.add('hidden');
    loginScreen.classList.remove('hidden');
    showSuccessMessage('تم تسجيل الخروج بنجاح');
}

// حفظ المشاريع
function saveProjects() {
    localStorage.setItem('projects', JSON.stringify(projects));
}

function saveQuranProjects() {
    localStorage.setItem('quranProjects', JSON.stringify(quranProjects));
}

function saveValuesProjects() {
    localStorage.setItem('valuesProjects', JSON.stringify(valuesProjects));
}

function saveMagazineArticles() {
    localStorage.setItem('magazineArticles', JSON.stringify(magazineArticles));
}

// تحميل المشاريع
function loadProjects() {
    const storedProjects = localStorage.getItem('projects');
    if (storedProjects) {
        projects = JSON.parse(storedProjects);
    }
}

function loadQuranProjects() {
    const storedQuranProjects = localStorage.getItem('quranProjects');
    if (storedQuranProjects) {
        quranProjects = JSON.parse(storedQuranProjects);
    }
}

function loadValuesProjects() {
    const storedValuesProjects = localStorage.getItem('valuesProjects');
    if (storedValuesProjects) {
        valuesProjects = JSON.parse(storedValuesProjects);
    }
}

function loadMagazineArticles() {
    const storedMagazineArticles = localStorage.getItem('magazineArticles');
    if (storedMagazineArticles) {
        magazineArticles = JSON.parse(storedMagazineArticles);
    }
}

// عرض رسائل النجاح
function showSuccessMessage(message) {
    loginMessage.textContent = message;
    loginMessage.className = 'message success';
    setTimeout(() => loginMessage.textContent = '', 3000);
}

// عرض رسائل الخطأ
function showErrorMessage(message) {
    loginMessage.textContent = message;
    loginMessage.className = 'message error';
    setTimeout(() => loginMessage.textContent = '', 3000);
}

// عرض رسائل رفع المشاريع
function showUploadMessage(message, type) {
    uploadMessage.textContent = message;
    uploadMessage.className = `message ${type}`;
    setTimeout(() => uploadMessage.textContent = '', 3000);
}

function showQuranUploadMessage(message, type) {
    quranUploadMessage.textContent = message;
    quranUploadMessage.className = `message ${type}`;
    setTimeout(() => quranUploadMessage.textContent = '', 3000);
}

function showValuesUploadMessage(message, type) {
    valuesUploadMessage.textContent = message;
    valuesUploadMessage.className = `message ${type}`;
    setTimeout(() => valuesUploadMessage.textContent = '', 3000);
}

function showMagazineUploadMessage(message, type) {
    magazineUploadMessage.textContent = message;
    magazineUploadMessage.className = `message ${type}`;
    setTimeout(() => magazineUploadMessage.textContent = '', 3000);
}

// التنقل بين الأقسام
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        
        // إزالة النشط من جميع الروابط
        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
        
        // إضافة النشط للرابط الحالي
        this.classList.add('active');
        
        // التمرير للقسم المطلوب
        const targetId = this.getAttribute('href').substring(1);
        const targetSection = document.getElementById(targetId);
        
        if (targetSection) {
            targetSection.scrollIntoView({ behavior: 'smooth' });
        }
    });
});