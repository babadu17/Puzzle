class SquarePuzzle {
  constructor(containerId, imageSrc, rows, cols, size = 400) {
    this.container = document.getElementById(containerId);
    this.imageSrc = imageSrc;
    this.rows = rows;
    this.cols = cols;
    this.size = size;

    this.total = rows * cols;
    this.solved = [...Array(this.total).keys()];
    this.current = [...this.solved];

    this.selectedIndex = null;

    this.init();
  }

  init() {
    this.container.style.gridTemplateColumns = `repeat(${this.cols}, 1fr)`;
    this.container.style.width = this.size + "px";
    this.container.style.height = this.size + "px";

    this.shuffle();
    this.render();
  }

  shuffle() {
    for (let i = this.current.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [this.current[i], this.current[j]] =
        [this.current[j], this.current[i]];
    }
  }

  render() {
    this.container.innerHTML = "";

    const tileWidth = this.size / this.cols;
    const tileHeight = this.size / this.rows;

    this.current.forEach((value, index) => {
      const tile = document.createElement("div");
      tile.classList.add("tile");

      const correctRow = Math.floor(value / this.cols);
      const correctCol = value % this.cols;

      tile.style.width = tileWidth + "px";
      tile.style.height = tileHeight + "px";
      tile.style.backgroundImage = `url(${this.imageSrc})`;
      tile.style.backgroundPosition = `
        -${correctCol * tileWidth}px 
        -${correctRow * tileHeight}px
      `;

      tile.addEventListener("click", () => this.handleClick(index));
      this.container.appendChild(tile);
    });
  }

  handleClick(index) {
    if (this.selectedIndex === null) {
      this.selectedIndex = index;
      this.container.children[index].classList.add("selected");
    } else {
      this.swap(this.selectedIndex, index);
      this.selectedIndex = null;
      this.render();
      this.checkWin();
    }
  }

  swap(i, j) {
    [this.current[i], this.current[j]] =
      [this.current[j], this.current[i]];
  }

  checkWin() {
    const isSolved = this.current.every(
      (value, index) => value === this.solved[index]
    );

    if (isSolved) {
      setTimeout(() => alert("🎉 Puzzle complété !"), 100);
    }
  }
}
