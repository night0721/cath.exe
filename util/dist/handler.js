const { ApplicationCommandType, InteractionContextType } = require("discord.js");
const fs = require("fs");
const contextMenus = [
  ApplicationCommandType.Message,
  ApplicationCommandType.User,
];
const cmds = [];
const ownercmds = [];
module.exports = async client => {
  fs.readdirSync("./events").forEach(file => {
    require(`${process.cwd()}/events/${file}`);
  });
  fs.readdirSync("./command").forEach(directory => {
    if (directory !== "Owner") {
      const commands = fs.readdirSync(`./command/${directory}/`);
      commands.map(value => {
        const file = require(`${process.cwd()}/command/${directory}/${value}`);
        if (file.name) {
          const properties = { directory, ...file };
          client.slashCommands.set(file.name, properties);
        }
        if (contextMenus.includes(file.type)) delete file.description;
        if (file.UserPerms) file.defaultMemberPermissions = file.UserPerms;
        file.contexts = [InteractionContextType.Guild];
        cmds.push(file);
      });
    }
  });
  fs.readdirSync("./command/Owner").forEach(f => {
    const file = require(`${process.cwd()}/command/Owner/${f}`);
    client.hide.set(file.name, file);
    if (contextMenus.includes(file.type)) delete file.description;
    if (file.UserPerms) file.defaultMemberPermissions = file.UserPerms;
    ownercmds.push(file);
  });
  client.on("clientReady", async () => {
    await client.guilds.cache.get("840225563193114624").commands.set(ownercmds);
    await client.application.commands.set(cmds);
  });
};
