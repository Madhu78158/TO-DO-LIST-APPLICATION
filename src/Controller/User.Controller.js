import userService from "../Service/User.Service.js";

class userController{

    static async register(req,res){

        try
        {
            const { name,email,phone,dob,address,gender,password} = req.body;

            //Validate required fields
            if(!name || !email || !password){
                return res.status(400).json({ error : "name,email and password fields are required"});
            }
            const user = await userService.signUp({
            name,
            email,
            phone,
            dob,
            address,
            gender,
            password
            })

            return res.status(201).json(user);
        }
        catch(err)
        {
            return res.status(500).json({ error: err.message })
        }
    }

    static async login(req,res)
    {
        try{
            const {email,password} = req.body;

            if(!email || !password){
                return res.status(400).json({error : "email and password fields are required"})
            }
            const user = await userService.logIn(email,password) //corrected before it was : {email,password}

            return res.status(200).json(user)
        }
        catch(err){
            return res.status(500).json({ error : err.message })
        }
    }
}

export default userController;