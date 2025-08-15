const mysql2=require('mysql2')
//s1-import the package
//s2 configure the details
const connection=mysql2.createConnection({
    host:'localhost',
    user:'root',
    password:'sanjanabhat@123',
    database:'democlass'
})
//connect the database
connection.connect(function(err){
    if(err) throw err;
    return;
})
console.log(`connection successful`);

connection.query("delete from employee where department='IT'",function(error,results,fields){
    if(error) throw error;
    console.log(results);

    connection.end();
})