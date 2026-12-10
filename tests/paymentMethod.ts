type paymentMethod = "UPI" | "Credit Card" | "Debit Card" | "Cash"
function typeOFPayment(paymentType:paymentMethod){
    if(paymentType === 'UPI'){
        console.log("UPI is selected")
    }else if(paymentType === 'Credit Card'){
        console.log("Credit Card is selected")
    }else if(paymentType === 'Debit Card'){
        console.log("Debit Card is selected")
    }else if(paymentType === 'Cash'){
        console.log("Cash is selected")
    }else{
        console.log("Payment not supported")
    }
}
typeOFPayment('Cash')
typeOFPayment('Debit Card')
