/**
 * for in
 */

let list = {a: 1, b: 2, c: 3};

for (let i in list) {
    console.log(list[i as keyof typeof list]);  
}