function bgGridCreation() {
    const gridContainer = document.querySelector('.grid-container');

    gridContainer.style.display = 'none';
    gridContainer.offsetHeight;
    gridContainer.style.display = '';

    const textElements = Array.from(gridContainer.querySelectorAll('.text-cell'));
    gridContainer.innerHTML = '';

    textElements.forEach(el => gridContainer.appendChild(el));

    const style = window.getComputedStyle(gridContainer);
    const paddingLeft = parseFloat(style.paddingLeft);
    const paddingRight = parseFloat(style.paddingRight);
    const paddingTop = parseFloat(style.paddingTop);
    const paddingBottom = parseFloat(style.paddingBottom);

    const containerWidth = gridContainer.clientWidth - paddingLeft - paddingRight;

    const numCols = 8;
    const gap = parseFloat(style.gap);
    const cellWidth = (containerWidth - (gap * (numCols - 1))) / numCols;

    let maxRow = 0;
    textElements.forEach(textCell => {
        const row = parseInt(textCell.getAttribute('data-row'));
        const isQuadruple = textCell.classList.contains('quadruple-cell');
        const isDouble = textCell.classList.contains('double-cell');
        const isFooter = textCell.classList.contains('footer-cell');

        let cellBottomRow = row;
        if (isQuadruple) {
            cellBottomRow = row + 1;
        } else if (isDouble && !isFooter) {
            cellBottomRow = row + 2;
        } else if (isDouble && isFooter) {
            cellBottomRow = row -1;
        }

        if (cellBottomRow > maxRow) {
            maxRow = cellBottomRow;
        }
    });

    const containerHeight = (maxRow * (cellWidth + gap)) + paddingTop + paddingBottom;
    const numRows = Math.ceil(containerHeight / (cellWidth + gap));

    const occupiedCells = Array(numRows).fill().map(() => Array(numCols).fill(false));

    textElements.forEach(textCell => {
        const col = parseInt(textCell.getAttribute('data-col')) - 1;
        const row = parseInt(textCell.getAttribute('data-row')) - 1;
        const isQuadruple = textCell.classList.contains('quadruple-cell');
        const isDouble = textCell.classList.contains('double-cell');
        const isFooter = textCell.classList.contains('footer-cell');

        textCell.style.left = `${paddingLeft + (col * (cellWidth + gap))}px`;
        textCell.style.top = `${paddingTop + (row * (cellWidth + gap))}px`;

        if (isQuadruple) {
            textCell.style.width = `${(cellWidth * 4) + (gap * 3)}px`;
            for (let r = row; r < row + 2; r++) {
                for (let c = col; c < col + 4; c++) {
                    if (r < numRows && c < numCols) {
                        occupiedCells[r][c] = true;
                    }
                }
            }
        } else if (isDouble) {
            textCell.style.width = `${(cellWidth * 2) + gap}px`;

            if (isFooter) {
                for (let c = col; c < col + 2; c++) {
                    if (row < numRows && c < numCols) {
                        occupiedCells[row][c] = true;
                    }
                }
            } else {
                for (let r = row; r < row + 3; r++) {
                    for (let c = col; c < col + 2; c++) {
                        if (r < numRows && c < numCols) {
                            occupiedCells[r][c] = true;
                        }
                    }
                }
            }
        } else {
            textCell.style.width = `${cellWidth}px`;
            if (row < numRows && col < numCols) {
                occupiedCells[row][col] = true;
            }
        }
    });

    for (let row = 0; row <= numRows; row++) {
        for (let col = 0; col <= numCols; col++) {
            const ximg = document.createElement('img');
            ximg.src = "assets/x.svg";
            ximg.className = "x-corner";
            ximg.style.width = `${gap}px`;
            ximg.style.height = `${gap}px`;
            ximg.style.position = "absolute";
            ximg.style.left = `${paddingLeft + (col * (cellWidth + gap)) - gap}px`;
            ximg.style.top = `${paddingTop + (row * (cellWidth + gap)) - gap}px`;
            gridContainer.appendChild(ximg);
        }
    }

    for (let row = 0; row < numRows; row++) {
        for (let col = 0; col < numCols; col++) {
            if (occupiedCells[row][col]) {
                continue;
            }

            const cell = document.createElement('div');
            cell.className = "grid-cell";
            cell.style.height = `${cellWidth}px`;
            cell.style.width = `${cellWidth}px`;
            cell.style.position = "absolute";
            cell.style.left = `${paddingLeft + (col * (cellWidth + gap))}px`;
            cell.style.top = `${paddingTop + (row * (cellWidth + gap))}px`;

            if (Math.random() < 0.4) {
                let first_r = Math.floor(Math.random() * 16) + 1;
                let second_r = Math.floor(Math.random() * 6) + 1;
                const pimg = document.createElement('img');
                pimg.src = `assets/patterns/p_${first_r}_${second_r}.svg`;
                pimg.className = "pattern";
                pimg.style.width = "100%";
                pimg.style.height = "100%";
                pimg.style.objectFit = "cover";
                cell.appendChild(pimg);
            }
            gridContainer.appendChild(cell);
        }
    }
}