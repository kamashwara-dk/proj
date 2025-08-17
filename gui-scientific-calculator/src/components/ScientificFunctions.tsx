import React from 'react';

class ScientificFunctions extends React.Component {
    // Trigonometric Functions
    static sin(angle: number): number {
        return Math.sin(this.toRadians(angle));
    }

    static cos(angle: number): number {
        return Math.cos(this.toRadians(angle));
    }

    static tan(angle: number): number {
        return Math.tan(this.toRadians(angle));
    }

    // Logarithmic Functions
    static log(base: number, value: number): number {
        return Math.log(value) / Math.log(base);
    }

    static ln(value: number): number {
        return Math.log(value);
    }

    // Exponential Functions
    static exp(value: number): number {
        return Math.exp(value);
    }

    // Helper function to convert degrees to radians
    private static toRadians(angle: number): number {
        return angle * (Math.PI / 180);
    }
}

export default ScientificFunctions;