const database = "BD3-NoSQL-produtos";

// Criação da constante que representa o nome da coleção de arquivos
const collection = "bd3-nosql-atv7";

// Defina o banco de dados que será utilizado, caso não exista, será criado
use(database);


// Exemplo de inserção de dados com insertMany
db['bd3-nosql-atv7'].insertMany(
    [
       
        
            {
                "codigo": "1",
                "nome": "Fone de Ouvido Bluetooth",
                "descricao": "Fone sem fio com microfone integrado e bateria de longa duração.",
                "valor": 199
            },
            {
                "codigo": "2",
                "nome": "Cafeteira Elétrica 15 xícaras",
                "descricao": "Cafeteira prática com jarra de vidro e sistema corta-pingos.",
                "valor": 249
            },
            {
                "codigo": "3",
                "nome": "Liquidificador 1000W",
                "descricao": "Potente, com copo de 2 litros e 5 velocidades.",
                "valor": 299
            },
            {
                "codigo": "4",
                "nome": "Aspirador de Pó Vertical 2 em 1",
                "descricao": "Funciona como vertical e portátil, ideal para limpeza prática.",
                "valor": 389
            },
            {
                "codigo": "5",
                "nome": "Smartwatch Fitness",
                "descricao": "Relógio inteligente com monitor cardíaco e contador de passos.",
                "valor": 429
            },
            {
                "codigo": "6",
                "nome": "Caixa de Som Bluetooth Portátil",
                "descricao": "Som potente, resistente à água, com até 12h de bateria.",
                "valor": 859
            },
            {
                "codigo": "7",
                "nome": "Fritadeira Elétrica Sem Óleo 4L",
                "descricao": "Saudável e prática, prepara alimentos crocantes sem óleo.",
                "valor": 679
            },
            {
                "codigo": "8",
                "nome": "Console de Videogame Retro",
                "descricao": "Mais de 10.000 jogos clássicos na memória, com dois controles.",
                "valor": 749
            },
            {
                "codigo": "9",
                "nome": "Bicicleta Aro 29 MTB",
                "descricao": "Bicicleta de alumínio, câmbio 21 marchas e freio a disco.",
                "valor": 999
            },
            {
                "codigo":"10",
                "nome": "Makita",
                "descricao": "A Makita é uma marca reconhecida mundialmente pela qualidade e durabilidade de suas ferramentas elétricas, a bateria e a combustão. Seus produtos são ideais tanto para uso profissional quanto doméstico, oferecendo desempenho, inovação e confiança em cada trabalho.",

                "valor": 570,
                    
            }


    ]
);