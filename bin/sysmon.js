#!/usr/bin/env node

const os = require('os');
const readline = require('readline')

function systemMonitor() {

    const now = new Date().toLocaleDateString();


    let cpuarch = os.arch();
    let freemem = os.freemem();
    let uptime = os.uptime()
    let loadavg = os.loadavg();
    return {
        cpuarch,
        freemem,
        uptime,
        loadavg
    }

}

function displayMonitor() {
    const stats = systemMonitor();

    console.log(`======SYSTEM MONITOR ${stats.now}==========`);
    console.log(`CPU ARchitecture   : ${stats.cpuarch}`);
    console.log(`Free Memory        : ${stats.freemem}`);
    console.log(`Uptime             : ${stats.uptime}`);
    console.log(`Load Average       : ${stats.loadavg}`);
}

displayMonitor();




setInterval(() => {
    const stats = systemMonitor();


    readline.moveCursor(process.stdout, 0, -5);
    readline.clearScreenDown(process.stdout);

    console.log(`====== SYSTEM MONITOR (${stats.now}) ======`);
    console.log(`CPU Architecture : ${stats.cpuarch}`);
    console.log(`Free Memory      : ${stats.freemem} MB / ${stats.totalmem} MB`);
    console.log(`Uptime           : ${stats.uptime} mins`);
    console.log(`Load Average     : ${stats.loadavg}`);
}, 2000);