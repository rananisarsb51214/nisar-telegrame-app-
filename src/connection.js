export default {
  label: 'Telegram Bot Connection',
  type: 'apikey',
  fields: [
    {
      name: 'token',
      label: 'Bot Token',
      type: 'password',
      required: true,
      help: 'BotFather se mila token Make me dalna hai, chat me nahi'
    }
  ],
  baseUrl: 'https://api.telegram.org/bot{{connection.token}}'
}