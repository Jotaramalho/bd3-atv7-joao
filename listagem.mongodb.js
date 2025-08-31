const database = "BD3-NoSQL-produtos";

// Criação da constante que representa o nome da coleção de arquivos
const collection = "bd3-nosql-atv7";

// Defina o banco de dados que será utilizado, caso não exista, será criado
use(database);
/* Listagem de todos os alunos */
 db['bd3-nosql-atv7'].find(); 

