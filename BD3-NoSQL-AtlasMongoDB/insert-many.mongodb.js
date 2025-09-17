// Criação da constante que representa o nome do banco de dados
const database = "BD3-BD3-NoSQL-AtlasMongoDB";

// Criação da constante que representa o nome da coleção de arquivos
const collection = "bd3-nosql-atv1";

// Defina o banco de dados que será utilizado, caso não exista, será criado
use(database);

// Exemplo de inserção de dados com insertMany
db['bd3-nosql-atv1'].insertMany(
    [
        {
            "cod_aluno": 1,
            "cod_turma": 1,
            "nome_aluno": "Girombio da Silva",
            "cpf": 31866614304,
            "rg": 69100084,
            "tel_aluno": 11931626625,
            "tel_responsavel": 11987031731,
            "email": "girombio_da_silva@email.com",
            "dt_nasc": "04/12/1998"
        },
        {
            "cod_aluno": 2,
            "cod_turma": 1,
            "nome_aluno": "Afonsino Santo",
            "cpf": 45462240131,
            "rg": 86028979,
            "tel_aluno": 11952726925,
            "tel_responsavel": 11993676607,
            "email": "afonsino_santo@email.com",
            "dt_nasc": "08/06/1987"
        },
        {
            "cod_aluno": 3,
            "cod_turma": 2,
            "nome_aluno": "AlBuqyer Ker",
            "cpf": 38404315219,
            "rg": 68513979,
            "tel_aluno": 11948999776,
            "tel_responsavel": 11987961482,
            "email": "albuqyer_ker@email.com",
            "dt_nasc": "08/02/1989"
        },
        {
            "cod_aluno": 4,
            "cod_turma": 2,
            "nome_aluno": "Kalma K. Labreso",
            "cpf": 87537396360,
            "rg": 62522761,
            "tel_aluno": 11953968969,
            "tel_responsavel": 11966412954,
            "email": "kalma_k._labreso@email.com",
            "dt_nasc": "31/03/1999"
        },
        {
            "cod_aluno": 5,
            "cod_turma": 1,
            "nome_aluno": "Oquék ÇaBaianaTien",
            "cpf": 66930322189,
            "rg": 48211713,
            "tel_aluno": 11988331337,
            "tel_responsavel": 11920720804,
            "email": "oquék_ça._baianatien@email.com",
            "dt_nasc": "25/07/1981"
        },
        {
            "cod_aluno": 6,
            "cod_turma": 1,
            "nome_aluno": "Pai dos Santos",
            "cpf": 83364892237,
            "rg": 49769964,
            "tel_aluno": 11912072549,
            "tel_responsavel": 11936526228,
            "email": "pai_dos_santos@email.com",
            "dt_nasc": "08/07/2002"
        },
        {
            "cod_aluno": 7,
            "cod_turma": 2,
            "nome_aluno": "Mãe da Silva",
            "cpf": 98372727474,
            "rg": 15861916,
            "tel_aluno": 11974050370,
            "tel_responsavel": 11994814505,
            "email": "mãe_da_silva@email.com",
            "dt_nasc": "08/02/1984"
        },
        {
            "cod_aluno": 8,
            "cod_turma": 2,
            "nome_aluno": "Silva Silva dos Santos",
            "cpf": 55000810439,
            "rg": 26997742,
            "tel_aluno": 11976578731,
            "tel_responsavel": 11998801967,
            "email": "silva_silva_dos_santos@email.com",
            "dt_nasc": "04/11/2003"
        },
        {
            "cod_aluno": 9,
            "cod_turma": 1,
            "nome_aluno": "Cardozo, o mago mágico",
            "cpf": 46221413190,
            "rg": 67908017,
            "tel_aluno": 11972957070,
            "tel_responsavel": 11971516844,
            "email": "cardozo_o_mago_mágico@email.com",
            "dt_nasc": "13/01/1994"
        },
        {
            "cod_aluno": 10,
            "cod_turma": 1,
            "nome_aluno": "Banda Lagum",
            "cpf": 66076790852,
            "rg": 72078819,
            "tel_aluno": 11953017841,
            "tel_responsavel": 11928917100,
            "email": "banda_lagum@email.com",
            "dt_nasc": "13/10/2004"
        }
    ]
);

db['bd3-nosql-atv1'].find();