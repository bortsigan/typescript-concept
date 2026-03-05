type Founder = {
  name: 'John Doe';
  car: 'Vintage Car';
} | {
  name: 'Jane',
  bike: 'Electric Car';
}


let meetTheFouder = (founder: Founder) => {
  if (founder.name === 'John Doe') {
    console.log(`Meet ${founder.name}, who drives a ${founder.car}.`);
  }

  if (founder.name === 'Jane') {
    console.log(`Meet ${founder.name}, who drives a ${founder.bike}.`);
  }
}

meetTheFouder({ name: 'John Doe', car: 'Vintage Car' });
meetTheFouder({ name: 'Jane', bike: 'Electric Car' });