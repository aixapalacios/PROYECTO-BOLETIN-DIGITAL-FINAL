const mysql = require('mysql2'); 
const connection = mysql.createConnection({ 
  host: '127.0.0.1',
  port: 3307, 
  user:'root', password: '', 
  database: 'boletin_digital' 
}); 
connection.connect((err) => { 
  if (err) { console.error('❌ Error al conectar a la base de datos:', err); 
  } else { 
    console.log('✅ Conexión exitosa a la base de datos.');
   } 
  });
   module.exports = connection;


