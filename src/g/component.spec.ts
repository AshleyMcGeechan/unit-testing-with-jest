import { CustomColumnHeader, ColumnHeaderParams } from './component';

const mockColumnHeaderParamsData: ColumnHeaderParams = {
    headerName: 'Test Header',
    api: {
        isExpandable: () => true,
        isExpanded: () => true,
        setExpanded: () => true
    }
};

describe('CustomColumnHeader', () => {
    let component: CustomColumnHeader;

    beforeEach(() => {
        component = new CustomColumnHeader();
    });

    function mockColumnHeaderParams(): ColumnHeaderParams {
        return <ColumnHeaderParams>{ ...mockColumnHeaderParamsData };
    }

    it('should return undefined on displayName if params are undefined', () => {
        expect(component.displayName).toEqual(undefined);
    });

    it('should return header name', () => {
        component.init(mockColumnHeaderParams());
        expect(component.displayName).toEqual('Test Header');
    });

    it('should return false on isExpanded if params are undefined', () => {
        expect(component.isExpanded).toEqual(false);
    });

    it('should return the value of isExpanded', () => {
        component.init(mockColumnHeaderParams());
        expect(component.isExpanded).toEqual(true);
    });

    it('should do nothing if params are undefined', () => {
        expect(() => component.toggle()).not.toThrow();
    });

    it('should do nothing', () => {
        component.init(mockColumnHeaderParams());
        component.toggle();
        expect(() => component.toggle()).not.toThrow();
    });
});
