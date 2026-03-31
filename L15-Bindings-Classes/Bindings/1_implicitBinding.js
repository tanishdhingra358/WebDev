let obj={
    a:1,
    b:'hello',
    print(){
        console.log(this);//this is actually 'Execution Context' ka reference
        //"this" points to this object only
        this.c="new c added inside print"//c object me hi add hojayega
    }
}
obj.print();