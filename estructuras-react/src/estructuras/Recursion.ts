export function factorialRecursivo(n: number): number {
    if(n <= 1) return 1;                    //Caso base
    return n * factorialRecursivo(n - 1)    //Caso Recursivo

}

export function factorialIterativo(n: number): number{
    let resultado = 1;
    for (let i = 2; i <= n; i++) {
        resultado *= i;
        
    }

    return resultado;
}

export function trazaFactorial(n: number): {pasos: string[]; casoBase: number}{
    
    const pasos: string[] = []

    //Bajada: apilando llamadas
    for (let i = n; i > 2; i--) {
        pasos.push(`factorial(${i}) = ${i} x factorial(${i - 1})`)
        
    }

    //Caso Base
    const nivelBase = Math.max(n === 0 ? 0 : 1, 0)
    pasos.push(`factorial(${nivelBase}) = 1 ← caso base`)

    //Subida: resolviendo hacía atrás
    let acumulado = 1;
    const subida: string[] = []

    for (let i = 2; i <= n; i++) {
        acumulado *= i;
        subida.push(`= ${acumulado}`);
        
    }

    // Subida final
    if (subida.length > 0) {
        pasos.push(`Resultado Final: ${acumulado}`)
    }

    return {pasos,casoBase: nivelBase };
}