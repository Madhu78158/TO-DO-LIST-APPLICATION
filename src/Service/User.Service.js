import {User} from "../Model/User.Model.js"
import {bcrypt} from "bcrypt";

class userService {

    //Sign Up method which is called when the user requests to create user
    static async signUp(data){

        const hashedPassword = await bcrypt.hash(data.password,10);
        
        const userData = {
            ...data,
            passwordHash: hashedPassword
        }

        return await User.create(userData)
    }

    //Login Method is called when the user requests to log in to the application
    static async logIn(email,password){
        const user = await User.findOne({where:{email}});

        if(!user) {
            throw new Error("User not found");
        }

        const isValid = await bcrypt.compare(password,user.passwordHash);

        if(!isValid){
            throw new Error("Invalid Password")
        }
        
        return user;
    }

}

module.exports = userService;