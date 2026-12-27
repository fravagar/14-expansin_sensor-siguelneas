let luz = 0
let tira = neopixel.create(DigitalPin.P16, 8, NeoPixelMode.RGB)
tira.clear()
tira.show()
basic.forever(function () {
    if (pins.digitalReadPin(DigitalPin.P2) == 1) {
        music.play(music.stringPlayable("A F E F D G E F ", 120), music.PlaybackMode.UntilDone)
    } else {
        music.stopMelody(MelodyStopOptions.All)
    }
})
basic.forever(function () {
    // Leer el sensor de luz
    luz = pins.analogReadPin(AnalogPin.P0)
    // MODO NOCHE
    // MODO TARDE
    // MODO DIA
    if (luz <= 50) {
        tira.setBrightness(30)
        tira.showColor(neopixel.colors(NeoPixelColors.Red))
    } else if (luz <= 150) {
        tira.setBrightness(100)
        tira.showColor(neopixel.colors(NeoPixelColors.Blue))
    } else {
        tira.setBrightness(200)
        tira.showColor(neopixel.colors(NeoPixelColors.Green))
    }
})
