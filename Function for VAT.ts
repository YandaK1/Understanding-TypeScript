function CalculateVat(transaction:number):number{
    return transaction * 0.15
}

let transaction: number = 10000
let vat:number = CalculateVat(transaction);

console.log(vat + transaction);