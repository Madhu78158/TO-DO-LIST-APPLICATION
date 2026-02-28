import {User} from "../Model/User.Model.js"

class userService {

    //Sign Up method which is called when the user requests to create user
    static async signUp(data){
        return await User.create(data)
    }

    //Login Method is called when the user requests to log in to the application
    static async logIn(email,passswordHash){
        const user = await User.findOne({where:{email}});

        if(!user) {
            throw new Error("User not found");
        }

        if(passswordHash !== user.passwordHash){
            throw new Error("Invalid Password");
        }
        
        return user;
    }

}

module.exports = userService;