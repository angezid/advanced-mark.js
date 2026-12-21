
import puppeteer from 'puppeteer';
import karma from 'karma';
import path from 'path';

process.env.CHROME_BIN = await puppeteer.executablePath();
console.log(process.env.CHROME_BIN);

const parseConfig = karma.config.parseConfig;
const Server = karma.Server;

async function runKarma() {
  try {
    const karmaConfig = await parseConfig(
      path.resolve('./build/karma.config.js'),
      { singleRun: true },
      { promiseConfig: true, throwErrors: true }
    );
    
    const server = new Server(karmaConfig, (exitCode) => {
      console.log(`Karma exited with code ${exitCode}`);
      process.exit(exitCode);
    });
    
    await server.start();
    
  } catch (err) {
    console.error('Failed to start Karma:', err);
    process.exit(1);
  }
}

runKarma();
