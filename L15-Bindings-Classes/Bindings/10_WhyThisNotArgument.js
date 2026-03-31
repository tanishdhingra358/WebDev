function print(){
    console.log(this.name)
    console.log(this.age)
    console.log(this.address)
    console.log(this.company)
}

let person={
    name : "kartik",
    age : 100,
    address : 'wajnsk',
    company : 'CB'
}
let person2={
    name : "kartik",
    age : 100,
    address : 'wajnsk',
    company : 'CB'
}
print.call(person);//won't have to put all arguments in each time