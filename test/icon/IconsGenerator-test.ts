import { join } from 'node:path';
import fetch from 'node-fetch';
import { IconsGenerator } from '../../lib/icon/IconsGenerator';

// eslint-disable-next-line jest/no-untyped-mock-factory
jest.mock('node-fetch', () => ({
  __esModule: true,
  default: jest.fn(),
}));

const mockFetch = <jest.MockedFunction<typeof fetch>>fetch;

const RELEASE = {
  tag_name: '2.9.0',
  assets: [
    {
      name: 'hmc-specifics-1.21.1-2.9.0-fabric-release.jar',
      browser_download_url: 'https://example.org/fabric.jar',
    },
    {
      name: 'hmc-specifics-1.21.1-2.9.0-neoforge-release.jar',
      browser_download_url: 'https://example.org/neoforge.jar',
    },
  ],
};

describe('IconsGenerator', () => {
  describe('downloadHmcSpecifics', () => {
    const originalToken = process.env.GITHUB_TOKEN;
    let generator: IconsGenerator;
    let downloadFile: jest.SpyInstance;

    beforeEach(() => {
      mockFetch.mockReset();
      mockFetch.mockResolvedValue(<any>{ ok: true, json: async() => RELEASE });
      generator = new IconsGenerator({
        modsDir: 'mods',
        iconsDir: 'icons',
        workDir: 'work',
        minecraftVersion: '1.21.1',
        neoforgeVersion: '21.1.210',
      });
      downloadFile = jest.spyOn(generator, 'downloadFile').mockResolvedValue();
    });

    afterEach(() => {
      if (originalToken === undefined) {
        delete process.env.GITHUB_TOKEN;
      } else {
        process.env.GITHUB_TOKEN = originalToken;
      }
    });

    it('should authenticate the release lookup when GITHUB_TOKEN is set', async() => {
      process.env.GITHUB_TOKEN = 'abc';
      await generator.downloadHmcSpecifics('modsdir');
      expect(mockFetch).toHaveBeenCalledWith(
        'https://api.github.com/repos/headlesshq/hmc-specifics/releases/latest',
        { headers: { Authorization: 'Bearer abc' }},
      );
    });

    it('should not send an Authorization header when GITHUB_TOKEN is not set', async() => {
      delete process.env.GITHUB_TOKEN;
      await generator.downloadHmcSpecifics('modsdir');
      expect(mockFetch).toHaveBeenCalledWith(
        'https://api.github.com/repos/headlesshq/hmc-specifics/releases/latest',
        { headers: {}},
      );
    });

    it('should download the neoforge asset for the Minecraft version', async() => {
      await generator.downloadHmcSpecifics('modsdir');
      expect(downloadFile).toHaveBeenCalledWith(
        'https://example.org/neoforge.jar',
        join('modsdir', 'hmc-specifics-1.21.1-2.9.0-neoforge-release.jar'),
      );
    });

    it('should throw with the status when the release lookup fails', async() => {
      mockFetch.mockResolvedValueOnce(<any>{ ok: false, status: 403, statusText: 'rate limit exceeded' });
      await expect(generator.downloadHmcSpecifics('modsdir')).rejects
        .toThrow('Failed to fetch hmc-specifics release info: 403 rate limit exceeded');
    });
  });
});
