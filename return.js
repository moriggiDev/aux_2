const cart = [10, 244, 99, 2, 20, 33, 250]
let finalValueWithDiscount = 0
let finalValue = 0

cart.forEach(value => {

    finalValue = finalValue + value
    console.log(finalValue)
})

function calculateDiscount(price, discount) {
    const result = (price * discount) / 100
    return result
}

calculateDiscount()

cart.forEach((value) => {

    if (value > 30) {
        const discount = calculateDiscount(value, 10)
        finalValueWithDiscount = finalValueWithDiscount + (value - discount)
    } else {
        finalValueWithDiscount += value
    }


})

console.log(`O valor final da compra foi de ${finalValue}, porem você teve desconto, ira pagar apenas: R$ ${finalValueWithDiscount}`)
