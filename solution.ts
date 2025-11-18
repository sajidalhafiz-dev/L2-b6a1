const formatValue = (
  input: string | number | boolean
): string | number | boolean => {
  if (typeof input === "string") {
    input = input.toUpperCase();
  } else if (typeof input === "number") {
    input *= 10;
  } else if (typeof input === "boolean") {
    input = !input;
  }
  return input;
};

type GetLength = <T>(input: string | Array<T>) => number;
const getLength: GetLength = (input) => {
  let length: number = 0;
  if (typeof input === "string" || Array.isArray(input)) {
    length = input.length;
  }
  return length;
};

class Person {
  name: string;
  age: number;
  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }

  getDetails() {
    return `'Name: ${this.name}, Age: ${this.age}'`;
  }
}

const books = [
  { title: "Book A", rating: 4.5 },
  { title: "Book B", rating: 3.2 },
  { title: "Book C", rating: 5.0 },
];

type FilterByRating = <T extends { title: string; rating: number }>(
  input: T[]
) => T[];
const filterByRating: FilterByRating = (input) => {
  return input.filter((item) => item.rating >= 4);
};

const users = [
  { id: 1, name: "Rakib", email: "rakib@example.com", isActive: true },
  { id: 2, name: "Asha", email: "asha@example.com", isActive: false },
  { id: 3, name: "Rumi", email: "rumi@example.com", isActive: true },
  { id: 4, name: "Rumi", email: "rumi@example.com", isActive: false },
];

type User = { id: number; name: string; email: string; isActive: boolean };
type FilterByActiveUsers = <T extends User>(input: T[]) => T[];

const filterActiveUsers: FilterByActiveUsers = (input) => {
  return input.filter((item) => item.isActive === true);
};

interface Book {
  title: string;
  author: string;
  publishedYear: number;
  isAvailable: boolean;
}

const myBook: Book = {
  title: "The Great Gatsby",
  author: "F. Scott Fitzgerald",
  publishedYear: 1925,
  isAvailable: true,
};

function printBookDetails(input: Book) {
  console.log(
    `Title: ${input.title}, Author: ${input.author}, Published: ${
      input.publishedYear
    }, Available: ${input.isAvailable ? "Yes" : "No"}`
  );
}

type NumberOrStringArr = number | string;

const sortArray = (array: NumberOrStringArr[]): NumberOrStringArr[] => {
  const result: NumberOrStringArr[] = [...array];
  for (let i = 1; i < result.length; i++) {
    let current = result[i];
    let j = i - 1;

    while (j >= 0 && result[j] !== undefined && result[j] > current) {
      result[j + 1] = result[j];
      j--;
    }
    result[j + 1] = current;
  }
  return result;
};

type Unique = (
  arr1: NumberOrStringArr[],
  arr2: NumberOrStringArr[]
) => NumberOrStringArr[];
const getUniqueValues: Unique = (arr1, arr2) => {
  const arr: NumberOrStringArr[] = [...arr1, ...arr2];
  const sortedArr = sortArray(arr);
  let uniqueArr: NumberOrStringArr[] = [];

  let i = 0,
    j = 0;

  while (i < sortedArr.length - 1) {
    if (sortedArr[i] !== sortedArr[i + 1]) {
      uniqueArr[j] = sortedArr[i];
      i++;
      j++;
    } else i++;
  }

  uniqueArr[j] = sortedArr[sortedArr.length - 1];

  return uniqueArr;
};


type Product = {
  name: string;
  price: number;
  quantity: number;
  discount?: number;
};

const products = [
  { name: "Pen", price: 10, quantity: 2 },
  { name: "Notebook", price: 25, quantity: 3, discount: 10 },
  { name: "Bag", price: 50, quantity: 1, discount: 20 },
];

const calculateTotalPrice = (products: Product[]): number => {
  let totalPrice: number = 0;
  if (products.length == 0) return 0;
  totalPrice = products.reduce((total, product) => {
    let { price, quantity, discount = 0 } = product;
    return (total += price * quantity - price * quantity * (discount / 100));
  }, 0);
  return totalPrice;
};
