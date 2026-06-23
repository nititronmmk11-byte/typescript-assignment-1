let productName: string = "Mechanical Keyboard";
let pricePerUnit: number = 1200;
let quantity: number = 2;
let isMember: boolean = true;

let totalPrice: number = pricePerUnit * quantity;
let discount: number = (totalPrice > 1000 || isMember) ? 0.10 : 0;
let finalPrice: number = totalPrice - (totalPrice * discount);

console.log(`Product: ${productName}, Quantity: ${quantity}`);
console.log(`Total Price: ${totalPrice}`);
console.log(`Discount Applied: ${discount > 0}`);
console.log(`Final Price: ${finalPrice}`);