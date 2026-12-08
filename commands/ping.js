const { SlashCommandBuilder }=require("discord.js");
module.exports={
    data:new SlashCommandBuilder().setName("ping").setDescription("Checks conection with server"),
    async execute(interaction){
        await interaction.reply("Success")
    }
}