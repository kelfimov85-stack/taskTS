function sum(a: number, b: number): number {
  return a + b;
}
console.log("Сумма:", sum(15, 27));


function isAdult(age: number): boolean {
  return age >= 18;
}
console.log("Совершеннолетний (20):", isAdult(20));
console.log("Совершеннолетний (16):", isAdult(16));



function getFullName(firstName: string, lastName: string): string {
  return `${firstName} ${lastName}`;
}
console.log("Полное имя:", getFullName("Иван", "Петров"));


function calculateDiscount(price: number, discountPercent: number): number {
  return price - (price * discountPercent) / 100;
}
console.log("Цена со скидкой 15% от 2000:", calculateDiscount(2000, 15));


function printMessage(message: string): void {
  console.log(message);
}
printMessage("Тестовое сообщение из функции printMessage");