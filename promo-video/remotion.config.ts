import { Config } from '@remotion/cli/config';

Config.setVideoImageFormat('jpeg');
Config.setJpegQuality(92);
Config.setOverwriteOutput(true);
Config.setChromiumOpenGlRenderer('angle');
Config.setConcurrency(3);
// Les polices sont chargées dans chaque onglet du rendu : marge confortable sur une machine chargée.
Config.setDelayRenderTimeoutInMilliseconds(120000);
