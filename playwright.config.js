//default configuration (min configuration required to run the test)
const config = ({
  testDir:'./tests',
  timeout:60*1000, //in case of test error it will wait for 60s
  expect:{
    timeout:30*1000, //assertion timeout
  },
  reporter:'html',  //in case of any error
  use:{
    browserName:'chromium',
    headless:false //to open chrome/edge window
  },
})
module.exports = config
