basic.forever(function () {
    if (pins.digitalReadPin(DigitalPin.P2) == 1) {
        music.play(music.stringPlayable("A F E F D G E F ", 120), music.PlaybackMode.UntilDone)
    } else {
        music.stopMelody(MelodyStopOptions.All)
    }
})
