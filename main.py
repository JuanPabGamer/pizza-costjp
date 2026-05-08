game.splash("Let calculate the cost of your pizza ")
HST = 0.13
Labour = 0.75
Material = 0.5
Rent = 1
diameter = game.ask_for_number("What is the diameter (in)?")
total_material_cost = diameter * Material
subtotal = Rent + Labour + total_material_cost
Tax = subtotal * HST
Total = subtotal + Tax
game.splash("The cost of your pizza is",
    "" + str(Math.round(Total * 100) / 100) + "$")