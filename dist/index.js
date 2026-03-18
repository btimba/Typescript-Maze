"use strict";
const maze = [
    [0, 1, 0, 0, 0],
    [0, 1, 0, 1, 0],
    [0, 0, 0, 1, 0],
    [1, 1, 1, 1, 0],
    [0, 0, 0, 0, 0]
];
//0 = open path
//1 = wall
function isValidMove(maze, visited, x, y) {
    return (x >= 0 &&
        x < maze.length &&
        y >= 0 &&
        y < maze[0].length &&
        maze[x][y] === 0 &&
        !visited[x][y]);
}
class MazeSolver {
    constructor(maze) {
        this.maze = maze;
    }
    solve() {
        const visited = Array.from({ length: this.maze.length }, () => Array(this.maze[0].length).fill(false));
        const path = [];
        if (this.solveMaze(0, 0, visited, path)) {
            return path;
        }
        else {
            throw new Error("No path found.");
        }
    }
    solveMaze(x, y, visited, path) {
        if (x === this.maze.length - 1 && y === this.maze[0].length - 1) {
            path.push(`(${x}, ${y})`);
            return true; // Reached the end
        }
        if (this.isValid(x, y, visited)) {
            visited[x][y] = true; // Mark as visited
            path.push(`(${x}, ${y})`);
            if (this.solveMaze(x + 1, y, visited, path))
                return true; // Down
            if (this.solveMaze(x, y + 1, visited, path))
                return true; // Right
            if (this.solveMaze(x - 1, y, visited, path))
                return true; // Up
            if (this.solveMaze(x, y - 1, visited, path))
                return true; // Left
            path.pop(); // Backtrack
            visited[x][y] = false; // Unmark
        }
        return false;
    }
    isValid(x, y, visited) {
        return (x >= 0 &&
            x < this.maze.length &&
            y >= 0 &&
            y < this.maze[0].length &&
            this.maze[x][y] === 0 &&
            !visited[x][y]);
    }
}
function printMaze(maze) {
    for (let i = 0; i < maze.length; i++) {
        let row = "";
        for (let j = 0; j < maze[i].length; j++) {
            if (i === 0 && j === 0) {
                row += "S "; // Start
            }
            else if (i === maze.length - 1 && j === maze[0].length - 1) {
                row += "E "; // End
            }
            else if (maze[i][j] === 1) {
                row += "█ "; // Wall
            }
            else {
                row += ".  "; // Open path
            }
        }
        console.log(row);
    }
}
function printMazeWithPath(maze, path) {
    const pathSet = new Set(path);
    for (let i = 0; i < maze.length; i++) {
        let row = "";
        for (let j = 0; j < maze[i].length; j++) {
            const coord = `(${i}, ${j})`;
            if (i === 0 && j === 0) {
                row += "S ";
            }
            else if (i === maze.length - 1 && j === maze[0].length - 1) {
                row += "E ";
            }
            else if (pathSet.has(coord)) {
                row += "* "; // Path
            }
            else if (maze[i][j] === 1) {
                row += "█ ";
            }
            else {
                row += ".  ";
            }
        }
        console.log(row);
    }
}
console.log("Maze:");
printMaze(maze);
const visited = Array.from({ length: maze.length }, () => Array(maze[0].length).fill(false));
async function main() {
    const solver = new MazeSolver(maze);
    try {
        const path = solver.solve();
        console.log("\nPath found:");
        console.log(path);
        console.log("\nMaze with path:");
        printMazeWithPath(maze, path);
    }
    catch (error) {
        console.log("Error:", error.message);
    }
}
main();
