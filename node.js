export class Node {
    constructor(data) {
        this._data = data;
        this._left = null;
        this._right = null;
    }

    get left() {
        return this._left;
    }

    set left(left) {
        this._left = left;
    }

    get right() {
        return this._right;
    }

    set right(right) {
        this._right = right;
    }

    get data() {
        return this._data;
    }
}
