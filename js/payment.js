// Payment Logic

function uploadPaymentProof(orderId, proofUrl) {
    let orders = getAllOrders();
    
    orders = orders.map(order => {
        if (order.id === orderId) {
            order.paymentProof = proofUrl;
            order.status = 'waiting_confirmation';
            order.paymentDate = new Date().toISOString();
        }
        return order;
    });
    
    localStorage.setItem('ayamkt_orders', JSON.stringify(orders));
}

function getPaymentInfo() {
    return {
        bank: 'BCA',
        accountNumber: '1234567890',
        accountName: 'AYAMKT'
    };
}