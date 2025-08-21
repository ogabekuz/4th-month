// ==================== BONUS TASKS ====================

// 1. Mini e-commerce
console.log("\n=== BONUS: Mini E-commerce ===");
abstract class Product {
    constructor(protected name: string, protected price: number) {}
    
    abstract getDiscountPrice(): number;
    
    getName(): string {
        return this.name;
    }
    
    getPrice(): number {
        return this.price;
    }
}

class Clothes extends Product {
    getDiscountPrice(): number {
        return this.price * 0.8; // 20% discount
    }
}

class Electronics extends Product {
    getDiscountPrice(): number {
        return this.price * 0.9; // 10% discount
    }
}

class Book extends Product {
    getDiscountPrice(): number {
        return this.price * 0.85; // 15% discount
    }
}

type ProductCategory = "clothes" | "electronics" | "books";
const productCatalog: Record<ProductCategory, Product[]> = {
    clothes: [
        new Clothes("T-Shirt", 25),
        new Clothes("Jeans", 60)
    ],
    electronics: [
        new Electronics("Smartphone", 500),
        new Electronics("Laptop", 1200)
    ],
    books: [
        new Book("TypeScript Guide", 30),
        new Book("JavaScript Patterns", 40)
    ]
};

Object.entries(productCatalog).forEach(([category, products]) => {
    console.log(`\n${category.toUpperCase()}:`);
    products.forEach(product => {
        console.log(`  ${product.getName()}: $${product.getPrice()} → $${product.getDiscountPrice().toFixed(2)} (with discount)`);
    });
});

// 2. User Authentication Mock
console.log("\n=== BONUS: User Authentication Mock ===");
interface AuthUser {
    name?: string;
    email?: string;
    password?: string;
    age?: number;
}

const registerUser = (userData: Required<AuthUser>): Required<AuthUser> => {
    console.log("Registering user with all required fields:", userData);
    return userData;
};

const updateUserProfile = (userId: string, updates: Partial<AuthUser>): Partial<AuthUser> => {
    console.log(`Updating user ${userId} with:`, updates);
    return updates;
};

const getUserList = (users: AuthUser[]): Pick<AuthUser, "name" | "email">[] => {
    return users.map(user => ({
        name: user.name,
        email: user.email
    }));
};

// Examples
const registeredUser = registerUser({
    name: "John Smith",
    email: "john.smith@example.com",
    password: "securepass123",
    age: 28
});

updateUserProfile("user123", { age: 29 });

const usersList = getUserList([
    { name: "Alice", email: "alice@example.com", age: 25 },
    { name: "Bob", email: "bob@example.com", age: 30 }
]);
console.log("User list:", usersList);

// 3. Shakllar maydoni hisoblash (ReturnType & Parameters bilan)
console.log("\n=== BONUS: Shakllar with ReturnType & Parameters ===");
const circle = new Circle(7);
const rectangle = new Rectangle(5, 8);
const triangle = new Triangle(6, 10);

// ReturnType bilan method natijasining tipi
type AreaReturnType = ReturnType<typeof circle.area>; // number


// Barcha shakllar bilan ishlash
const allShapes = [circle, rectangle, triangle];
allShapes.forEach((shape, index) => {
    const area: AreaReturnType = shape.area();
    console.log(`Shape ${index + 1} area: ${area.toFixed(2)}`);
});

console.log("\n=== Program completed successfully! ===");