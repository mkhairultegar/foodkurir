// Authentication Logic

function login(phone) {
    const user = {
        phone: phone,
        role: phone === '081397384983' ? 'admin' : 'user'
    };
    
    localStorage.setItem('ayamkt_user', JSON.stringify(user));
    return user;
}

function logout() {
    localStorage.removeItem('ayamkt_user');
    window.location.href = 'index.html';
}

function getUser() {
    const user = localStorage.getItem('ayamkt_user');
    return user ? JSON.parse(user) : null;
}

function checkAuth() {
    const user = getUser();
    if (!user) {
        window.location.href = 'index.html';
    }
    return user;
}

// Login Form Handler
if (document.getElementById('loginForm')) {
    document.getElementById('loginForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const phone = document.getElementById('phoneInput').value;
        
        if (phone.length < 10) {
            alert('Nomor HP tidak valid!');
            return;
        }
        
        login(phone);
        window.location.href = 'home.html';
    });
}

// Logout handler - pastikan ini ada di semua halaman
document.addEventListener('DOMContentLoaded', function() {
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function(e) {
            e.preventDefault();
            if (confirm('Yakin ingin keluar?')) {
                logout();
            }
        });
    }
});