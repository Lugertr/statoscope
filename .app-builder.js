import {defineConfig, type ServiceConfig} from '@gravity-ui/app-builder';
import * as webpack from 'webpack';
import path from 'path';
import {fileURLToPath} from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// 🔧 Env-флаги
const analyzeBundle = process.env.ANALYZE_BUNDLE as any;
const debugPort = process.env.DEBUG_PORT ? Number(process.env.DEBUG_PORT) : undefined;
const useRspack = ['1', 'true'].includes(String(process.env.USE_RSPACK).toLowerCase());
const port = process.env.LOCAL_DEV_PORT ? Number(process.env.LOCAL_DEV_PORT) : undefined;

// 🚀 Rspack-конфиг (опционально)
const rspackConfig: Pick<ServiceConfig['client'], 'bundler' | 'cache' | 'javaScriptLoader'> = {
    bundler: 'rspack',
    javaScriptLoader: 'swc',
    cache: true,
};

// 🎯 Клиентская часть
const client: ServiceConfig['client'] = {
    ...(useRspack ? rspackConfig : {}),

    entry: path.resolve(__dirname, 'src/index.tsx'),
    includes: ['src'],

    hiddenSourceMap: false,
    disableReactRefresh: true,
    analyzeBundle,

    ...(port
        ? {
              devServer: {port},
          }
        : {}),

    webpack: (config, {isProduction}) => {
        config.resolve = config.resolve ?? {};
        config.resolve.alias = {
            ...(config.resolve.alias ?? {}),

            lodash: path.resolve(__dirname, 'node_modules/lodash'),
            tslib: path.resolve(__dirname, 'node_modules/tslib'),
        };

        config.plugins = config.plugins ?? [];
        config.plugins.push(
            new webpack.NormalModuleReplacementPlugin(
                /@gravity-ui[\\/]+navigation[\\/]+build[\\/]+esm[\\/]+node_modules[\\/]+(lodash|tslib)([\\/].*)?$/,
                (resource) => {
                    const request = resource.request ?? '';

                    const isLodash = request.includes(`${path.sep}lodash${path.sep}`) || request.includes('/lodash/');
                    const pkg = isLodash ? 'lodash' : 'tslib';

                    const suffixMatch = request.match(
                        new RegExp(
                            String.raw`(@gravity-ui[\\/]+navigation[\\/]+build[\\/]+esm[\\/]+node_modules[\\/]+${pkg})(.*)$`,
                        ),
                    );

                    const suffix = suffixMatch?.[2] ?? '';
                    resource.request = path.resolve(__dirname, 'node_modules', pkg) + suffix;
                },
            ),
        );

        if (isProduction) {
            const {StatsWriterPlugin} = require('webpack-stats-plugin');
            config.plugins.push(
                new StatsWriterPlugin({
                    filename: 'stats.json',
                    stats: {
                        assets: true,
                        chunks: true,
                        modules: true,
                        entrypoints: true,
                        chunkModules: true,
                        optimizationBailout: true,
                    },
                }),
            );
        }

        return config;
    },
};

export default defineConfig({client});