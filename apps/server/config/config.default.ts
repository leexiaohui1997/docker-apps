import { EggAppConfig, EggAppInfo, PowerPartial } from 'egg';

export default (appInfo: EggAppInfo) => {
  const config = {} as PowerPartial<EggAppConfig>;

  config.keys = `${appInfo.name}_docker_app_store_secret`;

  config.middleware = ['responseFormatter'];

  config.security = {
    csrf: {
      enable: false,
    },
  };

  const bizConfig = {};

  return {
    ...config,
    ...bizConfig,
  };
};
