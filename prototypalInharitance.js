function Person(name){
    this.name = name;
}

Person.prototype.greet = function(){
    console.log("Hello, my name is " + this.name);
}
let raju  = new Person("Raju");
raju.greet();

//Prototypal Inheritance is a feature in JavaScript used to add methods and properties to objects. It is a method by which an object can inherit the properties and methods of another object.
//Traditionally, in order to get and set the [[Prototype]] of an object, we use Object.getPrototypeOf and Object.setPrototypeOf.
//Nowadays, in modern language, it is being set using __proto__ property. But it is not recommended to use this approach in production code for performance reasons.

//Every JavaScript object has a prototype. A prototype is also an object. All JavaScript objects inherit their properties and methods from their prototype.
//The Object.prototype is on the top of the prototype chain. Date objects, Array objects, and so on inherit from Object.prototype.
//The prototype property of a function is not the prototype of the function itself. It is the prototype of all instances that are created through that function.
//When a method is called, JavaScript first looks at the object itself. If the method is not found, it looks up to the object's prototype, and so on until it reaches the end of the prototype chain.
//This is known as prototype chaining.