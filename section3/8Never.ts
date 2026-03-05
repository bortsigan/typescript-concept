type CEO = 'jeff'

type Founder = 'Bill'

type CEOAndFounder = CEO & Founder

type willNeverHappen = string & number


function neverReturns(): never {
  throw new Error('This function never returns');
}


function doStuff(arg: string | number) {
  
}