function pickPropArray(arr, prop) {
    return arr.filter(item => item.hasOwnProperty(prop)).map(item => item[prop]);
}

function createCounter() {
    let count = 0;
    return function() { 
        count++; 
        console.log(count); 
        return count; 
    };
}

function spinWords(str) {
    const words = str.split(' ');
    const processedWords = words.map(word => 
        word.length >= 5 ? word.split('').reverse().join('') : word
    );
    return processedWords.join(' ');
}

function twoSum(nums, target) {
    const numMap = new Map();
    for (let i = 0; i < nums.length; i++) {
        const complement = target - nums[i];
        if (numMap.has(complement)) return [numMap.get(complement), i];
        numMap.set(nums[i], i);
    }
    return [];
}

function longestCommonPrefix(strs) {
    if (!strs || strs.length === 0) return "";
    
    let prefix = strs[0];
    
    for (let i = 1; i < strs.length; i++) {
        while (!strs[i].startsWith(prefix)) {
            prefix = prefix.slice(0, -1);
            
            if (prefix.length < 2) {
                return "";
            }
        }
    }
    
    return prefix;
}
