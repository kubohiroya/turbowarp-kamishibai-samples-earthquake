import {projectRoot} from './app-dependency.ts';
import {fetchAppAndReleaseInputs} from '@kubohiroya/turbowarp-kamishibai-work-tools/fetch-pinned-files';

const count = await fetchAppAndReleaseInputs(projectRoot);
process.stdout.write(`Verified ${count} pinned release inputs.\n`);
