import { SimpleBank } from './component';

describe('SimpleBank', () => {
    let component: SimpleBank;

    beforeEach(() => {
        component = new SimpleBank();
    });

    it('should add 10 to the balance', () => {
        component.deposit(10);
        expect(component.balance).toEqual(10);
    });

    it('should remove 10 from the balance', () => {
        component.withdraw(10);
        expect(component.balance).toEqual(-10);
    });

    it('should throw if deposit amount is less than or equal to zero', () => {
        expect(() => component.deposit(-10)).toThrow();
    });

    it('should throw if withdrawal amount is less than or equal to zero', () => {
        expect(() => component.withdraw(-10)).toThrow();
    });
});
