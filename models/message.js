const messages = [
  {
    text: "Hi there!",
    user: "Amando",
    added: new Date(),
    id: 1,
  },
  {
    text: "Hello World!",
    user: "Charles",
    added: new Date(),
    id: 2,
  },
];

function getMessageById(messageId) {
  return messages.find((message) => message.id === Number(messageId));
}

function getMessages() {
  return messages;
}

module.exports = { getMessageById, getMessages };
