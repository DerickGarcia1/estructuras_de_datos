import { useCallback, useState } from "react";

interface UseCounterOptions {
    min?: number; 
    max?: number;
    initialValue?: number;
    step?: number;
}

interface UserCounterReturn {
    count: number;
    increment: () => void;
    decrement: () => void;
    reset: () => void;
    set: (value : number) => void;
    isMin: boolean;
    isMax: boolean; 
}

export const useCounter = ({
    min = -Infinity,
    max = Infinity,
    initialValue = 0,
    step = 1
} : UseCounterOptions) : UserCounterReturn=> {
    
    const [count, setCount] = useState<number>(() => {
        if (Infinity < min) return min;
        if (Infinity > max) return max;
        return initialValue;
    });

    const increment = useCallback(() => {
        setCount((prev) => Math.min(prev + step, max))
    }, [step, max]);

     const decrement = useCallback(() => {
        setCount((prev) => Math.max(prev - step, min))
    }, [step, min]);

    const reset = useCallback(() => {
        setCount(initialValue)
    }, [initialValue]);

    const set = useCallback((value: number) => {
        setCount(Math.min(Math.max(value, min), max));
    }, [min, max]);

    const isMin = count <= min;
    const isMax = count >= max;

    return{
        count, increment, decrement, reset, set, isMin, isMax
    }
}