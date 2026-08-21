input.onButtonPressed(Button.A, function () {
    if (leben > 0) {
        if (1 < spielerX) {
            led.unplot(spielerX, 4)
            spielerX += -1
            led.plot(spielerX, 4)
        }
    }
})
input.onButtonPressed(Button.B, function () {
    if (leben > 0) {
        if (3 > spielerX) {
            led.unplot(spielerX, 4)
            spielerX += 1
            led.plot(spielerX, 4)
        }
    }
})
let anzeigeY = 0
let spielerX = 0
let leben = 0
leben = 3
spielerX = 2
let hindernisY = 0
let hindernisX = randint(1, 2)
basic.showLeds(`
    # . . . #
    . . . . .
    # . . . #
    . . . . .
    # . # . #
    `)
basic.forever(function () {
    if (leben > 0) {
        led.plot(hindernisX + 1, hindernisY)
        led.plot(hindernisX, hindernisY)
        basic.pause(500)
        led.unplot(hindernisX + 1, hindernisY)
        led.unplot(hindernisX, hindernisY)
        if (hindernisY == 4) {
            if (hindernisX == spielerX || hindernisX + 1 == spielerX) {
                leben += -1
                led.unplot(0, anzeigeY)
                led.unplot(4, anzeigeY)
                anzeigeY += 2
                if (leben < 1) {
                    basic.showLeds(`
                        # # # # #
                        # # # # #
                        # # # # #
                        # # # # #
                        # # # # #
                        `)
                }
            }
            hindernisX = randint(1, 2)
            hindernisY = 0
        } else {
            hindernisY += 1
        }
        led.plot(spielerX, 4)
    }
})
