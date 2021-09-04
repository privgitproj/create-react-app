import { registerPlugin } from '@ones-ai/opf-core';

function log(firstMessage, ...messages) {
  console.log(
    `%c ${firstMessage}`,
    'font-weight: bold; color: green; font-size: 12px;',
    ...messages
  );
}

async function initialize({ organizationUUID, teamUUID, userUUID }) {
  return {
    organizationUUID,
    teamUUID,
    userUUID,
  };
}

registerPlugin({
  async bootstrap() {
    log('插件启动');
  },
  async mount(context) {
    const initialState = await initialize(context); 
    log('插件挂载', initialState);
  },
  async update(nextContext) {
    log('插件运行环境上下文更新', nextContext);
  },
  async unmount() {
    log('插件卸载');
  }
});
