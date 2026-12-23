import { copyFileSync, existsSync, mkdirSync, readFileSync, rmSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { execFileSync } from 'node:child_process';

const ROOT = resolve(import.meta.dirname, '..');
const SRC_DIR = join(ROOT, 'src');
const CHROME_DIR = join(ROOT, 'Chrome');
const FIREFOX_DIR = join(ROOT, 'Firefox');
const DIST_DIR = join(ROOT, 'dist');

const SHARED_FILES = [
    'background.js',
    'content.js',
    'inject.js',
    'popup.html',
    'popup.js',
    'icon.png'
];

const PACKAGE_FILES = ['manifest.json', ...SHARED_FILES];

function readManifestVersion(dir) {
    const manifestPath = join(dir, 'manifest.json');
    const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'));
    if (!manifest.version) {
        throw new Error(`Missing version in ${manifestPath}`);
    }
    return manifest.version;
}

function syncSharedFiles(targetDir) {
    for (const file of SHARED_FILES) {
        const src = join(SRC_DIR, file);
        const dest = join(targetDir, file);
        if (!existsSync(src)) {
            throw new Error(`Missing shared file: ${src}`);
        }
        copyFileSync(src, dest);
    }
}

function createZip(sourceDir, zipPath) {
    if (existsSync(zipPath)) {
        rmSync(zipPath, { force: true });
    }

    if (process.platform === 'win32') {
        const paths = PACKAGE_FILES.map((file) => `'${join(sourceDir, file)}'`).join(',');
        execFileSync(
            'powershell.exe',
            [
                '-NoProfile',
                '-Command',
                `Compress-Archive -Path ${paths} -DestinationPath '${zipPath}' -Force`
            ],
            { stdio: 'inherit' }
        );
    } else {
        execFileSync('zip', ['-r', zipPath, ...PACKAGE_FILES], { cwd: sourceDir, stdio: 'inherit' });
    }
}

const chromeVersion = readManifestVersion(CHROME_DIR);
const firefoxVersion = readManifestVersion(FIREFOX_DIR);

if (chromeVersion !== firefoxVersion) {
    console.error(`Version mismatch: Chrome (${chromeVersion}) != Firefox (${firefoxVersion})`);
    process.exit(1);
}

console.log(`Syncing shared files for KickLoot v${chromeVersion}...`);
syncSharedFiles(CHROME_DIR);
syncSharedFiles(FIREFOX_DIR);

mkdirSync(DIST_DIR, { recursive: true });

const chromeZip = join(DIST_DIR, `KickLoot-Chrome-v${chromeVersion}.zip`);
const firefoxZip = join(DIST_DIR, `KickLoot-Firefox-v${firefoxVersion}.zip`);

console.log(`Packaging ${chromeZip}...`);
createZip(CHROME_DIR, chromeZip);

console.log(`Packaging ${firefoxZip}...`);
createZip(FIREFOX_DIR, firefoxZip);

console.log('Build complete!');
