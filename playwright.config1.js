//const { workers } = require("node:cluster")
const { devices } = require("playwright")

//customised configuration required to run the test
const config = ({
  testDir:'./tests',
  retries: 1,
  workers: 3,
  timeout:60*1000, //in case of test error it will wait for 60s
  expect:{
    timeout:30*1000, //assertion timeout
  },
  reporter:'html',  //in case of any error
  projects:[
    {
      name: 'safari', //name safari in case of webkit
  use:{
    browserName:'webkit', //webkit
    headless:true,
    screenshot: 'on',
    trace: 'on'
  },
  },
  {
    name: 'chrome',
    use: {
      browserName:'chromium',
      headless:false,
      screenshot: 'off',
      trace: 'on', 
      video: 'retain-on-failure', //can refer the above 3 options in playwright.dev site(screenshot configurations)
      // viewPort: {width: 720,height: 720} //to change the size of the browser
      //...devices['iPhone 11'], //device specific resolution for browser
      ignoreHttpsErrors: true,
      Permissions: ['geolocation'], //from which location application is accessed
    }
  }
]
})
module.exports = config

//command - npx playwright test clientappobj.spec.js --config playwright.config1.js
//npx playwright test clientappobj.spec.js --config playwright.config1.js --project='firefox/safari'  
//to run all the tests in different files parallelly - npx playwright test 
//tests will run sequentially if there are more than 1 tests in a single file. Runs parallelly for different files.Excecution happens in max 4 workers/browsers
// command to run only the required tests - npx playwright test --grep @web, @api(give @web annotation in that specific tests)
//npm run webtest/regression - command using scripts in package.json