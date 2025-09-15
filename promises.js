function fetchData() {
    return new Promise((resolve,reject)=>{
        setTimeout(() => {
            let success = true;
            if (success){
                resolve("Data fetched successfully");
            } else {
                reject("Error fetching data");
            }
        },2000);
    })
}

fetchData()
    .then((message)=>{
        console.log(message);
    })
    .catch((error)=>{
        console.error(error);
    });

//Promises are used to handle asynchronous operations in JavaScript. They represent a value that may be available now, or in the future, or never.
//A Promise is in one of these states:
//Pending: Initial state, neither fulfilled nor rejected.
//Fulfilled: Meaning that the operation completed successfully.
//Rejected: Meaning that the operation failed.
//A Promise is settled if it is either fulfilled or rejected, but not pending.

//The primary way to interact with a promise is through its then and catch methods. 
//The then method is called when the promise is fulfilled, and the catch method is called when the promise is rejected.

//Promises can be chained to handle multiple asynchronous operations in sequence.
//This chaining is done by returning a new promise from within a then or catch handler.