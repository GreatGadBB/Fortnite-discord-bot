require("dotenv").config();
const discord=require("discord.js");
const fs=require("node:fs");
const path=require("node:path");
const cds=new Map();
const client=new discord.Client({
    intents:[discord.GatewayIntentBits.Guilds]
});
client.commands=new discord.Collection();
const files=fs.readdirSync(path.join(__dirname,"commands")).filter(file=>file.endsWith(".js"));
for(const file of files){
    const command=require(path.join(__dirname,"commands",file));
    client.commands.set(command.data.name,command);
}
client.once("clientReady",()=>{
    console.log(`connected as ${client.user.tag}`);
});
client.on(discord.Events.InteractionCreate,async interaction=>{
    const locale=["en-US","ru"].includes(interaction.locale)?interaction.locale:"en-US";
    const lang=require(`./localization/${locale}.js`)
    if(interaction.isChatInputCommand()){
        console.log("gegagedigedagedago")
        const command=client.commands.get(interaction.commandName);
        if(!command) return;
        await command.execute(interaction);
        return;
    }
    try{
        if(interaction.isButton()){
            if(interaction.customId==="TDrop"){
                const userData=cds.get(interaction.user.id)||{
                    open: 0,
                    cldwn: 0
                };
                if(Date.now()<userData.cldwn){
                    await interaction.reply({
                        content: `${lang.wait} (${Math.ceil((userData.cldwn-Date.now())/1000)}s)`,
                        flags: discord.MessageFlags.Ephemeral
                    });
                    setTimeout(()=>{
                        interaction.deleteReply().catch(()=>{})
                    },2000);
                    return;
                }
                userData.open++;
                if(userData.open%5==0) userData.cldwn=Date.now()+15000;
                cds.set(interaction.user.id,userData);
                const roll=Math.random();
                if(roll<1/127){
                    const img=()=>{
                        const sprtRng=Math.random()*5;
                        if(Math.floor(sprtRng)===0) return "https://media.discordapp.net/attachments/1579261242500190300/1579261259159707869/images.png?ex=6b173129&is=6b15dfa9&hm=65bfedbd442bd228a7f5c0cb67ad1a1b4700ccdf6e771d8138e8b3331e901127&=&format=webp&quality=lossless";
                        if(Math.floor(sprtRng)===1) return "https://media.discordapp.net/attachments/1579261242500190300/1579261427644899559/HWThLKoW4AAJAeD.png?ex=6b173151&is=6b15dfd1&hm=426e0803aaed8aac8e1bd18b3de22fd7c509559a2ca45efa1621a758dfceaf3a&=&format=webp&quality=lossless";
                        if(Math.floor(sprtRng)===2) return "https://media.discordapp.net/attachments/1579261242500190300/1579262141515436052/images.png?ex=6b1731fb&is=6b15e07b&hm=867090229bcfd68cab4138e33eddec3bbd3f3cb2f7e251969bf9a34a5cd2e427&=&format=webp&quality=lossless";
                        if(Math.floor(sprtRng)===3) return "https://media.discordapp.net/attachments/1579261242500190300/1579261343268348057/sprite-gizmos-as-a-surprise-v0-0lmvrjdy2ozh1.png?ex=6b17313d&is=6b15dfbd&hm=1f72f3a8ae99eca17622f9b7f32e29d45211ffb68f3fd8e2ded304bec8255413&=&format=webp&quality=lossless";
                        if(Math.floor(sprtRng)===4) return "https://media.discordapp.net/attachments/1579261242500190300/1579262303096938667/images.png?ex=6b173222&is=6b15e0a2&hm=d9b0e0e9761cd30d05aa5df44ab2e56c74d41759d051e4d5d63bcfe5457498e5&=&format=webp&quality=lossless";
                    }
                    await interaction.reply({
                        content: lang.spgz,
                        flags: discord.MessageFlags.Ephemeral,
                        embeds: [new discord.EmbedBuilder().setImage(img())]
                    });
                    setTimeout(()=>{
                        interaction.deleteReply().catch(()=>{})
                    },60000)
                }else if(roll<1/127+1/272){
                    await interaction.reply({
                        content: lang.ldsc,
                        flags: discord.MessageFlags.Ephemeral,
                        embeds: [new discord.EmbedBuilder().setImage("https://media.discordapp.net/attachments/1579261242500190300/1579262382771937380/you-got-a-sprite-gizmo-v0-erqymm661mzh1.png?ex=6b173235&is=6b15e0b5&hm=754c63c161736420498e3ce2b748e62c3c8f4dcd98e3e4971287afd6aa018dec&=&format=webp&quality=lossless")]
                    });
                    setTimeout(()=>{
                        interaction.deleteReply().catch(()=>{})
                    },60000)
                }else if(roll<1/127+1/272+1/391){
                    await interaction.reply({
                        content: lang.track,
                        flags: discord.MessageFlags.Ephemeral,
                        embeds: [new discord.EmbedBuilder().setImage("https://media.discordapp.net/attachments/1579261242500190300/1579262382771937380/you-got-a-sprite-gizmo-v0-erqymm661mzh1.png?ex=6b173235&is=6b15e0b5&hm=754c63c161736420498e3ce2b748e62c3c8f4dcd98e3e4971287afd6aa018dec&=&format=webp&quality=lossless")]
                    });
                    setTimeout(()=>{
                        interaction.deleteReply().catch(()=>{})
                    },60000)
                }else if(roll<1/127+1/272+1/391+1/586){
                    await interaction.reply({
                        content: lang.backpack,
                        flags: discord.MessageFlags.Ephemeral,
                        embeds: [new discord.EmbedBuilder().setImage("https://media.discordapp.net/attachments/1579261242500190300/1579262382771937380/you-got-a-sprite-gizmo-v0-erqymm661mzh1.png?ex=6b173235&is=6b15e0b5&hm=754c63c161736420498e3ce2b748e62c3c8f4dcd98e3e4971287afd6aa018dec&=&format=webp&quality=lossless")]
                    });
                    setTimeout(()=>{
                        interaction.deleteReply().catch(()=>{})
                    },60000)
                }else if(roll<1/127+1/272+1/391+1/586+1/7813){
                    await interaction.reply({
                        content: lang.car,
                        flags: discord.MessageFlags.Ephemeral,
                        embeds: [new discord.EmbedBuilder().setImage("https://media.discordapp.net/attachments/1579261242500190300/1579262382771937380/you-got-a-sprite-gizmo-v0-erqymm661mzh1.png?ex=6b173235&is=6b15e0b5&hm=754c63c161736420498e3ce2b748e62c3c8f4dcd98e3e4971287afd6aa018dec&=&format=webp&quality=lossless")]
                    });
                    setTimeout(()=>{
                        interaction.deleteReply().catch(()=>{})
                    },60000)
                }else if(roll<1/127+1/272+1/391+1/586+1/7813+1/137500){
                    const role=interaction.guild.roles.cache.get(process.env.ROLE_ID);
                    if(role) await interaction.member.roles.add(role);
                    await interaction.reply({
                        content: lang.token,
                        embeds: [new discord.EmbedBuilder().setImage("https://media.discordapp.net/attachments/1579261242500190300/1579262752185262231/Screenshot_2026-11-27_181024.png?ex=6b17328d&is=6b15e10d&hm=7eec3c2728b47d516592a68761785026f50acb77e21e4e9dc127eb199c946a7d&=&format=webp&quality=lossless")]
                    });
                }else if(roll<1/127+1/272+1/391+1/586+1/7813+1/137500+1/1562500){
                    await interaction.reply({
                        content: lang.skin,
                        flags: discord.MessageFlags.Ephemeral,
                        embeds: [new discord.EmbedBuilder().setImage("https://media.discordapp.net/attachments/1579261242500190300/1579262382771937380/you-got-a-sprite-gizmo-v0-erqymm661mzh1.png?ex=6b173235&is=6b15e0b5&hm=754c63c161736420498e3ce2b748e62c3c8f4dcd98e3e4971287afd6aa018dec&=&format=webp&quality=lossless")]
                    });
                }else if(roll<1/127+1/272+1/391+1/586+1/7813+1/137500+1/1562500+1/201769111){
                    await interaction.reply({
                        content: "Encontraste Pura Verga",
                        flags: discord.MessageFlags.Ephemeral,
                        embeds: [new discord.EmbedBuilder().setImage("https://media.discordapp.net/attachments/1489017909085868176/1578606135219593277/Screenshot_2026-12-05-04-56-40-495_com.instagram.android-edit.jpg?ex=6b16c947&is=6b1577c7&hm=3b584cb8b02bffe3dc1e8dac9d0eb308ac5bccd6993524f7cfdcaa35b1727d0f&=&format=webp")]
                    });
                }else{
                    await interaction.reply({
                        content: `${lang.no_drop} (${userData.open})`,
                        flags: discord.MessageFlags.Ephemeral
                    });
                    setTimeout(()=>{
                        interaction.deleteReply().catch(()=>{})
                    },5000)
                }
            }
        }
    }catch (error){
        console.error(error);
        if(interaction.replied||interaction.deferred){
            await interaction.followUp({
                content: "Huh?",
                flags: discord.MessageFlags.Ephemeral
            });
        }else{
            await interaction.reply({
                content: "Something went wrong!",
                flags: discord.MessageFlags.Ephemeral
            });
        }
    }
})
client.login(process.env.MAIN_TOKEN);