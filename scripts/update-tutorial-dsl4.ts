import assert from 'node:assert/strict';
import {mkdtemp, rename, rm, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

import {readDsl4StoryConfig} from '@kubohiroya/turbowarp-kamishibai-work-tools/story-config';
import {vendoredExtensionsDirectory} from './app-dependency.ts';
import {
  buildTutorialDsl4,
  createTutorialPublicSurfaces,
} from './build-tutorial-dsl4.ts';
import {buildPackagedWeb} from '@kubohiroya/turbowarp-kamishibai-work-tools/build-packaged-web';

const projectRoot = fileURLToPath(new URL('../', import.meta.url));
const storyDirectory = path.join(projectRoot, 'stories/tutorial');

async function writeJsonAtomically(filePath: string, value: unknown): Promise<void> {
  const temporaryPath = `${filePath}.tmp-${process.pid}`;
  await writeFile(temporaryPath, `${JSON.stringify(value, null, 2)}\n`, 'utf8');
  await rename(temporaryPath, filePath);
}

const build = await buildTutorialDsl4({writeLock: true});
const config = await readDsl4StoryConfig(storyDirectory);
const temporary = await mkdtemp(path.join(tmpdir(), 'earthquake-update-'));
try {
  const web = await buildPackagedWeb({
    vendoredExtensionsDirectory,
    inputSb3Path: build.outputPath,
    outputSampleDirectory: temporary,
    rawWebConfig: config.web,
  });
  assert(web.enabled, 'The tutorial Web artifact must be enabled before publishing surfaces.');
  await writeJsonAtomically(path.join(storyDirectory, config.webArtifactsLock), web);
  const publicSurfaces = createTutorialPublicSurfaces(config, build.artifactLock, web);
  await writeJsonAtomically(path.join(storyDirectory, config.publicSurfaces as string), publicSurfaces);
  process.stdout.write(`Updated tutorial release ${config.version}.\n`);
} finally {
  await rm(temporary, {recursive: true, force: true});
}
