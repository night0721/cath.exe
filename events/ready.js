const client = require("..");
client.on("clientReady", async () => {
  console.log(`${client.user.username} ✅`);
});
