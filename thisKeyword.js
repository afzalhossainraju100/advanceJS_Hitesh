const person = {
  name: 'Raju',
  greet() {
    console.log('Hello, ' + this.name);
  }
};

person.greet(); 

const greetFunction = person.greet;
greetFunction();

const boundGreetFunction = person.greet.bind(person);
boundGreetFunction();