const discord=require("discord.js");
module.exports=async()=>{
    if(interaction.isButton()){
        if(interaction.customId==="TDrop"){
            console.log("rolled")
            const roll=Math.random();
            if(roll<1/127){
                await interaction.reply({
                    content: lang.spgz,
                    flags: discord.MessageFlags.Ephemeral
                });
            }else if(roll<1/127+1/272){
                await interaction.reply({
                    content: lang.ldsc,
                    flags: discord.MessageFlags.Ephemeral
                });
            }else if(roll<1/127+1/272+1/391){
                await interaction.reply({
                    content: lang.track,
                    flags: discord.MessageFlags.Ephemeral
                });
            }else if(roll<1/127+1/272+1/391+1/586){
                await interaction.reply({
                    content: lang.backpack,
                    flags: discord.MessageFlags.Ephemeral
                });
            }else if(roll<1/127+1/272+1/391+1/586+1/7813){
                await interaction.reply({
                    content: lang.car,
                    flags: discord.MessageFlags.Ephemeral
                });
            }else if(roll<1/127+1/272+1/391+1/586+1/7813+1/137500){
                await interaction.reply({
                    content: lang.token,
                    flags: discord.MessageFlags.Ephemeral
                });
            }else if(roll<1/127+1/272+1/391+1/586+1/7813+1/137500+1/1562500){
                await interaction.reply({
                    content: lang.skin,
                    flags: discord.MessageFlags.Ephemeral
                });
            }else if(roll<1/127+1/272+1/391+1/586+1/7813+1/137500+1/1562500+1/201769111){
                await interaction.reply({
                    content: "Encontraste Pura Verga",
                    flags: discord.MessageFlags.Ephemeral
                });
            }else{
                await interaction.reply({
                    content: lang.no_drop,
                    flags: discord.MessageFlags.Ephemeral
                });
            }
        }
    }
}