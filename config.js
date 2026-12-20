// Configure your public Discord invite and backend OAuth start endpoint.
// Never place Discord client secrets or bot tokens in frontend files.
window.MOONVEIL_CONFIG = {
  discordInvite: "https://discord.gg/moonveilgrimoire", 
  discordLogin: "https://discord.com/oauth2/authorize?client_id=1582935640197177569&response_type=code&redirect_uri=https%3A%2F%2Fwww.moonveilgrimoire.com%2Fauth%2Fdiscord%2Fcallback&scope=identify+guilds.members.read",
};
