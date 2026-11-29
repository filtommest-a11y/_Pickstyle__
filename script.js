const masters = [
    { id: 1, type: 'manicure', name: 'Анна С.', city: 'Москва', style: 'Минимализм', price: 1500, date: 'Завтра', img: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=400&q=80', address: 'ул. Тверская, д. 10', phone: '+7 (999) 111-22-33', social: '@anna_nails', social2: 'anna_nails_vk' },
    { id: 2, type: 'manicure', name: 'Елена В.', city: 'Москва', style: 'Нюд / Естественность', price: 2000, date: 'Сегодня', img: 'https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&w=400&q=80', address: 'Кутузовский пр-т, д. 5', phone: '+7 (999) 222-33-44', social: '@elena_beauty', social2: 'elena_beauty_vk' },
    { id: 3, type: 'hair', name: 'Дмитрий К.', city: 'Москва', style: 'Классика', price: 3000, date: '25 мая', img: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=400&q=80', address: 'ул. Арбат, д. 20', phone: '+7 (999) 333-44-55', social: '@dmitry_hair', social2: 'dmitry_hair_vk' },
    { id: 4, type: 'hair', name: 'Ольга М.', city: 'Санкт-Петербург', style: 'Яркий / Креатив', price: 2500, date: 'Завтра', img: 'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&w=400&q=80', address: 'Невский пр-т, д. 50', phone: '+7 (999) 444-55-66', social: '@olga_creative', social2: 'olga_creative_vk' },
    { id: 5, type: 'manicure', name: 'Ирина П.', city: 'Казань', style: 'Яркий / Креатив', price: 1800, date: '26 мая', img: 'https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&w=400&q=80', address: 'ул. Баумана, д. 15', phone: '+7 (999) 555-66-77', social: '@irina_nails', social2: 'irina_nails_vk' }
];

let currentTab = 'manicure';
let userProfile = { city: 'Москва', style: 'Минимализм', nickname: 'Пользователь' };
let activeFilters = { city: '', style: '', priceMin: null, priceMax: null };

function goToApp() {
    document.getElementById('reg-screen').classList.remove('active');
    document.getElementById('main-screen').classList.add('active');
    document.getElementById('bottom-nav').style.display = 'flex';
    renderFeed();
}

function switchScreen(screenName) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById(screenName + '-screen').classList.add('active');
    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
    if (screenName === 'main') document.querySelectorAll('.nav-item')[0].classList.add('active');
    if (screenName === 'profile') document.querySelectorAll('.nav-item')[1].classList.add('active');
}

function switchTab(tab, event) {
    currentTab = tab;
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    event.target.classList.add('active');
    renderFeed();
}

function toggleFilterPanel() {
    document.getElementById('filter-panel').classList.toggle('active');
}

function applyFilters() {
    activeFilters.city = document.getElementById('filter-city').value;
    activeFilters.style = document.getElementById('filter-style').value;
    const minVal = document.getElementById('filter-price-min').value;
    const maxVal = document.getElementById('filter-price-max').value;
    activeFilters.priceMin = minVal ? parseInt(minVal) : null;
    activeFilters.priceMax = maxVal ? parseInt(maxVal) : null;
    renderFeed();
    toggleFilterPanel();
}

function resetFilters() {
    document.getElementById('filter-city').value = '';
    document.getElementById('filter-style').value = '';
    document.getElementById('filter-price-min').value = '';
    document.getElementById('filter-price-max').value = '';
    activeFilters = { city: '', style: '', priceMin: null, priceMax: null };
    renderFeed();
    toggleFilterPanel();
}

function renderFeed() {
    const container = document.getElementById('feed-container');
    container.innerHTML = '';
    let filtered = masters.filter(m => m.type === currentTab);
    if (activeFilters.city) filtered = filtered.filter(m => m.city === activeFilters.city);
    if (activeFilters.style) filtered = filtered.filter(m => m.style === activeFilters.style);
    if (activeFilters.priceMin !== null) filtered = filtered.filter(m => m.price >= activeFilters.priceMin);
    if (activeFilters.priceMax !== null) filtered = filtered.filter(m => m.price <= activeFilters.priceMax);

    filtered.sort((a, b) => {
        let aScore = 0, bScore = 0;
        if (a.city === userProfile.city) aScore += 2;
        if (a.style === userProfile.style) aScore += 1;
        if (b.city === userProfile.city) bScore += 2;
        if (b.style === userProfile.style) bScore += 1;
        return bScore - aScore;
    });

    if (filtered.length === 0) {
        container.innerHTML = '<p style="text-align:center; color:#9a8fa8; margin-top:20px;">По вашему запросу мастеров не найдено. Попробуйте изменить фильтры.</p>';
        return;
    }

    filtered.forEach(master => {
        const card = document.createElement('div');
        card.className = 'master-card';
        card.innerHTML = `
            <img src="${master.img}" alt="${master.name}">
            <div class="master-info">
                <div>
                    <div class="master-name">${master.name}</div>
                    <div class="master-style">${master.style}</div>
                </div>
                <div style="text-align: right;">
                    <div class="master-price">${master.price} ₽</div>
                    <div class="master-date">📅 ${master.date}</div>
                </div>
            </div>
            <div class="master-city">📍 ${master.city}</div>
        `;
        card.onclick = () => openMasterModal(master);
        container.appendChild(card);
    });
}

function openMasterModal(master) {
    document.getElementById('master-modal').classList.add('active');
    document.getElementById('modal-master-name').innerText = master.name;
    document.getElementById('modal-master-style').innerText = 'Стиль: ' + master.style;
    document.getElementById('modal-master-price').innerText = 'Услуга: ' + master.price + ' ₽';
    document.getElementById('modal-master-address').innerText = master.address;
    document.getElementById('modal-master-phone').innerText = master.phone;
    document.getElementById('modal-master-social').innerText = master.social;
    document.getElementById('modal-master-social').href = `https://instagram.com/${master.social.replace('@','')}`;
    document.getElementById('modal-master-social2').innerText = master.social2;
    document.getElementById('modal-master-social2').href = `https://vk.com/${master.social2}`;
    generateCalendar();
}

function closeModal() {
    document.getElementById('master-modal').classList.remove('active');
    document.getElementById('timeslots').innerHTML = '';
}

function generateCalendar() {
    const grid = document.getElementById('calendar-grid');
    grid.innerHTML = '';
    for (let i = 1; i <= 14; i++) {
        const dayDiv = document.createElement('div');
        dayDiv.className = 'day';
        dayDiv.innerText = i;
        if (i % 7 === 6 || i % 7 === 0) {
            dayDiv.classList.add('disabled');
        } else {
            dayDiv.classList.add('available');
            dayDiv.onclick = () => selectDate(dayDiv);
        }
        grid.appendChild(dayDiv);
    }
}

function selectDate(dayElement) {
    document.querySelectorAll('.day').forEach(d => d.classList.remove('selected'));
    dayElement.classList.add('selected');
    const timeslots = document.getElementById('timeslots');
    timeslots.innerHTML = '';
    const times = ['10:00', '12:30', '15:00', '17:30', '19:00'];
    times.forEach(time => {
        const slot = document.createElement('div');
        slot.className = 'slot';
        slot.innerText = time;
        slot.onclick = () => {
            document.querySelectorAll('.slot').forEach(s => s.classList.remove('selected'));
            slot.classList.add('selected');
            alert(`Вы записаны на ${dayElement.innerText} число в ${time}!`);
        };
        timeslots.appendChild(slot);
    });
}

function updateProfile() {
    const nick = document.getElementById('input-nickname').value;
    const city = document.getElementById('input-city').value;
    const style = document.getElementById('input-style').value;
    userProfile.nickname = nick;
    userProfile.city = city;
    userProfile.style = style;
    document.getElementById('display-nickname').innerText = nick;
    document.getElementById('user-city-display').innerText = city;
    renderFeed();
}

window.onload = () => {
    document.getElementById('bottom-nav').style.display = 'none';
};
