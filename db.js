import mysql from 'mysql2';

const db = mysql.createConnection({
    host:'localhost',
    user:'root',
    password:'1111',
    database:'Riwi'
});

db.connect(err => {
    if(err){
        console.error('Error al conectar mysql');
        return;
    }
    console.log('Conectado a la base de datos');
});

export default db;