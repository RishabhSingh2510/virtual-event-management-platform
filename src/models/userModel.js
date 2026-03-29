const { v4: uuid } = require("uuid");

class User{
    constructor(name,email,password,role){
        this.id = uuid();
        this.name = name;
        this.email = email;
        this.password = password;
        this.role = role;
    }
}

module.exports = User;