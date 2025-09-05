import { Calculator } from './component';

describe('Calculator', () => {
    let component: Calculator;

    beforeEach(() => {
        component = new Calculator();
    });

    it('should add two numbers', () => {
        expect(component.add(1, 2)).toEqual(3);
    });

    it('should subtract the second number from the first', () => {
        expect(component.subtract(1, 2)).toEqual(-1);
    });

    it('should sum a list of number', () => {
        expect(component.sum([1, 2, 3])).toEqual(6);
    });
});
