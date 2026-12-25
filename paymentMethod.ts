type paymentMethod = 'UPI' | 'CreditCard' | 'Paypal'
const genericMessage = 'Payment method selected'
function makePayment(paymenttype: paymentMethod) {
    if (paymenttype === 'UPI') {
        console.log(`UPI ${genericMessage}`)
    } else if (paymenttype === 'CreditCard') {
        console.log(`CreditCard ${genericMessage}`)
    } else if (paymenttype === 'Paypal') {
        console.log(`Paypal ${genericMessage}`)
    } else {
        console.log(`Invalid ${genericMessage}`)
    }

}
makePayment('UPI')