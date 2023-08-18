let table = [
    ["X", null, "O"],
    [null, "O", "X"],
    ["O", null, "X"]
]
table.forEach(row => {
    row.forEach(col => {
        console.log(col)
    })
})