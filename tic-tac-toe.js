const TicTacToe = {
  el: null,
  isGameEnd: false,
  isXTurn: true,
  matrix: [
    [null, null, null],
    [null, null, null],
    [null, null, null],
  ],
  wonCombinations: [
    [[1, 1], [1, 2], [1, 3]],
    [[2, 1], [2, 2], [2, 3]],
    [[3, 1], [3, 2], [3, 3]],
    [[1, 1], [2, 2], [3, 3]],
    [[1, 3], [2, 2], [3, 1]],
    [[1, 1], [2, 1], [3, 1]],
    [[1, 2], [2, 2], [3, 2]],
    [[1, 3], [2, 3], [3, 3]],
  ],
  onMove: null,
  boxes: null,

  init({el, onMove}) {
    this.el = el
    this.onMove = onMove
    this.boxes = el.querySelectorAll('.tic-tac-toe__ceil')
    return this
  },
  
  initListeners() {
    this.boxes.forEach(box => {
      box.addEventListener('click', event => {
        if (this.isGameEnd || !this.isBlockEmpty(event.target)) {
          return
        }

        this.setBlockValue(event.target)
        this.setBlockDom(event.target)
        
        if (this.checkForWin()) {
          this.setGameEndStatus()
          setTimeout(() => {
            alert('Победил ' + this.getCurrentTurnValue())
          })
          return
        }

        if (!this.checkHasEmptyBlocks()) {
          this.setGameEndStatus()
          setTimeout(() => {
            alert('Ничья! Конец игры')
          })
          return
        }

        this.changeTurnValue()
        if (this.onMove) {
          this.onMove(this.isXTurn)
        }
      })
    })
  },

  checkHasEmptyBlocks() {
    for (let row = 0; row < 3; row++) {
      for (let col = 0; col < 3; col++) {
        if (this.matrix[row][col] === null) {
          return true
        }
      }
    }
    return false
  },

  startGame() {
    this.initListeners()
    if (this.onMove) {
      this.onMove(this.isXTurn)
    }
  },

  restartGame() {
    this.matrix = [
      [null, null, null],
      [null, null, null],
      [null, null, null]
    ]
    
    this.isGameEnd = false
    this.isXTurn = true
    
    this.boxes.forEach(box => {
      this.setBlockDom(box, true)
    })
    
    if (this.onMove) {
      this.onMove(this.isXTurn)
    }
  },
  
  isBlockEmpty(target) {
    const [row, col] = this.getBlockPosition(target)
    return this.matrix[row - 1][col - 1] === null
  },

  getBlockPosition(target) {
    const {row, col} = target.dataset
    return [parseInt(row), parseInt(col)]
  },
  
  setBlockValue(target, clear = false) {
    const [row, col] = this.getBlockPosition(target)
    
    if (clear) {
      this.matrix[row - 1][col - 1] = null
    } else {
      this.matrix[row - 1][col - 1] = this.getCurrentTurnValue()
    }
  },

  setBlockDom(target, clear = false) {
    if (clear) {
      target.innerHTML = ''
      target.style.cursor = 'pointer'
    } else {
      target.innerHTML = this.getCurrentTurnValue()
      target.style.cursor = 'default'
    }
  },

  getCurrentTurnValue() {
    return this.isXTurn ? 'X' : 'O'
  },

  changeTurnValue() {
    this.isXTurn = !this.isXTurn
  },

  checkForWin() {
    const currentSymbol = this.getCurrentTurnValue()
    
    for (const combination of this.wonCombinations) {
      const [[r1, c1], [r2, c2], [r3, c3]] = combination
      
      if (
        this.matrix[r1 - 1][c1 - 1] === currentSymbol &&
        this.matrix[r2 - 1][c2 - 1] === currentSymbol &&
        this.matrix[r3 - 1][c3 - 1] === currentSymbol
      ) {
        return true
      }
    }
    
    return false
  },

  setGameEndStatus() {
    this.isGameEnd = true
    this.boxes.forEach(box => {
      box.style.cursor = 'default'
    })
  }
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init)
} else {
    init()
}

function init() {    
    const moveEl = document.getElementById('move-value')
    
    const onMove = (isXTurn) => {
        let currentMove
        
        if (isXTurn) {
            currentMove = 'X'
        } else {
            currentMove = 'O'
        }

        moveEl.innerText = currentMove
    }

    const game = TicTacToe.init(
        {
            el: document.getElementById('tic-tac-toe'),
            onMove,
        }
    )
    
    game.startGame()
    
    const restartBtn = document.getElementById('restart-btn')

    restartBtn.addEventListener('click', () => {
        game.restartGame()
    })
}