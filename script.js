// 1. ฐานข้อมูลการ์ตูน (ห้ามลบ)
const comicsData = {
    "Dressed as the sister of the vest boss": { type: "Manhua", chapters: 15, img: "picture/n1.png" },
    "My ex-girlfriend became my boss": { type: "Manhua", chapters: 12, img: "picture/10.jpg" },
    "hypothermia": { type: "Manhua", chapters: 12, img: "picture/y3.png" },
    "Beneath the Lady’s Mask": { type: "Manhua", chapters: 300, img: "picture/a3.jpg" },
    "Ding Fleeting Years has planned for me for a long time": { type: "Manhua", chapters: 100, img: "picture/a5.jpg" },
    "Trash of the Count s Family": { type: "Manhwa", chapters: 20, img: "picture/b2.jpg" },
    "The world without my sister who everyone loved": { type: "Manhwa", chapters: 18, img: "picture/t1.jpg" },
    "Solo Leveling": { type: "Manhwa", chapters: 179, img: "picture/S1.jpg" },
    "The Stellar Swordmaster": { type: "Manhwa", chapters: 18, img: "picture/b1.jpg" },
    "The Bad Ending Of The Otome Game": { type: "Manhwa", chapters: 450, img: "picture/t2.jpg" },
    "one piece": { type: "Manga", chapters: 10, img: "picture/o1.jpg" },
    "Jujutsu Kaisen": { type: "Manga", chapters: 100, img: "picture/j1.png" },
    "Naruto": { type: "Manga", chapters: 700, img: "picture/n1.jpg" },
    "Kimetsu no yaiba": { type: "Manga", chapters: 205, img: "picture/k1.jpg" },
    "JoJo's Bizarre Adventure: Part 3": { type: "Manga", chapters: 10, img: "picture/j1.jpg" }
};

const gridLayout = {
    'grid-recommended': ["Dressed as the sister of the vest boss", "Solo Leveling", "Trash of the Count s Family", "one piece", "Naruto"],
    'grid-manga': ["one piece", "Jujutsu Kaisen", "Naruto", "Kimetsu no yaiba", "JoJo's Bizarre Adventure: Part 3"],
    'grid-manhwa': ["Solo Leveling", "The Stellar Swordmaster", "Trash of the Count s Family", "The world without my sister who everyone loved", "The Bad Ending Of The Otome Game"],
    'grid-manhua': ["Dressed as the sister of the vest boss", "My ex-girlfriend became my boss", "hypothermia", "Beneath the Lady’s Mask", "Ding Fleeting Years has planned for me for a long time"]
};

// 2. ตัวเก็บข้อมูล
let bookmarkList = new Set();
let historyList = new Set();
let isLoggedIn = false;

// 3. ฟังก์ชันสลับหน้าและแสดงปุ่ม Log Out
function showPage(page) {
    document.querySelectorAll('.view-page').forEach(p => p.style.display = 'none');
    const target = document.getElementById('page-' + page);
    if (target) target.style.display = 'block';

    if (page === 'setting') {
        const logoutBtn = document.getElementById('logout-btn');
        if (logoutBtn) logoutBtn.style.display = isLoggedIn ? 'inline-block' : 'none';
    }

    document.querySelectorAll('.nav-icons i').forEach(i => i.classList.remove('active'));
    if (page === 'home') document.getElementById('nav-home')?.classList.add('active');
    if (page === 'history') document.getElementById('nav-history')?.classList.add('active');
    if (page === 'bookmark') document.getElementById('nav-bookmark')?.classList.add('active');
    if (page === 'coins') document.getElementById('nav-coins')?.classList.add('active');
    if (page === 'setting') document.getElementById('nav-cog')?.classList.add('active');
    if (page === 'login' || page === 'signup') document.getElementById('nav-user')?.classList.add('active');
    
    window.scrollTo(0, 0);
}

// 4. จัดการการเข้าสู่ระบบ
function handleAuth(type) {
    if (type === 'login') {
        isLoggedIn = true;
        alert('Logged In Successfully!');
        showPage('home');
    } else {
        alert('Account Created! Please Log In.');
        showPage('login');
    }
}

function handleLogout() {
    isLoggedIn = false;
    alert('Logged Out!');
    showPage('home');
}

// 5. ฟังก์ชันเดิม (Bookmark, Grids, Details)
function createCard(title) {
    const data = comicsData[title];
    const isB = bookmarkList.has(title);
    const imgPath = data ? data.img : "";
    const bgStyle = imgPath ? `background-image: url('${imgPath}'); background-size: cover; background-position: center;` : "background-color: #b59cc4;";
    return `<div class="comic-card" onclick="openComic('${title}')" style="${bgStyle}"><div class="top-info"><button class="heart-btn" onclick="toggleBookmark(event, this, '${title}')"><i class="${isB ? 'fas' : 'far'} fa-bookmark" style="color: ${isB ? '#ff8ab1' : 'white'}"></i></button></div><div class="comic-title">${title}</div></div>`;
}

function toggleBookmark(event, btn, title) {
    if (event) event.stopPropagation();
    if (!bookmarkList.has(title)) bookmarkList.add(title); else bookmarkList.delete(title);
    refreshUI();
}

function refreshUI() {
    for (const [id, titles] of Object.entries(gridLayout)) {
        const grid = document.getElementById(id);
        if (grid) grid.innerHTML = titles.map(t => createCard(t)).join('');
    }
    const bGrid = document.getElementById('grid-bookmark');
    if (bGrid) bGrid.innerHTML = Array.from(bookmarkList).map(t => createCard(t)).join('');
    const hGrid = document.getElementById('grid-history');
    if (hGrid) hGrid.innerHTML = Array.from(historyList).reverse().map(t => createCard(t)).join('');
}

function openComic(title) {
    const data = comicsData[title] || { type: "Unknown", chapters: 5, img: "" };
    document.getElementById('detail-title').innerText = title;
    document.getElementById('detail-type').innerText = data.type;
    const cover = document.querySelector('.detail-cover');
    if (cover) { cover.style.backgroundImage = data.img ? `url('${data.img}')` : ""; cover.style.backgroundSize = "cover"; }
    const detailBtn = document.getElementById('detail-fav-btn');
    if(detailBtn) detailBtn.onclick = (e) => toggleBookmark(e, detailBtn, title);
    let html = "";
    for (let i = 1; i <= data.chapters; i++) html += `<div class="chapter-item"><span>Episode ${i}</span><span>${i > 5 ? '35 C' : 'Free'}</span></div>`;
    document.getElementById('chapter-list').innerHTML = html;
    historyList.add(title);
    showPage('detail');
    refreshUI();
}

function scrollToSection(id) {
    const el = document.getElementById('section-' + id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
}

function renderCoinStore() {
    const coins = [{a:"50 เหรียญ", p:"35 บาท"}, {a:"150 เหรียญ", p:"75 บาท"}, {a:"450 เหรียญ", p:"200 บาท"}, {a:"650 เหรียญ", p:"400 บาท"}, {a:"900 เหรียญ", p:"700 บาท"}, {a:"1000 เหรียญ", p:"750 บาท"}, {a:"1500 เหรียญ", p:"1000 บาท"}, {a:"2500 เหรียญ", p:"1650 บาท"}, {a:"5000 เหรียญ", p:"3500 บาท"}, {a:"7500 เหรียญ", p:"5200 บาท"}];
    const store = document.getElementById('coin-store-list');
    if (store) store.innerHTML = coins.map(c => `<div class="coin-card-store"><div class="coin-icon-gold"><i class="fas fa-dollar-sign"></i></div><h3 class="coin-amount">${c.a}</h3><p class="coin-price">${c.p}</p><button class="btn-buy" onclick="alert('Bought!')">Buy Now</button></div>`).join('');
}

// ฟังก์ชันสำหรับ เปิด/ปิด การมองเห็นรหัสผ่าน
function togglePassword(inputId, icon) {
    const passwordInput = document.getElementById(inputId);
    
    if (passwordInput.type === "password") {
        // เปลี่ยนเป็นโหมดโชว์ตัวหนังสือ
        passwordInput.type = "text";
        // เปลี่ยนไอคอนเป็นรูปตาปิด (ขีดฆ่า)
        icon.classList.replace("fa-eye", "fa-eye-slash");
    } else {
        // เปลี่ยนกลับเป็นโหมดซ่อนรหัส
        passwordInput.type = "password";
        // เปลี่ยนไอคอนเป็นรูปตาปกติ
        icon.classList.replace("fa-eye-slash", "fa-eye");
    }
}
window.onload = () => { refreshUI(); renderCoinStore(); };

// --- แก้ไขฟังก์ชัน showPage เพื่อดักสถานะ User ---
function showPage(page) {
    // ซ่อนทุกหน้า
    document.querySelectorAll('.view-page').forEach(p => p.style.display = 'none');
    
    // เงื่อนไข: ถ้ากดหน้า login แต่ล็อกอินอยู่แล้ว ให้ข้ามไปหน้า user ทันที
    let targetPageId = page;
    if (page === 'login' && isLoggedIn) {
        targetPageId = 'user';
    }

    const target = document.getElementById('page-' + targetPageId);
    if (target) target.style.display = 'block';

    // จัดการสีไอคอน Active บน Navbar
    document.querySelectorAll('.nav-icons i').forEach(i => i.classList.remove('active'));
    if (targetPageId === 'home') document.getElementById('nav-home')?.classList.add('active');
    if (targetPageId === 'history') document.getElementById('nav-history')?.classList.add('active');
    if (targetPageId === 'bookmark') document.getElementById('nav-bookmark')?.classList.add('active');
    if (targetPageId === 'coins') document.getElementById('nav-coins')?.classList.add('active');
    if (targetPageId === 'setting') document.getElementById('nav-cog')?.classList.add('active');
    if (targetPageId === 'login' || targetPageId === 'signup' || targetPageId === 'user') {
        document.getElementById('nav-user')?.classList.add('active');
    }
    
    // จัดการปุ่ม Logout ในหน้า Setting
    if (targetPageId === 'setting') {
        const logoutBtn = document.getElementById('logout-btn');
        if (logoutBtn) logoutBtn.style.display = isLoggedIn ? 'inline-block' : 'none';
    }
    
    window.scrollTo(0, 0);
}

// --- แก้ไข handleAuth (ล็อกอินแล้วพาไปหน้า User) ---
function handleAuth(type) {
    if (type === 'login') {
        isLoggedIn = true;
        alert('Logged In Successfully!');
        showPage('user'); // เปลี่ยนจาก home เป็น user
    } else {
        alert('Account Created! Please Log In.');
        showPage('login');
    }
}

// --- แก้ไข handleLogout (ล็อกเอาท์แล้วพาไปหน้า Login) ---
function handleLogout() {
    isLoggedIn = false;
    alert('Logged Out!');
    showPage('login'); // ออกจากระบบแล้วกลับไปหน้า Login
}

// --- เพิ่มฟังก์ชันนี้ลงไปในไฟล์ script.js ---

function editUsername() {
    // 1. ดึงชื่อปัจจุบันออกมา
    const currentName = document.getElementById('display-username').innerText;
    
    // 2. ใช้ prompt รับค่าชื่อใหม่ (หรือจะทำเป็น Modal สวยๆ ภายหลังก็ได้)
    const newName = prompt("กรุณาใส่ชื่อ Username ใหม่ของคุณ:", currentName);
    
    // 3. ตรวจสอบว่าผู้ใช้ใส่ค่ามาจริงหรือไม่ (ไม่เป็นค่าว่าง และไม่กดยกเลิก)
    if (newName !== null && newName.trim() !== "") {
        // อัปเดตชื่อในหน้า My Account
        document.getElementById('display-username').innerText = newName.trim();
        
        // แจ้งเตือนความสำเร็จ
        alert("เปลี่ยนชื่อเป็น '" + newName.trim() + "' เรียบร้อยแล้ว!");
    }
}

// --- อย่าลืมอัปเดต handleLogout เพื่อ Reset ชื่อกลับเป็นค่าเริ่มต้น (ถ้าต้องการ) ---
function handleLogout() {
    isLoggedIn = false;
    // (ทางเลือก) รีเซ็ตชื่อกลับเป็นค่าเริ่มต้นเมื่อ Log Out
    // document.getElementById('display-username').innerText = "GardenToon_User"; 
    alert('Logged Out!');
    showPage('login');
}