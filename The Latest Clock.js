function latestClock(a,b,c,d){
const sortedDigiteArray = [a,b,c,d].sort((a,b)=>b-a)
const digiteGreaterThan5=sortedDigiteArray.filter((a)=>a>5).length
const getMaxDigit=(digit)=>{
    for(let i=0;i<sortedDigiteArray.length;i++){
            let currentDigit = sortedDigiteArray[i]
            if(currentDigit <= digit){
                delete sortedDigiteArray[i]
                return currentDigit
            }
    }
}
const firstDigit = getMaxDigit(digiteGreaterThan5>1?1:2)
const secondDigit = getMaxDigit(firstDigit===2?3:9)
const thirdDigit = getMaxDigit(5)
const fourthDigit = getMaxDigit(9)
return `${firstDigit}${secondDigit}:${thirdDigit}${fourthDigit}`
}

console.log(latestClock(1,9,8,3))