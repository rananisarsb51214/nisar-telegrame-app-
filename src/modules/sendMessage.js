export default {
  name: 'sendMessage',
  label: 'Send Message',
  description: 'Telegram pe message bhejo - Script, Status, Idea ke liye',
  parameters: [
    {
      name: 'chat_id',
      label: 'Chat ID',
      type: 'text',
      required: true,
      help: 'Apna Telegram Chat ID ya Group ID'
    },
    {
      name: 'text',
      label: 'Message Text',
      type: 'textarea',
      required: true,
      help: 'Jo script ya status bhejna hai'
    },
    {
      name: 'parse_mode',
      label: 'Format',
      type: 'select',
      options: [
        { label: 'Plain', value: '' },
        { label: 'HTML', value: 'HTML' },
        { label: 'Markdown', value: 'Markdown' }
      ],
      default: 'HTML'
    }
  ],
  async run({ connection, parameters }) {
    const url = `${connection.baseUrl}/sendMessage`;
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: parameters.chat_id,
        text: parameters.text,
        parse_mode: parameters.parse_mode || undefined
      })
    });
    const data = await response.json();
    if (!data.ok) {
      throw new Error(data.description || 'Telegram send failed');
    }
    return data.result;
  }
}