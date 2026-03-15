import users from "../data/users.json";
import products from "../data/products.json";

export const testData = {
  users,
  products
};

export function generateDynamicEmail(): string {
  const timestamp = Date.now();
  return `test.user.${timestamp}@mailinator.com`;
}