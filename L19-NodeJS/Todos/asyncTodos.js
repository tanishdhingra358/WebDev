let fs = require('fs/promises');
let fsSync = require('fs');

const path = require('path');
class Todos {
    static async addTask(name) {
        let filePath = path.join(__dirname, 'data', 'todos.json');
        try {
            let data = await fs.readFile(filePath, 'utf-8');
            data = JSON.parse(data);
            data.push(name);
            await fs.writeFile(filePath, JSON.stringify(data));
            console.log("File Write Success");
        } 
        catch (err) {
            console.log(err);
        }
}
    static deleteTask(name) {
        let filePath = path.join(__dirname, 'data', 'todos.json');

        fs.readFile(filePath, 'utf-8')
            .then(data => {
                data = JSON.parse(data);
                data = data.filter(d => d != name);

                fs.writeFile(filePath, JSON.stringify(data))
                    .then(() => {
                        console.log("Task Delete Success");
                    })
                    .catch(err => {
                        console.log(err);
                    })
            })
    }
    
    // Homework
    // static updateTask(name, newName) {
    //     let filePath = path.join(__dirname, 'data', 'todos.json');

    //     fs.readFile(filePath, 'utf-8')
    //         .then(data => {
    //             data = JSON.parse(data);
    //             // for(let i=0;i<data.length;i++){
    //             //     if (data[i]==name){
    //             //         indx=i;
    //             //         break;
    //             //     }
    //             // }
    //             let indx = data.indexOf(name);
    //             if(indx!==-1){
    //                 data[index]=newName
    //             }
    //             else{
    //                 console.log("Task Not Found")
    //                 return;
    //             }
                

    //             fs.writeFile(filePath, JSON.stringify(data))
    //                 .then(() => {
    //                     console.log("Task Update Success");
    //                 })
    //                 .catch(err => {
    //                     console.log(err);
    //                 })
    //         })
    // }
    static getAllTasks() {
        let filePath = path.join(__dirname, 'data', 'todos.json');
        // Read the file
        let data = fsSync.readFileSync(filePath, 'utf-8');
        return JSON.parse(data);
    }   
}
(async () => {
    await Todos.addTask("Cricket");
    await Todos.addTask("Hockey");
    await Todos.addTask("Coding");
})();

