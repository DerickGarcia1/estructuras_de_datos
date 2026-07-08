function echo<T>(arg: T) : T {
    return arg
}

let a = echo<number>(10);
let b = echo<string>('Hola Mundo');

console.log({a, b});
