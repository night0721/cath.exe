const client = require("../");
client.on("messageCreate", async message => {
  if (!message.guild) return;
  function Check(str) {
    if (
      client.emojis.cache.find(emoji => emoji.name === str) ||
      message.guild.emojis.cache.find(emoji => emoji.name === str)
    ) {
      return true;
    } else {
      return false;
    }
  }
  if (message.content.startsWith(":") && message.content.endsWith(":")) {
    const EmojiName = message.content.slice(1, -1);
    if (client.path.includes(message.guild.id)) return;
    if (Check(EmojiName)) {
      const channel = client.channels.cache.get(message.channel.id);
      try {
        if (message.author.bot) return;
        const webhooks = await channel.fetchWebhooks();
        const webhook =
          webhooks.find(w => w.token) ||
          (await channel.createWebhook({
            name: client.user.username,
            avatar: client.user.displayAvatarURL({ extension: "png" }),
          }));
        const emoji = client.emojis.cache.find(e => e.name === EmojiName);

        await webhook.send({
          content: `${emoji}`,
          username: message.author.username,
          avatarURL: message.author.displayAvatarURL(),
        });
        message.delete();
      } catch (e) {
        console.log(e);
      }
    }
  }
});
