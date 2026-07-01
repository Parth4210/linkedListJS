class Node {
    constructor(val = null, next = null) {
        this.value = val;
        this.next = next;
    }
}

class linkedList {
    dummyNode = new Node(0);

    constructor(size = 0, head = null) {
        this.size = size;
        if (head === null) {
            this.head = this.dummyNode;
            this.tail = this.dummyNode; // Kept in sync for empty lists
        } else {
            this.head = head;
            // If a custom list is passed in, find the actual tail
            let temp = head;
            while (temp.next !== null) {
                temp = temp.next;
            }
            this.tail = temp;
        }
    }

    // adds a new node containing value to the end of the list.
    append(value) {
        this.size++;
        const newNode = new Node(value);
        if (this.head === this.dummyNode) {
            this.head = newNode;
            this.tail = newNode;
        } else {
            this.tail.next = newNode;
            this.tail = newNode;
        }
    }

    // adds a new node containing value to the start of the list.
    prepend(value) {
        const newNode = new Node(value);
        if (this.size === 0) {
            this.head = newNode;
            this.tail = newNode;
        } else {
            newNode.next = this.head;
            this.head = newNode;
        }
        this.size++;
    }

    // Returns the total number of nodes in the list
    size1() {
        return this.size;
    }

    // return the value of the first node in the list. If the list is empty, return undefined.
    head1() {
        if (this.size === 0) {
            return undefined;
        }
        return this.head.value;
    }

    // return the value of the final node in the list. If the list is empty, return undefined.
    tail1() {
        if (this.tail === this.dummyNode) {
            return undefined;
        }
        return this.tail.value;
    }

    // return the value of the node at the given index. If there's no node, return undefined.
    at(index) {
        let temp = this.head;
        let cnt = 0;
        while (temp !== null) {
            if (cnt === index) {
                return temp.value;
            }
            cnt++;
            temp = temp.next;
        }
        return undefined;
    }

    // remove the head node from the list and return its value.
    pop() {
        if (this.size === 0) {
            return undefined;
        }

        // Save the value before we overwrite the head
        const removedValue = this.head.value;

        if (this.size === 1) {
            this.head = this.dummyNode;
            this.tail = this.dummyNode; // Fix tail for empty list
        } else {
            this.head = this.head.next;
        }

        this.size--;
        return removedValue; // Return the saved value
    }

    // returns true if the passed in value is in the list and otherwise returns false.
    contains(value) {
        if (this.size === 0) {
            return false;
        }
        let temp = this.head;
        while (temp !== null && temp !== this.dummyNode) {
            if (temp.value === value) {
                return true;
            }
            temp = temp.next;
        }
        return false;
    }

    // returns the index of the node containing the given value. Returns -1 if not found.
    findIndex(value) {
        if (this.size === 0) {
            return -1;
        }
        let temp = this.head;
        let cnt = 0;
        while (temp !== null && temp !== this.dummyNode) {
            if (temp.value === value) {
                return cnt;
            }
            cnt++;
            temp = temp.next;
        }
        return -1;
    }

    // represents your LinkedList objects as strings
    toString() {
        let result = ``;

        if (this.size === 0) {
            return result;
        }

        let temp = this.head;
        while (temp !== null && temp !== this.dummyNode) {
            result += `(${temp.value}) -> `;
            temp = temp.next;
        }
        result += `null`;
        return result;
    }

    // insert new nodes with the given values at the given index. If the method is called with an index that is out of bounds (below 0 or above the list's size), throw a RangeError.
    insertAt(index, ...values) {
        // Validate index bounds
        if (index < 0 || index > this.size) {
            throw new RangeError(`Index ${index} is out of bounds. Valid range: 0 to ${this.size}`);
        }
        let current = this.head;
        let cnt = 0;

        // Special case: inserting at the beginning
        if (index === 0) {
            for (let i = values.length - 1; i >= 0; i--) {
                const newNode = new Node(values[i]);
                newNode.next = this.head;
                this.head = newNode;
                this.size++;
            }

            if (this.tail === this.dummyNode) {
                this.tail = this.head;
                let temp = this.head;
                while (temp.next !== null) {
                    temp = temp.next;
                }
                this.tail = temp;
            }
            return;
        }

        while (cnt < index - 1 && current !== null) {
            current = current.next;
            cnt++;
        }

        let lastInserted = current;
        for (let value of values) {
            const newNode = new Node(value);
            newNode.next = lastInserted.next;
            lastInserted.next = newNode;
            lastInserted = newNode;
            this.size++;
        }

        if (lastInserted.next === null) {
            this.tail = lastInserted;
        }
    }

    // remove the node at the given index. If the method is called with an index that is out of bounds (below 0 or above the list's size), throw a RangeError.
    removeAt(index) {
        if (index < 0 || index >= this.size) {
            throw new RangeError(`Index ${index} is out of bounds. Valid range: 0 to ${this.size - 1}`);
        }

        // Special case: removing the head node
        if (index === 0) {
            this.head = this.head.next;
            this.size--;

            if (this.size === 0) {
                this.head = this.dummyNode;
                this.tail = this.dummyNode;
            }
            return;
        }

        let current = this.head;
        let cnt = 0;

        while (cnt < index - 1 && current !== null) {
            current = current.next;
            cnt++;
        }

        if (current.next !== null) {
            current.next = current.next.next;
            this.size--;
            if (current.next === null) {
                this.tail = current;
            }
        }
    }
}

export default linkedList;