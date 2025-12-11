import Node from "./node.js";

export default class Tree {
    #root;

    constructor(arr = []) {
        if (!Array.isArray(arr) || arr.some(num => typeof num !== "number"))
            throw new Error("invalid initial value");

        const sorted = [...new Set(arr)].sort((num1, num2) => num1 - num2);

        this.#root = Tree.buildTree(sorted);
    }

    static buildTree(arr) {
        if (!arr.length) return null;

        const mid = Math.floor((arr.length - 1) / 2);
        return new Node(
            arr[mid],
            Tree.buildTree(arr.slice(0, mid)),
            Tree.buildTree(arr.slice(mid + 1))
        );
    }

    insert(value) {
        this.#root = this.#insertRecursive(this.#root, value);
    }

    #insertRecursive(root, value) {
        if (!root) return new Node(value);

        if (value < root.data)
            root.left = this.#insertRecursive(root.left, value);
        else if (value > root.data)
            root.right = this.#insertRecursive(root.right, value);
        else throw new Error("value already exists");

        return root;
    }

    deleteItem(value) {
        this.#root = this.#deleteItemRecursive(this.#root, value);
    }

    #deleteItemRecursive(root, value) {
        if (!root) return null;

        if (root.data === value) {
            if (!root.left && !root.right) return null;

            if (root.left && root.right) {
                let next = root.right;
                while (next.left) next = next.left;

                root.data = next.data;
                root.right = this.#deleteItemRecursive(root.right, next.data);

                return root;
            }

            return root[root.left ? "left" : "right"];
        }

        if (value < root.data)
            root.left = this.#deleteItemRecursive(root.left, value);
        else root.right = this.#deleteItemRecursive(root.right, value);

        return root;
    }

    find(value, root = this.#root) {
        if (!root) return null;
        if (root.data === value) return root;

        return this.find(value, root[value < root.data ? "left" : "right"]);
    }

    #callbackValidation(callback) {
        if (typeof callback !== "function") {
            throw new Error("callback is required");
        }
    }

    levelOrderForEach(callback) {
        this.#callbackValidation(callback);

        if (!this.#root) return;

        let q = [this.#root];
        while (q.length) {
            const node = q.shift();
            callback(node);

            if (node.left) q.push(node.left);
            if (node.right) q.push(node.right);
        }
    }

    inOrderForEach(callback) {
        this.#callbackValidation(callback);
        this.#inOrderRecursive(this.#root, callback);
    }

    #inOrderRecursive(root, callback) {
        if (!root) return;

        this.#inOrderRecursive(root.left, callback);
        callback(root);
        this.#inOrderRecursive(root.right, callback);
    }

    preOrderForEach(callback) {
        this.#callbackValidation(callback);
        this.#preOrderForEach(this.#root, callback);
    }

    #preOrderForEach(root, callback) {
        if (!root) return;

        callback(root);
        this.#preOrderForEach(root.left, callback);
        this.#preOrderForEach(root.right, callback);
    }

    postOrderForEach(callback) {
        this.#callbackValidation(callback);
        this.#postOrderForEach(this.#root, callback);
    }

    #postOrderForEach(root, callback) {
        if (!root) return;

        this.#postOrderForEach(root.left, callback);
        this.#postOrderForEach(root.right, callback);
        callback(root);
    }

    height(value) {
        const node = this.find(value);
        return node ? this.#calcHeight(node) : null;
    }

    #calcHeight(root) {
        if (!root) return -1;

        const left = this.#calcHeight(root.left);
        const right = this.#calcHeight(root.right);

        return Math.max(left, right) + 1;
    }

    depth(value) {
        return this.#calcDepth(this.#root, value);
    }

    #calcDepth(root, value) {
        if (!root) return null;
        if (root.data === value) return 0;

        let depth =
            value < root.data
                ? this.#calcDepth(root.left, value)
                : this.#calcDepth(root.right, value);

        return depth !== null ? ++depth : null;
    }

    isBalanced() {
        return this.#isBalanced() !== false;
    }

    #isBalanced(root = this.#root) {
        if (!root) return -1;

        const left = this.#isBalanced(root.left);
        if (left === false) return false;

        const right = this.#isBalanced(root.right);
        if (right === false) return false;

        let isBalanced = Math.abs(left - right) <= 1;
        return isBalanced ? Math.max(left, right) + 1 : false;
    }

    rebalance() {
        const values = [];
        this.inOrderForEach(node => values.push(node.data));

        this.#root = Tree.buildTree(values);
    }
}
