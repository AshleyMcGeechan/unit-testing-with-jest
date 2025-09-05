import { observable } from 'rxjs';
import { Shop, Car, Order } from './component';
import exp from 'constants';

const mockCarData: Car = {
    make: 'Toyoda',
    model: 'Ugly',
    year: 1997,
    mileage: 99999,
    color: 'orange'
};

function mockCar() {
    return <Car>{ ...mockCarData };
}
describe('Shop', () => {
    let component: Shop;

    beforeEach(() => {
        component = new Shop();
    });

    it('should add order to list', () => {
        component.newOrder(mockCar(), 999999);
        expect(component.orders[0]).toEqual(
            expect.objectContaining({ car: mockCar(), price: 999999 })
        );
    });
});
