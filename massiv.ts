const numbers: number[] = [12, 45, 7, 89, 34, 16]

function getSum(arr: number[]): number {
  return arr.reduce((acc, current) => acc + current, 0);
}
console.log("Сумма элементов:", getSum(numbers));

function getMax(arr: number[]): number {
  if (arr.length === 0) {
    throw new Error("Массив пуст");
  }
  return Math.max(...arr);
}
console.log("Максимальное число:", getMax(numbers));


function getAverage(arr: number[]): number {
  if (arr.length === 0) return 0;
  return getSum(arr) / arr.length;
}
console.log("Среднее арифметическое:", getAverage(numbers).toFixed(2));


function getEvenNumbers(arr: number[]): number[] {
  return arr.filter((num) => num % 2 === 0);
}
console.log("Только четные числа:", getEvenNumbers(numbers));


function containsNumber(arr: number[], target: number): boolean {
  return arr.includes(target);
}
console.log("Есть ли число 89:", containsNumber(numbers, 89));
console.log("Есть ли число 100:", containsNumber(numbers, 100));