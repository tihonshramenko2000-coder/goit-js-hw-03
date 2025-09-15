function makeArray (firstArray,secondArray,maxLength) {
    const fullArray = firstArray.concat(secondArray)
    if (fullArray.length > maxLength) {return fullArray.slice(0, maxLength) }
    
}
console.log(makeArray(["Mango", "Poly"], ["Ajax", "Chelsea"], 3))