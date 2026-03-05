

type Position = 'Programmer' | 'Manager' | 'Designer';

const myPosition: Position = 'Programmer';


type Colleague = {
  name: string;
  age: number;
  position: Position;
  greetBack?: Function;
};

const myColleague: Colleague = {
  name: 'John',
  age: 30,
  position: 'Manager',
  greetBack: function() {
    console.log(`Hello, ${this.name}`);
  }
};

const otherColleague: {
  name: string,
  age: number,
  position: Position
  tasks: string[];
} = {
  name: 'Jane',
  age: 25,
  position: 'Designer',
  tasks: ['Fluff']
};


let greetColleague = (colleague: Colleague) => {
  console.log(`Hi, ${colleague.name}, you are a ${colleague.position}`);

  if (colleague.greetBack) {
    colleague.greetBack();
  }
}

greetColleague(myColleague);