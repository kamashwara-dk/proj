import React, { Component } from 'react';
import ScientificFunctions from './ScientificFunctions';
import { CalculatorState } from '../types';

class Calculator extends Component<{}, CalculatorState> {
    constructor(props: {}) {
        super(props);
        this.state = {
            input: '',
            result: '',
        };
    }

    handleInput = (value: string) => {
        this.setState({ input: this.state.input + value });
    };

    calculateResult = () => {
        try {
            // Evaluate the expression and update the result
            const result = eval(this.state.input); // Note: eval should be used cautiously
            this.setState({ result: result.toString(), input: '' });
        } catch (error) {
            this.setState({ result: 'Error' });
        }
    };

    clearInput = () => {
        this.setState({ input: '', result: '' });
    };

    render() {
        return (
            <div className="calculator">
                <div className="display">
                    <div>{this.state.input}</div>
                    <div>{this.state.result}</div>
                </div>
                <div className="buttons">
                    {/* Add buttons for digits and operations */}
                    <button onClick={() => this.handleInput('1')}>1</button>
                    <button onClick={() => this.handleInput('2')}>2</button>
                    <button onClick={() => this.handleInput('3')}>3</button>
                    <button onClick={() => this.handleInput('+')}>+</button>
                    <button onClick={this.calculateResult}>=</button>
                    <button onClick={this.clearInput}>C</button>
                </div>
                <ScientificFunctions />
            </div>
        );
    }
}

export default Calculator;