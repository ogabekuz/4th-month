// ==================== UTILITY TYPES ====================

// User interface for utility types examples
interface User {
    name?: string;
    email?: string;
    password?: string;
    age?: number;
}

// 1. Required
console.log("\n=== Required Utility Type ===");
const createUser = (userData: Required<User>): Required<User> => {
    return userData;
};

const newUser = createUser({
    name: "John Doe",
    email: "john@example.com",
    password: "securepassword",
    age: 25
});
console.log("Created user:", newUser);

// 2. Partial
console.log("\n=== Partial Utility Type ===");
const updateProfile = (existingUser: User, updates: Partial<User>): User => {
    return { ...existingUser, ...updates };
};

const existingUser: User = {
    name: "Alice",
    email: "alice@example.com",
    age: 30
};

const updatedUser = updateProfile(existingUser, { age: 31, email: "alice.new@example.com" });
console.log("Updated user:", updatedUser);

// 3. Pick & Omit
console.log("\n=== Pick & Omit Utility Types ===");
const displayUserBasicInfo = (user: Pick<User, "name" | "email">): void => {
    console.log(`Name: ${user.name}, Email: ${user.email}`);
};

const getUserWithoutPassword = (user: User): Omit<User, "password"> => {
    const { password, ...userWithoutPassword } = user;
    return userWithoutPassword;
};

displayUserBasicInfo({ name: "Bob", email: "bob@example.com" });
console.log("User without password:", getUserWithoutPassword(newUser));

// 4. Exclude & Extract
console.log("\n=== Exclude & Extract Utility Types ===");
type Status = "pending" | "success" | "failed";

type ActiveStatus = Exclude<Status, "pending">; // "success" | "failed"
type CompletedStatus = Extract<Status, "success" | "failed">; // "success" | "failed"

const processActiveStatus = (status: ActiveStatus): void => {
    console.log(`Processing active status: ${status}`);
};

const processCompletedStatus = (status: CompletedStatus): void => {
    console.log(`Processing completed status: ${status}`);
};

processActiveStatus("success");
processCompletedStatus("failed");

// 5. Record
console.log("\n=== Record Utility Type ===");
type Role = "admin" | "editor" | "viewer";

const rolePermissions: Record<Role, string[]> = {
    admin: ["create", "read", "update", "delete", "manage_users"],
    editor: ["create", "read", "update"],
    viewer: ["read"]
};

Object.entries(rolePermissions).forEach(([role, permissions]) => {
    console.log(`${role}: ${permissions.join(", ")}`);
});

// 6. NonNullable
console.log("\n=== NonNullable Utility Type ===");
type MaybeName = string | null | undefined;

const processName = (name: NonNullable<MaybeName>): void => {
    console.log(`Processing name: ${name}`);
};

processName("Alice"); // Valid
// processName(null); // Bu error beradi
// processName(undefined); // Bu ham error beradi

// 7. ReturnType & Parameters
console.log("\n=== ReturnType & Parameters Utility Types ===");
const calculate = (a: number, b: number): number => {
    return a + b;
};

type CalculateReturn = ReturnType<typeof calculate>; // number
type CalculateParams = Parameters<typeof calculate>; // [number, number]

const params: CalculateParams = [3, 5];
const result: CalculateReturn = calculate(...params);
console.log(`Calculate result: ${result}`);

