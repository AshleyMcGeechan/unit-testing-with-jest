import { Engine } from './component';

describe('Engine', () => {
    let component: Engine;
    jest.spyOn(console, 'log').mockImplementation(() => null);

    beforeEach(() => {
        component = new Engine();
    });

    it('should change status to started', () => {
        component.start();
        expect(component.status).toEqual('started');
    });

    it('should change status to stopped', () => {
        component.stop();
        expect(component.status).toEqual('stopped');
    });
});
