import {fetchPinnedFiles} from '@kubohiroya/turbowarp-kamishibai-work-tools/fetch-pinned-files';
import {readSb3Manifest} from '@kubohiroya/turbowarp-kamishibai-work-tools/sb3-assets';
import {commandRunner} from '@kubohiroya/turbowarp-kamishibai-work-tools/work-repository';
import {appBaseRelativePath, projectRoot, readAppRelease, work} from './app-dependency.ts';
import {missingFiles} from './release-files.ts';

/** Without `--skip-unpublished`, every recorded SB3 must already be published. */
const {files} = await readSb3Manifest(work);
const unpublished = process.argv.includes('--skip-unpublished')
  ? (await missingFiles(files, commandRunner(projectRoot))).flatMap((release) => release.files) : [];
const app = await readAppRelease();
const inputs = [
  ...files.filter((file) => !unpublished.includes(file)),
  {path: appBaseRelativePath(app.version), url: app.artifact.url, size: app.artifact.size, sha256: app.artifact.sha256},
];
await fetchPinnedFiles(projectRoot, inputs);
process.stdout.write(`Verified ${inputs.length} pinned release inputs.\n`);
