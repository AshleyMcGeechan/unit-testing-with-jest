import { Profile, User } from './component';

describe('Profile', () => {
    let component: Profile;

    beforeEach(() => {
        component = new Profile();
    });

    it('should correctly identify the user as an admin', () => {
        component.user = <User>{ isAdmin: true };
        expect(component.isAdmin).toEqual(true);
    });

    it('should return false if user is undefined', () => {
        expect(component.isAdmin).toEqual(false);
    });
});
