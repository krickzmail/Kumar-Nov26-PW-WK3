type paymentMethod = 'UPI' | 'CreditCard' | 'Paypal'
const genericMessage = 'Payment method selected'
function makePayment(paymentType: paymentMethod) {
    if (paymentType === 'UPI') {
        console.log(`UPI ${genericMessage}`)
    } else if (paymentType === 'CreditCard') {
        console.log(`CreditCard ${genericMessage}`)
    } else if (paymentType === 'Paypal') {
        console.log(`Paypal ${genericMessage}`)
    } else {
        console.log(`Invalid ${genericMessage}`)
    }

}
makePayment('UPI')
makePayment('CreditCard')
makePayment('Paypal')
makePayment('Test')
