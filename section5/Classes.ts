import { listen } from "node:quic";

class MemoryDB<T> {

  protected items = new Array<T>();

  public addItems(items: T): void {
    this.items.push(items);
  }

  public getItemByIndex(index: number): T | undefined{
    return this.items[index];
  } 

  public listItems() {
    
    this.items.forEach(item => {
      if (typeof item !== "undefined") {
        console.log(item);
      }
    })
  }
}

const namesDB = new MemoryDB<string>();
namesDB.addItems("Alice");
namesDB.addItems("Bob");
namesDB.addItems("Charlie");

//console.log(namesDB.getItemByIndex(0), namesDB.listItems());


class MemoryDBWithDelete<T extends {id: string}> extends MemoryDB<T> {
  public deleteItem(item: T): void {
    this.items = this.items.filter(i => i !== item);
  }
}

const namesDBWithDelete = new MemoryDBWithDelete<{id: string, name:  string}>();
namesDBWithDelete.addItems({id: "1", name: "Alice"});
namesDBWithDelete.addItems({id: "2", name: "Bob"});
namesDBWithDelete.addItems({id: "3", name: "Charlie"});

console.log(namesDBWithDelete.getItemByIndex(0));
namesDBWithDelete.deleteItem({id: "2", name: "Bob"});
namesDBWithDelete.listItems();