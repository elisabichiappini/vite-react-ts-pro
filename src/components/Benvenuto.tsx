import React from "react";

interface Dog {
  name: string;
  bark(): void;
}

class Cat {
  constructor(public name: string) {}
  bark() {
    console.log("miao");
  }
}

function makeDogBark(dog: Dog) {
  dog.bark();
}

const kitty = new Cat("Felix");
makeDogBark(kitty);

export default function Benvenuto() {
  return (
    <div>
      <h2>Welcome</h2>
      <p>Guarda nella console: il gatto ha appena abbaiato 😸</p>
    </div>
  );
}
