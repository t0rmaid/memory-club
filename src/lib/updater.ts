export const APP_VERSION = '1.0.0';
const REPO = 't0rmaid/memory-club';
const LATEST_RELEASE_API = `https://api.github.com/repos/${REPO}/releases/latest`;
const RELEASES_PAGE = `https://github.com/${REPO}/releases/latest`;

export interface UpdateInfo {
  latestVersion: string;
  downloadUrl: string;
  releaseUrl: string;
}

function compareVersions(a: string, b: string): number {
  const pa = a.replace(/^v/i, '').split('.').map((n) => Number.parseInt(n, 10) || 0);
  const pb = b.replace(/^v/i, '').split('.').map((n) => Number.parseInt(n, 10) || 0);
  for (let i = 0; i < Math.max(pa.length, pb.length); i += 1) {
    const diff = (pa[i] ?? 0) - (pb[i] ?? 0);
    if (diff !== 0) return diff;
  }
  return 0;
}

/**
 * Checks GitHub Releases for a newer APK version (called only from the Parent Panel).
 * Returns null if already up to date, offline, or on any error.
 */
export async function checkForUpdate(): Promise<UpdateInfo | null> {
  try {
    const response = await fetch(LATEST_RELEASE_API, {
      headers: { Accept: 'application/vnd.github+json' },
    });
    if (!response.ok) return null;
    const data = (await response.json()) as {
      tag_name?: string;
      html_url?: string;
      assets?: { name?: string; browser_download_url?: string }[];
    };
    const tag = data.tag_name?.trim();
    if (!tag || compareVersions(tag, APP_VERSION) <= 0) return null;
    const apkAsset = data.assets?.find((a) => a.name?.toLowerCase().endsWith('.apk'));
    return {
      latestVersion: tag.replace(/^v/i, ''),
      downloadUrl: apkAsset?.browser_download_url ?? data.html_url ?? RELEASES_PAGE,
      releaseUrl: data.html_url ?? RELEASES_PAGE,
    };
  } catch {
    return null;
  }
}
