import { Tree } from './tree.js'
import { prettyPrint } from './prettyPrint.js'

const array = [1, 7, 2, 23, 8, 96, 10, 67, 77];

// Create a tree
const tree = new Tree();
tree.buildTree(array);
prettyPrint(tree.root);
// Confirm it's balanced
console.log(tree.isBalanced());
// Print out elements
tree.levelOrderForEach(node => console.log(node));
tree.preOrderForEach(node => console.log(node));
tree.postOrderForEach(node => console.log(node));
tree.inOrderForEach(node => console.log(node));
// Unbalance the tree
tree.insert(102);
tree.insert(5000);
prettyPrint(tree.root);
// Confirm it's unbalanced
console.log(tree.isBalanced());
// Balance the tree
tree.rebalance();
// Confirm it's balanced
console.log(tree.isBalanced());
// Print out elements
tree.levelOrderForEach(node => console.log(node));
tree.preOrderForEach(node => console.log(node));
tree.postOrderForEach(node => console.log(node));
tree.inOrderForEach(node => console.log(node));