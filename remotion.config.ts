import {Config} from '@remotion/cli/config';
import path from 'node:path';
import webpack from 'webpack';

// This build is Full-lighting ONLY. Always replace the kit's standard character
// modules with chars_full, regardless of shell environment or command used.
if (process.platform === 'darwin') Config.setChromiumOpenGlRenderer('angle');

Config.overrideWebpackConfig((config) => {
  const video = process.env.VIDEO || '02_garut_1941';
  const plugins = [
    ...(config.plugins ?? []),
    new webpack.NormalModuleReplacementPlugin(
      /chars\/(rig|charparts|faceLight)$/,
      (resource: {request: string}) => {
        resource.request = resource.request.replace(
          /chars\/(rig|charparts|faceLight)$/,
          'chars_full/$1',
        );
      },
    ) as any,
  ];

  return {
    ...config,
    plugins,
    resolve: {
      ...config.resolve,
      alias: {
        ...(config.resolve?.alias ?? {}),
        '@story': path.resolve(process.cwd(), 'src/videos', video),
      },
    },
  };
});
