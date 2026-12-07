const messages = [
  {
    text: "FIRST!!! Just stopping by to say your site is totally rad. 10/10!",
    user: "Cyber Wolf95",
    added: new Date(),
    id: 1,
  },
  {
    text: "Awesome homepage!! Reminds me of the good old days of dial-up internet. Keep it up! :D",
    user: "Pixel Princess",
    added: new Date(),
    id: 2,
  },
  {
    text: "Does anyone remember ICQ? Uh-oh! Anyway, nice page dude!",
    user: "Retro Ranger",
    added: new Date(),
    id: 3,
  },
  {
    text: "Greetings from 1998! Your homepage is looking FANTASTIC. Keep those updates coming!",
    user: "Neon Ninja",
    added: new Date(),
    id: 4,
  },
  {
    text: "I came here looking for free MP3s but found this awesome guestbook instead. LOL",
    user: "DJ_Floppy",
    added: new Date(),
    id: 5,
  },
  {
    text: "Your site is now officially bookmarked. See ya in cyberspace! \\(^_^)/",
    user: "Star Gazer",
    added: new Date(),
    id: 6,
  },
];

function getMessageById(messageId) {
  return messages.find((message) => message.id === Number(messageId));
}

function getMessages() {
  return messages;
}

module.exports = { getMessageById, getMessages };
