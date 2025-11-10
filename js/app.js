let board=['', '', '', '', '', '', '', '', ''];//state od squares
let turn='X'; //whose turn it is
let winner=false; //if anyone has won yet
let tie=false; //if ended in a tie

const winningCombos = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
  ];

const squareEls=document.querySelectorAll('.sqr');
const messageEl=document.querySelector('#message');
const game=document.querySelector('.board');
const resetBtnEl=document.querySelector('#reset');


const updateBoard=()=>{//update to squares to status of board
    board.forEach((status, index)=>{
        squareEls[index].textContent=status;
    })
};

const updateMessage=()=>{//message based on status of game and displays what happened
    if(winner===false && tie===false){
        messageEl.textContent=`It's ${turn} turn`
    }else if(winner === false && tie === true){
        messageEl.textContent=`It's a tie, let's play again`
    } else{
        messageEl.textContent=`Congratulations player using ${turn}, you won`
    };
};

const switchPlayerTurn=()=> {
    if (winner) return;
    turn = turn === 'X' ? 'O' : 'X';
};

const render=()=>{
    updateMessage();
    updateBoard();
};

const placePiece=(index)=>{// will pass squareIndex to add whose turn it was
    board[index]=turn;
};

const checkForWinner=()=>{
    winningCombos.forEach((combo)=>{
        const a = board[combo[0]];
        const b = board[combo[1]];
        const c = board[combo[2]];
    
        if (a !== '' && a === b && a === c) {//if value is the same in all the cells because board will have the value of turn
            winner = a;
        }
      });
};

const checkForTie=()=>{
    if(winner){
        return;
    };
    if (! board.includes('')){
        tie=true;
    };
};

const handleClick=(event)=>{
    if (!event.target.classList.contains('sqr')) {
        return};//manages clicking in board and not sqr
    const squareIndex= event.target.id;
    if (board[squareIndex]==='X'||board[squareIndex]==='O'||winner){
        return;
    };
    placePiece(squareIndex);
    checkForWinner();
    checkForTie();
    switchPlayerTurn();
    render();
};

game.addEventListener('click', handleClick);

const init=()=>{
    board=['', '', '', '', '', '', '', '', ''];
    turn='X'; 
    winner=false; 
    tie=false; 
    render ();    
};

init();

resetBtnEl.addEventListener('click', init);
