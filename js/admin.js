// Admin Functions

function loadAdminOrders() {
    const orders = getAllOrders();
    const pendingOrders = orders.filter(o => o.status === 'waiting_confirmation');
    const orderList = document.getElementById('adminOrderList');
    
    if (pendingOrders.length === 0) {
        orderList.innerHTML = '<p class="empty-state">Tidak ada pesanan menunggu konfirmasi</p>';
        return;
    }
    
    orderList.innerHTML = '';
    
    pendingOrders.forEach(order => {
        const orderCard = document.createElement('div');
        orderCard.className = 'order-card';
        
        orderCard.innerHTML = `
            <div class="order-header">
                <div>
                    <h4>${order.type === 'food' ? order.foodName : 'Pengiriman Barang'}</h4>
                    <p class="order-date">User: ${order.userId}</p>
                </div>
            </div>
            <div class="order-price">${formatCurrency(order.total)}</div>
            
            ${order.paymentProof ? `
                <div class="proof-info">
                    <strong>Bukti Transfer:</strong><br>
                    ${order.paymentProof}
                </div>
            ` : ''}
            
            <div class="admin-actions">
                <button class="btn-confirm" onclick="confirmPayment(${order.id})">
                    ✓ Konfirmasi
                </button>
                <button class="btn-reject" onclick="rejectOrder(${order.id})">
                    ✗ Batalkan
                </button>
            </div>
        `;
        
        orderList.appendChild(orderCard);
    });
}

function confirmPayment(orderId) {
    if (confirm('Konfirmasi pembayaran pesanan ini?')) {
        updateOrderStatus(orderId, 'confirmed');
        alert('Pesanan dikonfirmasi!');
        loadAdminOrders();
    }
}

function rejectOrder(orderId) {
    if (confirm('Batalkan pesanan ini?')) {
        let orders = getAllOrders();
        orders = orders.filter(o => o.id !== orderId);
        localStorage.setItem('ayamkt_orders', JSON.stringify(orders));
        alert('Pesanan dibatalkan');
        loadAdminOrders();
    }
}