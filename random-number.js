function getRandomInt(min, max) {
    const minCeiled = Math.ceil(min);
    const maxFloored = Math.floor(max);
    return Math.floor(Math.random() * (maxFloored - minCeiled) + minCeiled);
}

export function getArrayOfRandomNums(amount) {
    const nums = [];
    for (let i = 1; i <= amount; i++) nums.push(getRandomInt(-100, 100));

    return nums;
}
