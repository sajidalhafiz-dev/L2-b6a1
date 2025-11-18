**1. Example of Union and Intersection Types in TypeScript**

**Union Type (either type):**
```ts
type ID = string | number;

let userId: ID = 123;
userId = "ABC";

**Intersection Type (either type):**
type A = { name: string };
type B = { age: number };

type Person = A & B;

const p: Person = { name: "Sajid", age: 21 };


2. What are some differences between interfaces and types in TypeScript?

Interfaces are mainly used to define the shape of objects and support declaration merging,
meaning multiple interface definitions with the same name combine into one.
Types are more flexible—they can represent objects, unions, intersections, primitives,
and tuples—but they do not support declaration merging. Interfaces extend using the `extends`
keyword, while types combine using intersection (`&`). In general, interfaces work
well for object-oriented patterns, while types offer more advanced type composition features.
