export function add(a: number, b: number): number {
    return a + b;
}

export function subtract(a: number, b: number): number {
    return a - b;
}

export function multiply(a: number, b: number): number {
    return a * b;
}

export function divide(a: number, b: number): number {
    if (b === 0) {
        throw new Error("Cannot divide by zero");
    }
    return a / b;
}

export function square(a: number): number {
    return a * a;
}

export function squareRoot(a: number): number {
    if (a < 0) {
        throw new Error("Cannot take the square root of a negative number");
    }
    return Math.sqrt(a);
}

export function power(base: number, exponent: number): number {
    return Math.pow(base, exponent);
}

export function sine(angle: number): number {
    return Math.sin(angle);
}

export function cosine(angle: number): number {
    return Math.cos(angle);
}

export function tangent(angle: number): number {
    return Math.tan(angle);
}

export function logarithm(value: number, base: number = Math.E): number {
    if (value <= 0) {
        throw new Error("Logarithm of non-positive number is undefined");
    }
    return Math.log(value) / Math.log(base);
}

export function exponential(value: number): number {
    return Math.exp(value);
}