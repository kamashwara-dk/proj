export interface CalculatorState {
    currentInput: string;
    previousInput: string;
    operation: string | null;
}

export interface CalculationResult {
    result: number;
    error?: string;
}