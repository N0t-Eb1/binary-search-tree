import Tree from "./tree.js";
import { getArrayOfRandomNums } from "./random-number.js";

const tree = new Tree(getArrayOfRandomNums(50));

console.log(tree.isBalanced());

const levelOrder = [];
tree.levelOrderForEach(node => levelOrder.push(node.data));
console.log(`level order: ${levelOrder.join(", ")}`);

const preOrder = [];
tree.preOrderForEach(node => preOrder.push(node.data));
console.log(`pre order: ${preOrder.join(", ")}`);

const inOrder = [];
tree.inOrderForEach(node => inOrder.push(node.data));
console.log(`in order: ${inOrder.join(", ")}`);

const postOrder = [];
tree.postOrderForEach(node => postOrder.push(node.data));
console.log(`post order: ${postOrder.join(", ")}`);

tree.insert(200);
tree.insert(300);
tree.insert(400);
tree.insert(500);

console.log(tree.isBalanced());
tree.rebalance();
console.log(tree.isBalanced());

const newLevelOrder = [];
tree.levelOrderForEach(node => newLevelOrder.push(node.data));
console.log(`new level order: ${newLevelOrder.join(", ")}`);

const newPreOrder = [];
tree.preOrderForEach(node => newPreOrder.push(node.data));
console.log(`new pre order: ${newPreOrder.join(", ")}`);

const newInOrder = [];
tree.inOrderForEach(node => newInOrder.push(node.data));
console.log(`new in order: ${newInOrder.join(", ")}`);

const newPostOrder = [];
tree.postOrderForEach(node => newPostOrder.push(node.data));
console.log(`new post order: ${newPostOrder.join(", ")}`);
