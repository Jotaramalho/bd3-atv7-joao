
/*Criação da constrante que representa o nome do banco de dados*/

const database = "BD3-NoSQL-produtos";

// Criação da constante que representa o nome da coleção de arquivos
const collection = "bd3-nosql-atv7";

// Defina o banco de dados que será utilizado, caso não exista, será criado
use(database);

/*SELECIONA DOCUMENTOS COM USO DO OPERAFOR MAIOR $GT */
// db['bd3-nosql-atv7'].find({valor:{$gt:700}});


/*SELECIONA DOCUMENTOS COM USO DO OPERAFDOR MENOR $LT */
// db['bd3-nosql-atv7'].find({valor:{$lt:450}});

/*DEFININDO UM INTERVALO ENTRE VALORES*/

// db['bd3-nosql-atv7'].find({valor:{$gte:500, $lte:950}}).   sort({valor:-1});

