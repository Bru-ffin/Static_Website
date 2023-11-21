let sides = ["heads", "tails"];
function coinFlip() {
    const max = 10;
    let landing = Math.random() * max;
    let probablility = 0.5;
    return landing > (probablility * max) ? sides[0] : sides[1];
}
function probChecker(iters) {
    let dividend = 0;
    for (let i = 0; i < iters; i++) {
        let result = coinFlip();
        dividend = result == sides[0] ? ++dividend : dividend
    }
    return (dividend / iters) * 100;
}
console.log(`~${probChecker(1000000)}% chance of heads.`);