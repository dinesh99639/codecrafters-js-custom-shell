const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

rl.setPrompt("$ ");
rl.on("line", (command) => {
  executeCommand(command);

  if (!rl.closed) {
    rl.prompt();
  }
});

const commands = {
  echo: (input) => {
    console.log(input.toString().split(',').join(' '));
  },
  type: (input) => {
    commands[input] ? console.log(`${input} is a shell builtin`) : console.log(`${input}: not found`);
  },
  exit: () => {
    rl.close();
    return;
  }
}

function executeCommand(input) {
  [commandName, ...args] = input.trim().split(" ");

  if (commands[commandName]) {
    commands[commandName](args);
  } else {
    return console.log(`${input}: command not found`);
  }
}

rl.prompt();
