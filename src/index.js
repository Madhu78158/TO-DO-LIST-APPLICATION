import app from "./app.js";
import sequelize from "./config/db.js";
import env from "./config/env.js";


async function startServer(){
    try{
        //Connecting to DB
        await sequelize.authenticate();
        console.log("DB Connected succesfully");

        //Tables Schema is getting synced
        await sequelize.sync();
        console.log("Tables Synced Succesfully");

        app.listen(env.PORT, () => {
            console.log(`Server running on PORT ${env.PORT}`);
        })
    }catch(err){
        console.log("Unable to connect to database:",err);
    }
}

startServer();