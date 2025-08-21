// ==================== ABSTRACT CLASSES ====================

// 1. Transport klassi
abstract class Transport {
    abstract move(): void;
}

class Car extends Transport {
    move(): void {
        console.log("Car is moving on road");
    }
}

class Bike extends Transport {
    move(): void {
        console.log("Bike is moving fast");
    }
}

class Plane extends Transport {
    move(): void {
        console.log("Plane is flying");
    }
}

console.log("=== Transport Examples ===");
const transports: Transport[] = [new Car(), new Bike(), new Plane()];
transports.forEach(transport => transport.move());

// 2. Shape (shakllar) masalasi
abstract class Shape {
    abstract area(): number;
}

class Circle extends Shape {
    constructor(private radius: number) {
        super();
    }
    
    area(): number {
        return Math.PI * this.radius * this.radius;
    }
}

class Rectangle extends Shape {
    constructor(private width: number, private height: number) {
        super();
    }
    
    area(): number {
        return this.width * this.height;
    }
}

class Triangle extends Shape {
    constructor(private base: number, private height: number) {
        super();
    }
    
    area(): number {
        return (this.base * this.height) / 2;
    }
}

console.log("\n=== Shape Areas ===");
const shapes: Shape[] = [
    new Circle(5),
    new Rectangle(4, 6),
    new Triangle(3, 8)
];

shapes.forEach((shape, index) => {
    console.log(`Shape ${index + 1} area: ${shape.area().toFixed(2)}`);
});

// 3. Hayvonlar ovozi
abstract class Animal {
    abstract makeSound(): void;
}

class Dog extends Animal {
    makeSound(): void {
        console.log("Woof! Woof!");
    }
}

class Cat extends Animal {
    makeSound(): void {
        console.log("Meow! Meow!");
    }
}

class Cow extends Animal {
    makeSound(): void {
        console.log("Moo! Moo!");
    }
}

console.log("\n=== Animal Sounds ===");
const animals: Animal[] = [new Dog(), new Cat(), new Cow()];
animals.forEach(animal => animal.makeSound());

