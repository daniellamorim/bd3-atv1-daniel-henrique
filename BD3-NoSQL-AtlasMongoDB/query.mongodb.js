// Criação da constante que representa o nome do banco de dados
const database = "BD3-BD3-NoSQL-AtlasMongoDB";

// Criação da constante que representa o nome da coleção de arquivos
const collection = "bd3-nosql-atv1";

// Defina o banco de dados que será utilizado, caso não exista, será criado
use(database);

// Buscando todos os dados inseridos
db['bd3-nosql-atv1'].find();

// Buscando CPF de aluno
db['bd3-nosql-atv1'].find({ "cod_aluno": 1 });

// Alterando nome, cpf e rg do aluno
db.alunos.updateOne(
   { "cod_aluno": 1 },
   {
     $set: {
       "nome_aluno": "Carlouxo",
       "cpf": 22222222222,
       "rg": 87654321
     }
   }
)