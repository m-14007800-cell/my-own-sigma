music.play(music.stringPlayable("C D C E C F C G ", 126), music.PlaybackMode.LoopingInBackground)
basic.showString("Hello!")
basic.showIcon(IconNames.Heart)
basic.showLeds(`
    . . # . .
    . . # . .
    # # # # #
    . . # . .
    . . # . .
    `)
basic.showArrow(ArrowNames.North)
basic.forever(function () {
	
})
