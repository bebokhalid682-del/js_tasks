function calculatElectricitybill(){
    let kwh = +prompt("Enter Number of Kwh ");
    let first100kwh = 0.75 ;
    let kwhBase = 100 ;
    let total = 0 ;
    let serviceFee = 5 ;
    if(kwh >= 100){
        total += first100kwh * kwhBase ;
        kwh -= kwhBase ;
        total += kwh * 1.2 ;
        document.writeln(kwhBase + " X " + first100kwh + " + " + kwh + " X " + " 1.2 = " + total);
    }else{
        document.writeln("You Did not reach the minimum kilowatt rate");
        return;
    }
    total += serviceFee ;
    document.writeln(" Service + 5 = " + total );
    let vat = total * 14/100 ;
    total += vat ;
    document.writeln(" VAT = " + total);
}
function examGrader(){
    let score = +prompt("Enter Your Score ");
    if(score >= 0 && score <= 100){
        if(score >= 0 && score < 50){
            document.writeln("Score = " + score + " + Attendance +3 = " + (score + 3));
            document.writeln("Grade = F ");
            document.writeln("Status = Fail ");
        }else if(score >= 50 && score < 65){
            document.writeln("Score = " + score + " + Attendance +3 = " + (score + 3));
            document.writeln("Grade = D ");
            document.writeln("Status = PASS ");
        }else if(score >= 65 && score < 75){
            document.writeln("Score = " + score + " + Attendance +3 = " + (score + 3));
            document.writeln("Grade = C ");
            document.writeln("Status = PASS ");
        }else if(score >= 75 && score < 85){
            document.writeln("Score = " + score + " + Attendance +3 = " + (score + 3));
            document.writeln("Grade = B ");
            document.writeln("Status = PASS ");
        }else if(score >= 85 && score <= 100){
            document.writeln("Score = " + score + " + Attendance +3 = " + (score + 3));
            document.writeln("Grad = A ");
            document.writeln("Status = PASS ");
        }
    }else{
        document.writeln(" InValid Score ");
    }
}
function mobileRecharge(){
    let amount = +prompt("Enter Amount ");
    if(amount >= 0){
        document.writeln(amount);
        let fee = amount * 2/100 ;
        amount += fee ;
        document.writeln(" Fee 2% = " + amount);
        let vat = amount * 14/100 ;
        amount += vat ;
        document.writeln(" VAT = " + amount);
    }else{
        document.writeln("INvalid Amount");
    }
}
function fuelCost(){
    let liters = +prompt("Enter liters") ;
    let total = 0;
    if(liters > 0 ){
        total = liters * 12 ;
        document.writeln(liters + " Liters X 12 = " + total );
        let PayCash = confirm("Will you pay in cash ?");
        if(PayCash == true){
            let discount = total * 5/100 ;
            total -= discount ;
            document.writeln(" Cash -5% = " + total);
        }
        let vat = total * 14/100 ;
        total += vat ;
        document.writeln(" VAT = "+ total);
    }else{
        document.writeln(" Invalid Liters");
    }
}
function currencyExchange(){
    let amount = +prompt("Enter USD amount");
    let oneUsd = 48 ;
    let total = amount * oneUsd ;
    let commission = total * 3/100 ;
    if(amount > 0){
        document.writeln(amount + " USD" + " X " + oneUsd + " = " + total );
        total -= commission ;
        document.writeln(" -3% commission = " + total);
    }else{
        document.writeln("Invalid Amount ");
    }
}
function parkingFee(){
    let hours = +prompt("Enter Hours");
    let total = 0 ;
    if(hours > 0 && hours <= 2){
        total = hours * 5 ;
        document.writeln(hours + " hours" + " total = " + total);
        let vat = total * 14/100;
        total += vat ;
        document.writeln(" VAT = " + total);
    }else if(hours > 2){
        document.writeln( hours + " hours");
        hours -= 2 ;
        total = 10 + (5 * hours);
        document.writeln(" 10 + ( 5 * " + hours + " ) = " + total);
        let vat = total * 14/100;
        total += vat;
        document.writeln(" VAT = " + total);
    }else{
        document.writeln("Invalid Time");
    }
}
function cinemaTicket(){
    let ticketPrice = 100 ;
    let glasses = confirm("Do You need 3D Glasses ? +20 LE")
    let isStudent = confirm("Are You Student ?");
    document.writeln(" Ticket = " + ticketPrice);
    if(glasses == true){
        ticketPrice += 20;
        document.writeln(" Glasses +20 = " + ticketPrice);
    }
    if(isStudent == true){
        let discount = ticketPrice * 15/100;
        ticketPrice -= discount ;
        document.writeln(" Student -15% = " + ticketPrice);
    }
    let vat = ticketPrice * 14/100;
    ticketPrice += vat ;
    document.writeln(" VAT = " + ticketPrice);
}
function restaurantSplitbill(){
    let total = +prompt("Enter Total Bill");
    let numberOfpepole = +prompt("Enter Number Of Pepole ");
    if(total > 0 && numberOfpepole > 0){
        document.writeln("Bill = " + total + " , " + numberOfpepole);
        let serviceFee = total * 12/100;
        total += serviceFee ;
        document.writeln(" ServiceFee + 12% = " + total);
        let vat = total * 14/100 ;
        total += vat ;
        document.writeln(" VAT = " + total);
        total = total / numberOfpepole ;
        document.writeln(" Each = " + total);
    }else{
        document.writeln("Invaild Bill Amount or Invaild Pepole Count");
    }
}