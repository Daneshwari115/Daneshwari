let number=371
let sum=0
let rem=0
let temp=number
while(number!=0){
    rem  =number%10;
    sum =sum +rem*rem*rem
    number=Math.floor(number/10 )
}
if(sum==temp){
    console.log("Armstrong Number")
}
else{
    console.log("Not Aramstrong Number")
}
