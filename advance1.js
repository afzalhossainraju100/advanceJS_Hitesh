console.log("chaicode");

function sayHello(){
    console.log("Hello bby");
}
setTimeout(() => {
    sayHello();
}, 2000);

for(let index=0; index<10;index++){
    setTimeout(function(){
        console.log(index);
    }, 1000);
}