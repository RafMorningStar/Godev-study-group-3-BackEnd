interface User {
    id: number;
    username: string;
    email: string;
}

class UserAccount implements User {
    id: number;
    username: string;
    email: string;

    constructor(id: number, username: string, email: string) {
        this.id = id;
        this.username = username;
        this.email = email;
    }

    getProfile(): void {
        console.log(`Username: ${this.username}, Email: ${this.email}`);
    }
}
const user1 = new UserAccount(1, "googledev_bdg", "member@gdg.com");
user1.getProfile();