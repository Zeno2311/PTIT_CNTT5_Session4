type Product = {
    id: string;
    name: string;
    price: number;
    category: {
        id: string;
        name: string;
    },
    discont?: number;
}

let lishtProduct: Product[] = [
    {id: "P001", name: "Laptop", price: 15000000, category: {id: "C001", name: "Electronics"}},
    {id: "P002", name: "Smartphone", price: 8000000, category: {id: "C001", name: "Electronics"}, discont: 10},
    {id: "P003", name: "Tablet", price: 6000000, category: {id: "C001", name: "Electronics"}},
];

function getFinalPrice(product: Product): number {
    if (product.discont) {
        return product.price - (product.price * product.discont / 100);
    }
    return product.price;
}
function printProductInfo(product: Product): void {
    console.log(`ID: ${product.id}`);
    console.log(`Tên: ${product.name}`);
    console.log(`Giá gốc: ${product.price.toLocaleString('vi-VN')} VND`);
    if (product.discont) {
        console.log(`Giá sau khi giảm: ${getFinalPrice(product).toLocaleString('vi-VN')} VND`);
    }
    console.log(`Danh mục: ${product.category.name}`);
}
lishtProduct.forEach(product => {
    printProductInfo(product);
    console.log('-------------------');
});