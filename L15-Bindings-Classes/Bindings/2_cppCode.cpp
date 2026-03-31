#include<iostream>
using namespace std;

class Person{
public:
    string name;
    int age;
    Person(string n, int a){
        name = n;
        age=a;
    }

    void print(){
        cout<<this->name<<","<<this->age<<endl;
    }
/*  TRADITIONAL METHOD
    void print(Person t){
        cout<<t.name<<","<<t.age<<endl;
    }
*/
};

int main(){
    Person p("Kartik", 15);
    Person p1("Yash", 10);

    p.print();
}