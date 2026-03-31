class Person{
    constructor(name,age){
        this.name=name;
        this.age=age;
    }
}

class Student extends Person{
    constructor(name,age,marks){
        super(name,age);
        this.marks=marks;
    }
}

let s=new Student('tanish',10,100);
console.log(s);