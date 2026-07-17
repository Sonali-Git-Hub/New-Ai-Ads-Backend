import puppeteer from 'puppeteer';

let cachedBrowser = null;
let launchPromise = null;

/**
 * Returns a singleton Puppeteer browser instance.
 * Reuses the instance if it is already open and connected.
 */
export const getBrowserInstance = async (options = {}) => {
    // If browser exists and is connected, return it
    if (cachedBrowser && cachedBrowser.isConnected()) {
        return cachedBrowser;
    }

    // If a launch operation is already in progress, wait for it
    if (launchPromise) {
        return launchPromise;
    }

    const defaultOptions = {
        headless: 'new',
        args: [
            '--no-sandbox',
            '--disable-setuid-sandbox',
            '--disable-dev-shm-usage',
            '--disable-accelerated-2d-canvas',
            '--disable-gpu',
            '--no-first-run',
            '--no-zygote',
            '--single-process'
        ],
        executablePath: process.env.PUPPETEER_EXECUTABLE_PATH || undefined
    };

    const finalOptions = {
        ...defaultOptions,
        ...options,
        args: [...new Set([...defaultOptions.args, ...(options.args || [])])]
    };

    launchPromise = (async () => {
        try {
            console.log('[PuppeteerPool] Launching shared browser instance...');
            cachedBrowser = await puppeteer.launch(finalOptions);
            
            // Handle unexpected browser disconnects
            cachedBrowser.once('disconnected', () => {
                console.log('[PuppeteerPool] Shared browser disconnected.');
                cachedBrowser = null;
                launchPromise = null;
            });

            return cachedBrowser;
        } catch (error) {
            console.error('[PuppeteerPool] Failed to launch browser:', error);
            launchPromise = null;
            throw error;
        }
    })();

    return launchPromise;
};

/**
 * Gracefully closes the shared browser instance.
 */
export const closeBrowserInstance = async () => {
    if (cachedBrowser) {
        console.log('[PuppeteerPool] Closing shared browser instance...');
        try {
            await cachedBrowser.close();
        } catch (e) {
            console.error('[PuppeteerPool] Error closing browser:', e);
        }
        cachedBrowser = null;
        launchPromise = null;
    }
};
