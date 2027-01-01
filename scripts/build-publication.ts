import assert from 'node:assert/strict';
import {copyFile, cp, mkdir, readFile, writeFile} from 'node:fs/promises';
import path from 'node:path';

import {projectRoot, vendoredExtensionsDirectory} from './app-dependency.ts';
import {buildPackagedWeb, type PackagedWebResult} from '@kubohiroya/turbowarp-kamishibai-work-tools/build-packaged-web';
import {buildTutorialDsl4} from './build-tutorial-dsl4.ts';
import {readTutorialStoryConfig} from '@kubohiroya/turbowarp-kamishibai-work-tools/story-config';
import {verifyTutorialCandidate} from './verify-tutorial-dsl4.ts';

const sourceDirectory = path.join(projectRoot, 'stories/tutorial');
const outputDirectory = path.join(projectRoot, 'dist/stories/tutorial');
const config = await readTutorialStoryConfig(sourceDirectory);
const webLock = JSON.parse(await readFile(path.join(sourceDirectory, config.webArtifactsLock), 'utf8')) as PackagedWebResult;
const build = await buildTutorialDsl4({
  publishedOutputDirectory: outputDirectory,
  verifyCommittedOutput: false,
});
const web = await buildPackagedWeb({
  vendoredExtensionsDirectory,
  inputSb3Path: build.outputPath,
  outputSampleDirectory: outputDirectory,
  rawWebConfig: config.web,
  expectedInput: webLock.input,
  expectedOutput: webLock.output,
});
assert.deepEqual(web, webLock);

await mkdir(outputDirectory, {recursive: true});
for (const file of [
  'README.md', 'LICENSES.md', 'card-scenes.gif', config.source, config.artifactsLock,
  config.webArtifactsLock, 'public-surfaces.json',
]) {
  await copyFile(path.join(sourceDirectory, file), path.join(outputDirectory, file));
}
await cp(path.join(sourceDirectory, 'card-scenes'), path.join(outputDirectory, 'card-scenes'), {recursive: true});
await writeFile(path.join(outputDirectory, 'catalog-entry.json'), `${JSON.stringify(config.work, null, 2)}\n`);
const verified = await verifyTutorialCandidate({candidateOutputDirectory: outputDirectory});
process.stdout.write(`Verified tutorial publication ${verified.sourceIdentity}.\n`);
