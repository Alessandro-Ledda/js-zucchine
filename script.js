//GENERA 10 OGGETTI ZUCCHINA CON OGNUNO TRE PROPRIETA'
//indicare le 3 proprietà
const zucchine = [
    {
        'varieta': "ogm",
        'peso': 20,
        'lunghezza': 10,
    },

    {
        'varieta': "ogm",
        'peso': 20,
        'lunghezza': 10,
    },

    {
        'varieta': "ogm",
        'peso' : 20,
        'lunghezza' : 10,
    },

    {
        'varieta': "ogm",
        'peso' : 20,
        'lunghezza' : 10,
    },

    {
        'varieta': "ogm",
        'peso' : 20,
        'lunghezza' : 10,
    },

    {
        'varieta': "ogm",
        'peso' : 20,
        'lunghezza' : 10,
    },

        {
        'varieta': "ogm",
        'peso' : 20,
        'lunghezza' : 10,
    },

    {
        'varieta': "ogm",
        'peso' : 20,
        'lunghezza' : 10,
    },

    {
        'varieta': "ogm",
        'peso' : 20,
        'lunghezza' : 10,
    },

    {
        'varieta': "ogm",
        'peso' : 20,
        'lunghezza' : 10,
    },

]
//set variabile per salvare i valori
let somma = 0;
//cicliamo lista zucchine
for(let i = 0; i < zucchine.length; i++){
    //estrapolo ogni volta una zucchina diversa
    const zucchina = zucchine[i];

    //incremento il peso totale
    somma = somma + zucchina.peso;
    console.log("il progresso della somma è ", somma);
    
    
}
//stampo somma totale
console.log("il peso delle zucchine è " , somma);