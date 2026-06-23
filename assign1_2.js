"use strict";
let bookTitle = "TypeScript Mastery";
let isbn = "978-0123456789";
let price = 600;
let bookInfo = [bookTitle, price];
let isAvailable = true;
let discountRate = 0.15;
let discountedPrice = bookInfo[1] * (1 - discountRate);
let isPremium = bookInfo[1] > 500;
if (isPremium && isAvailable) {
    console.log(`Book: ${bookInfo[0]} is Premium. Status: สามารถจัดแสดงที่หน้าตู้โชว์ได้`);
}
else {
    console.log(`Book: ${bookInfo[0]} is not Premium or not available.`);
}
console.log(`Discounted Price: ${discountedPrice}`);
