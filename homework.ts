// 1. Array va Tuple bilan ishlash

// 1.1 Minimum qiymatni topish
function findMin(arr: number[]): number {
  return Math.min(...arr);
}
console.log(findMin([5, 2, 9, 1, 7])); 

// 1.2 Matn arrayini birlashtirish
function joinStrings(arr: string[]): string {
  return arr.join(", ");
}
console.log(joinStrings(["salom", "dunyo", "typescript"])); // salom, dunyo, typescript

// 1.3 Tuple bilan foydalanuvchi login
let userLogin: [string, Date, boolean] = ["ogabek", new Date(), true];
console.log(`User: ${userLogin[0]}, LoginTime: ${userLogin[1]}, isLoggedIn: ${userLogin[2]}`);


// 2. Type Aliases bilan ishlash

// 2.1 Telefon modeli
type Phone = {
  brand: string;
  model: string;
  price: number;
};

let phones: Phone[] = [
  { brand: "Apple", model: "iPhone 15", price: 1500 },
  { brand: "Samsung", model: "S24", price: 1200 },
  { brand: "Xiaomi", model: "Mi 13", price: 800 },
];

function getMaxPricePhone(phones: Phone[]): Phone {
  return phones.reduce((max, phone) => (phone.price > max.price ? phone : max));
}
console.log(getMaxPricePhone(phones));

// 2.2 O‘quvchilar ro‘yxati
type Student = {
  name: string;
  grade: number;
  isActive: boolean;
};

let students: Student[] = [
  { name: "Ali", grade: 5, isActive: true },
  { name: "Vali", grade: 3, isActive: false },
  { name: "Hasan", grade: 4, isActive: true },
];

function getActiveStudents(students: Student[]): Student[] {
  return students.filter(s => s.isActive);
}
console.log(getActiveStudents(students));


// 3. Union Types bilan ishlash

// 3.1 Narx formatlash
function formatPrice(price: string | number): number {
  return typeof price === "string" ? parseFloat(price) : price;
}
console.log(formatPrice("123.45")); 
console.log(formatPrice(200)); 

// 3.2 Input qiymatni tekshirish
function checkInput(input: boolean | string): void {
  if (typeof input === "boolean") {
    console.log(input ? "true" : "false");
  } else {
    console.log(`Matn uzunligi: ${input.length}`);
  }
}
checkInput(true);
checkInput("typescript");


// 4. Primitive Types bilan ishlash

// 4.1 Yosh bo‘yicha qaror
function isAdult(age: number): boolean {
  return age >= 18;
}
console.log(isAdult(20)); // true
console.log(isAdult(15)); // false

// 4.2 Ismingiz mavjudmi?
let username: string | null | undefined = null;
let finalName = username ?? "Mehmon";
console.log(finalName);


// 5. Void va Never bilan ishlash

// 5.1 Xush kelibsiz xabari
function sayWelcome(): void {
  console.log("Xush kelibsiz!");
}
sayWelcome();

// 5.2 Doimiy xatolik
function throwError(message: string): never {
  throw new Error(message);
}
// throwError("Xatolik yuz berdi!");


// 6. Qo‘shimcha masalalar

// 6.1 Fibonacci sonlari
function fibonacci(n: number): number[] {
  let result: number[] = [0, 1];
  for (let i = 2; i < n; i++) {
    result[i] = result[i - 1] + result[i - 2];
  }
  return result.slice(0, n);
}
console.log(fibonacci(10)); // [0,1,1,2,3,5,8,13,21,34]

// 6.2 Interfeys orqali mahsulot
interface Product {
  id: number;
  name: string;
  price: number;
  inStock: boolean;
}

let products: Product[] = [
  { id: 1, name: "Laptop", price: 1200, inStock: true },
  { id: 2, name: "Mouse", price: 50, inStock: true },
  { id: 3, name: "Monitor", price: 300, inStock: false },
];

let expensiveProducts = products.filter(p => p.price > 100);
console.log(expensiveProducts);
