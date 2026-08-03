function switchTab(tabId) {
    document.querySelectorAll('.tab-content').forEach(el => el.classList.add('hidden'));
    document.getElementById('tab-' + tabId).classList.remove('hidden');
    
    document.querySelectorAll('.tab-btn').forEach(el => el.classList.remove('active-tab'));
    document.getElementById('btn-' + tabId).classList.add('active-tab');

    const titles = {
        'dashboard': 'Tổng quan hệ thống',
        'accounts': 'Quản lý Tài khoản',
        'items': 'Kho Vật Phẩm (aaaaaa)'
    };
    document.getElementById('page-title').innerText = titles[tabId];

    if(tabId === 'items') loadItems();
}

async function fetchData() {
    try {
        const dashRes = await fetch('/api/dashboard');
        const dashData = await dashRes.json();
        document.getElementById('stat-total-acc').innerText = dashData.totalAccounts;
        document.getElementById('stat-max-level').innerText = dashData.maxLevelAccounts;
        document.getElementById('stat-total-beli').innerText = dashData.totalBeli.toLocaleString();

        const accRes = await fetch('/api/accounts');
        const accData = await accRes.json();
        const tbody = document.getElementById('accounts-table-body');
        tbody.innerHTML = '';
        
        accData.forEach(acc => {
            const tr = document.createElement('tr');
            tr.className = "hover:bg-gray-800/50 transition-colors";
            tr.innerHTML = `
                <td class="p-4 border-b border-gray-700 font-bold text-white">${acc.username}</td>
                <td class="p-4 border-b border-gray-700 ${acc.level === 2550 ? 'text-green-400 font-semibold' : ''}">${acc.level}</td>
                <td class="p-4 border-b border-gray-700 text-purple-400">${acc.fruit || 'None'}</td>
                <td class="p-4 border-b border-gray-700">
                    <div class="text-yellow-400"><i class="fa-solid fa-coins mr-1"></i> ${acc.beli.toLocaleString()}</div>
                    <div class="text-pink-400 text-sm"><i class="fa-solid fa-f mr-1"></i> ${acc.fragments.toLocaleString()}</div>
                </td>
                <td class="p-4 border-b border-gray-700 text-center">
                    <span class="px-2 py-1 rounded text-xs font-bold ${acc.status === 'Online' ? 'bg-green-500/20 text-green-400' : 'bg-gray-600/50 text-gray-400'}">
                        ${acc.status}
                    </span>
                </td>
            `;
            tbody.appendChild(tr);
        });
    } catch (err) {
        console.error("Lỗi tải dữ liệu:", err);
    }
}

async function loadItems() {
    const grid = document.getElementById('items-grid');
    grid.innerHTML = '<div class="col-span-full text-center py-10 text-gray-400">Đang tải ảnh từ thư mục aaaaaa...</div>';
    
    try {
        const res = await fetch('/api/items');
        const files = await res.json();
        
        grid.innerHTML = '';
        if(files.length === 0) {
            grid.innerHTML = '<div class="col-span-full text-center text-gray-500">Chưa có ảnh nào trong thư mục aaaaaa!</div>';
            return;
        }

        files.forEach(file => {
            const card = document.createElement('div');
            card.className = "bg-card rounded-lg overflow-hidden border border-gray-700 shadow";
            card.innerHTML = `
                <div class="aspect-square bg-darker flex items-center justify-center">
                    <img src="/aaaaaa/${file}" alt="${file}" class="object-cover w-full h-full" onerror="this.src='https://placehold.co/300x300?text=Error'">
                </div>
                <div class="p-2 text-center text-xs truncate text-gray-300">${file}</div>
            `;
            grid.appendChild(card);
        });
    } catch (err) {
        grid.innerHTML = '<div class="col-span-full text-center text-red-400">Không thể tải kho ảnh!</div>';
    }
}

document.addEventListener('DOMContentLoaded', () => {
    fetchData();
    setInterval(fetchData, 10000);
});
