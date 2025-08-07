"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let order = {
    orderId: "ORD12345",
    customerName: "Thái Sơn",
    items: [
        {
            product: {
                id: "P001",
                name: "Laptop",
                price: 12000000
            },
            quantity: 1
        },
        {
            product: {
                id: "P002",
                name: "Mouse",
                price: 2500000
            },
            quantity: 2
        }
    ],
    note: "Giao hàng sau 16h ngày mai"
};
function calculateOrderTotal(order) {
    return order.items.reduce((total, item) => {
        return total + item.product.price * item.quantity;
    }, 0);
}
function printOrder(order) {
    console.log(`Đơn hàng: ${order.orderId}`);
    console.log(`Tên khách hàng: ${order.customerName}`);
    console.log(`Sản phẩm:`);
    order.items.forEach(item => {
        console.log(`- ${item.product.name} (x${item.quantity}) -> ${(item.product.price * item.quantity).toLocaleString('vi-VN')} VND`);
    });
    console.log(`Tổng cộng: ${(calculateOrderTotal(order)).toLocaleString('vi-VN')} VND`);
    if (order.note) {
        console.log(`Ghi chú: ${order.note}`);
    }
}
printOrder(order);
