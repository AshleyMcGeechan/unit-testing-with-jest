import { AccountService, UserPortal, User } from './component';

describe('UserPortal', () => {
    let component: UserPortal;
    let exampleUser: User;
    let accountService: Partial<AccountService>;

    beforeEach(() => {
        exampleUser = { id: '999999', name: 'Ashley' };
        accountService = {
            get user() {
                return exampleUser;
            },
            doLogin: jest.fn(),
            doLogout: jest.fn()
        };
        component = new UserPortal(<AccountService>accountService);
    });

    it('should return the example user from the mock account service', () => {
        expect(component.user).toEqual(exampleUser);
    });

    it('should call the login function from the mock account service with the parameter foo', () => {
        component.login();
        expect(accountService.doLogin).toHaveBeenCalledWith('foo');
    });

    it('should call the logout function from the mock account service', () => {
        component.logout();
        expect(accountService.doLogout).toHaveBeenCalled();
    });
});

describe('AccountService', () => {
    let service: AccountService;

    beforeEach(() => {
        service = new AccountService();
    });

    it('should return undefined when the user is undefined', () => {
        expect(service.user).toEqual(undefined);
    });

    it('should login the user', () => {
        service.doLogin('test');
        expect(service.user).toEqual(expect.objectContaining({ id: 'test' }));
    });

    it('should do nothing when the user is undefined', () => {
        expect(() => {
            service.doLogout();
        }).not.toThrow();
    });

    it('should log out the user after logging in', () => {
        service.doLogin('test');
        service.doLogout();
        expect(service.user).toEqual(undefined);
    });
});
