import { Node } from './node.js'

export class Tree {
    constructor(root) {
        this._root = root;
    }

    get root() {
        return this._root;
    }

    set root(root) {
        this._root = root;
    }

    buildTree(array) {
        function treeRecursion(array, start, end) {
            if (start > end) {
                return null;
            }

            let mid = start + Math.floor((end - start) / 2);
            let root = new Node(array[mid]);

            root.left = treeRecursion(array, start, mid - 1);
            root.right = treeRecursion(array, mid + 1, end);

            return root;
        }
        
        array = array.sort((a, b) => a - b);
        this.root = treeRecursion(array, 0, array.length - 1);
    }

    includes(value) {
        let currentNode = this.root;
        while (currentNode != null) {
            if (currentNode.data == value) {
                return true;
            } else if (value < currentNode.data) {
                currentNode = currentNode.left;
            } else if (value > currentNode.data) {
                currentNode = currentNode.right;
            }
        }
        return false;
    }

    insert(value, currentNode = this.root) {
        if (currentNode == null) {
            return new Node(value);
        }
        
        if (value < currentNode.data) {
            currentNode.left = this.insert(value, currentNode.left);
        } else {
            currentNode.right = this.insert(value, currentNode.right);
        }

        return currentNode;
    }

    deleteItem(value, currentNode) {
        function getSuccessor(node) {
            node = node.right;
            while (node != null && node.left != null) {
                node = node.left;
            }
            return node;
        }

        if (currentNode == null) {
            return currentNode;
        }

        if (value < currentNode.data) {
            currentNode.left = this.deleteItem(value, currentNode.left);
        } else if (value > currentNode.data) {
            currentNode.right = this.deleteItem(value, currentNode.right);
        } else {
            if (currentNode.left == null) {
                return currentNode.right;
            } else if (currentNode.right == null) {
                return currentNode.left;
            } else {
                let successor = getSuccessor(currentNode);
                currentNode.data = successor.data;
                currentNode.right = this.deleteItem(successor.data, currentNode.right);
            }
        }
        return currentNode;
    }

    levelOrderForEach(callback) {
        if (typeof callback != "function") {
            throw new Error("No callback function");
        }

        let queue = [];
        queue.push(this.root);
        while (queue.length != 0) {
            let node = queue.shift();
            if (node == null) {
                continue;
            } else {
                callback(node.data);
                queue.push(node.left);
                queue.push(node.right);  
            }
        }   
    }

    inOrderForEach(callback) {
        if (typeof callback != "function") {
            throw new Error("No callback function");
        }

        function inOrder(node) {
            if (node == null) {
                return;
            }
            inOrder(node.left);
            callback(node.data);
            inOrder(node.right);
        }

        inOrder(this.root);
    }

    preOrderForEach(callback) {
        if (typeof callback != "function") {
            throw new Error("No callback function");
        }

        function preOrder(node) {
            if (node == null) {
                return;
            }
            callback(node.data);
            preOrder(node.left);
            preOrder(node.right);
        }

        preOrder(this.root);
    }

    postOrderForEach(callback) {
        if (typeof callback != "function") {
            throw new Error("No callback function");
        }

        function postOrder(node) {
            if (node == null) {
                return;
            }
            postOrder(node.left);
            postOrder(node.right);
            callback(node.data);
        }

        postOrder(this.root);
    }

    find(value) {
        let currentNode = this.root;
        while (currentNode != null) {
            if (currentNode.data == value) {
                return currentNode;
            } else if (value < currentNode.data) {
                currentNode = currentNode.left;
            } else if (value > currentNode.data) {
                currentNode = currentNode.right;
            }
        }
        return null;
    }

    height(value) {
        function heightCalculation(node) {
            if (node == null) {
                return -1;
            }

            return Math.max(heightCalculation(node.left), heightCalculation(node.right)) + 1;
        }

        let initialNode = this.find(value);
        if (initialNode == null) {
            return undefined;
        }
        return heightCalculation(initialNode);
    }

    depth(value) {
       let currentNode = this.root;
       let depth = 0;
        while (currentNode != null) {
            if (currentNode.data == value) {
                return depth;
            } else if (value < currentNode.data) {
                currentNode = currentNode.left;
                depth++;
            } else if (value > currentNode.data) {
                currentNode = currentNode.right;
                depth++;
            }
        }
        return undefined;
    }

    isBalanced() {
        function heightCalculation(node) {
            if (node == null) {
                return -1;
            }

            return Math.max(heightCalculation(node.left), heightCalculation(node.right)) + 1;
        }

        function balanced(node) {
            if (node == null) {
                return true;
            }
            if (Math.abs(heightCalculation(node.left) - heightCalculation(node.right)) <= 1) {
                if (balanced(node.left) == false || balanced(node.right) == false) {
                    return false;
                };
            } else {
                return false;
            }
            return true;
        }
        return balanced(this.root);
    }

    rebalance() {
        let array = [];
        this.inOrderForEach(node => array.push(node));
        return this.buildTree(array);
    }
}