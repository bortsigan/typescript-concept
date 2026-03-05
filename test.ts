type withName = { name: string};

function printName( arg: withName) {
  console.log(arg.name);
}

printName({ name: 'John'});
printName({ name: 30});