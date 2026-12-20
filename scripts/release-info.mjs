import {writeFile} from 'node:fs/promises';

// Two independently published assets let maintainers compare live revisions.
export async function writeReleaseInfo(directory, service) {
  const commit = process.env.WORKERS_CI_COMMIT_SHA || process.env.GITHUB_SHA;
  if (!commit) return;
  if (!/^[a-f0-9]{40}$/.test(commit)) throw Error('Invalid release commit');
  await writeFile(directory + '/version.json', JSON.stringify({service, commit}) + '\n');
}
