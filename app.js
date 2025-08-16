class Person {
    constructor (name , age , gender){
        this.name = name ;
        this.age = age ;
        this.gender = gender ;
    }

    right(){
        console.log(`Hey , I am ${this.name} and my age is ${this.age}`);
        
    }
}

class Student extends Person {
    constructor(name,age , gender , marks,role ){
        super(name,age,gender);
        this.marks = marks ;
        this.role = "student";

    }

    bolo (){
        console.log(`i am a ${this.role} and my marks are ${this.marks}`);
        
    }
}

class Teacher extends Person {
    constructor(name,age,gender,subject,role){
        super(name,age,gender);
        this.subject = subject ;
        this.role ="Teacher";

    }
    bolo (){
        console.log(`i am a ${this.role} and my subject is ${this.subject}`);
        
    }
}

let s1 = new Student("riyaz",21,"male", 96);
let s2 = new Student("nijam",22,"male", 98);

let t1 =new Teacher("juliya",35 , "female", "Java Lag");
let t2 =new Teacher("Harsh",35 , "male", "Web Dev");