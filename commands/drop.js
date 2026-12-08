const { SlashCommandBuilder,ButtonBuilder,ButtonStyle,PermissionFlagsBits,ActionRowBuilder,MessageFlags, EmbedBuilder }=require("discord.js");
module.exports={
    data:new SlashCommandBuilder().setName("drop").setDescription("Sends open treasure message"),
    async execute(interaction){
        const locale=["en-US","ru"].includes(interaction.locale)?interaction.locale:"en-US";
        const lang=require(`../localization/${locale}.js`)
        if(!interaction.inGuild()){
            return interaction.reply({
                content: "Not in guild",
                flags: MessageFlags.Ephemeral
            })
        };
        if(!interaction.memberPermissions?.has(PermissionFlagsBits.Administrator)){
            return interaction.reply({
                content: lang.admin_refuse,
                flags: MessageFlags.Ephemeral
            })
        };
        const embed=new EmbedBuilder().setTitle(lang.drop_title).setDescription(lang.drop_desc).setImage("https://media.discordapp.net/attachments/1579261242500190300/1579262605833543861/images.png?ex=6b17326a&is=6b15e0ea&hm=f0da15ce8f6ec64cc2b1d53d26260cf5a85c0578263850bb1dde621d7a3c933d&=&format=webp&quality=lossless").setColor(0xffffff)
        const button=new ButtonBuilder().setCustomId("TDrop").setLabel(lang.drop_btn).setStyle(ButtonStyle.Primary);
        const row=new ActionRowBuilder().addComponents(button);
        await interaction.reply({
            content: lang.drop_label,
            embeds: [embed],
            components: [row]
        });
    }
}