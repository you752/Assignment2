var findKthPositive = function(arr, k) {
    let cur = 1; 

    for (let i = 0; ; i++) {
        if (!arr.includes(cur)) {
            k--;
            if (k === 0) return cur;
        }
        cur++;
    }
};