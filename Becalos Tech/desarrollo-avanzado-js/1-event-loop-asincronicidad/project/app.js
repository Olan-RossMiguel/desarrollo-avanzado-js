const orderList = document.getElementById('orderList');
const addOrderBtn = document.getElementById('addOrderBtn');

let orderId = 1

addOrderBtn.addEventListener('click', () => {
    const order = { id: orderId++, status: 'En Proceso' };
    addOrder(order);
    processOrder(order);
});

function addOrder(order) {
    const listItem = document.createElement('li');
    listItem.id = `order-${order.id}`;
    listItem.innerHTML = `<i class="fas fa-user order-icon"></i> Pedido ${order.id}: ${order.status}`;
    orderList.appendChild(listItem);
}

function updateOrderStatus(order, status) {
    const listItem = document.getElementById(`order-${order.id}`);
    if (listItem) {
        listItem.innerHTML = `<i class="fas ${status === 'Completado' ? 'fa-mug-hot' : 'fa-user'} order-icon"></i> Pedido ${order.id}: ${status}`;
        if (status === 'Completado') {
            listItem.classList.add('completed');
        }
    }
}


async function processOrder(order) {
    await simulatePreparation();
    order.status = 'Completado';
    updateOrderStatus(order, order.status);
}

function simulatePreparation() {
    return new Promise(resolve => {
        const delay = Math.floor(Math.random() * 4000) + 3000; 
        setTimeout(() => {
            resolve();
        }, delay);
    });
}
