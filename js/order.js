// Order Management

function createOrder(orderData) {
    const user = getUser();
    
    const order = {
        id: Date.now(),
        userId: user.phone,
        ...orderData,
        status: 'pending',
        createdAt: new Date().toISOString()
    };
    
    // Get existing orders
    let orders = getAllOrders();
    orders.push(order);
    
    // Save to localStorage
    localStorage.setItem('ayamkt_orders', JSON.stringify(orders));
    localStorage.setItem('ayamkt_current_order', JSON.stringify(order));
    
    return order;
}

function getAllOrders() {
    const orders = localStorage.getItem('ayamkt_orders');
    return orders ? JSON.parse(orders) : [];
}

function getCurrentOrder() {
    const order = localStorage.getItem('ayamkt_current_order');
    return order ? JSON.parse(order) : null;
}

function updateOrderStatus(orderId, status) {
    let orders = getAllOrders();
    orders = orders.map(order => {
        if (order.id === orderId) {
            order.status = status;
        }
        return order;
    });
    
    localStorage.setItem('ayamkt_orders', JSON.stringify(orders));
}