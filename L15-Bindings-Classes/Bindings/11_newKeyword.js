function Person(name,age){
    //this->{} //empty object as context
    this.name = name;
    this.age=age;

    //this->{name : 'Kartik', age: 25}
}

let p = new Person("kartik", 25)

console.log(p)