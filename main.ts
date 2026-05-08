game.splash("Let calculate the cost of your pizza ")
let HST = 0.13
let Labour = 0.75
let Material = 0.5
let Rent = 1
let diameter = game.askForNumber("What is the diameter (in)?")
let total_material_cost = diameter * Material
let subtotal = Rent + Labour + total_material_cost
let Tax = subtotal * HST
let Total = subtotal + Tax
game.splash("The cost of your pizza is", "" + Math.round(Total * 100) / 100 + "$")
