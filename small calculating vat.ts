const addVAT   = (x: number, r = 0.15) => x * (1 + r);
const removeVAT = (x: number, r = 0.15) => x / (1 + r);
const onlyVAT   = (x: number, r = 0.15) => x - x / (1 + r);

// Usage:
console.log(addVAT(1000));    
console.log(removeVAT(1150));  
console.log(onlyVAT(1150));    