let bookTitle: string = "TypeScript Mastery";
let isbn: string = "978-0123456789";
let price: number = 600;
let bookInfo: [string, number] = [bookTitle, price];

let isAvailable: boolean = true;
let discountRate: number = 0.15;
let discountedPrice: number = bookInfo[1] * (1 - discountRate);

let isPremium: boolean = bookInfo[1] > 500;

if (isPremium && isAvailable) {
    console.log(`Book: ${bookInfo[0]} is Premium. Status: สามารถจัดแสดงที่หน้าตู้โชว์ได้`);
} else {
    console.log(`Book: ${bookInfo[0]} is not Premium or not available.`);
}
console.log(`Discounted Price: ${discountedPrice}`);