import linkedList from "./linkedList.js";

console.log("Connected to index.js")

const list = new linkedList()

list.append("dog");
list.append("cat");
list.append("parrot");
list.append("hamster");
list.append("snake");
list.append("turtle");

console.log(list.toString());