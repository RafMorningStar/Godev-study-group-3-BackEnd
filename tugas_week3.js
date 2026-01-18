"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class UserAccount {
    id;
    username;
    email;
    constructor(id, username, email) {
        this.id = id;
        this.username = username;
        this.email = email;
    }
    getProfile() {
        console.log(`Username: ${this.username}, Email: ${this.email}`);
    }
}
const user1 = new UserAccount(1, "googledev_bdg", "member@gdg.com");
user1.getProfile();
//# sourceMappingURL=tugas_week3.js.map