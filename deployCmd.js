require("dotenv").config();
const { REST,Routes }=require("discord.js");
const fs=require("node:fs");
const path=require("node:path")
const commands=[];
const files=fs.readdirSync(path.join(__dirname,"commands")).filter(file=>file.endsWith(".js"));
for(const file of files){
    const command=require(path.join(__dirname,"commands",file));
    commands.push(command.data.toJSON());
}
const rest=new REST({version:"10"}).setToken(process.env.MAIN_TOKEN);
async function start(){
    try{
        console.log("yeah");
        await rest.put(Routes.applicationCommands(
            process.env.CLIENT_ID,
        ),{body:commands});
    }catch(error){
        console.error(error);
    }
}
start();