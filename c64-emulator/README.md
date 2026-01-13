# Commodore 64 Emulator for Mobile

A simplified but functional Commodore 64 emulator that runs in your mobile browser!

## Features

- **6502 CPU Emulation** - Core processor with most common opcodes
- **VIC-II Display** - 320x200 pixel display with C64 color palette
- **40x25 Text Mode** - Classic C64 screen resolution
- **Touch-Friendly Virtual Keyboard** - On-screen keyboard for mobile devices
- **Physical Keyboard Support** - Use your device's keyboard if available
- **PRG File Loader** - Load and run C64 game files
- **D64 Disk Image Support** - Load D64 disk images and browse files
- **File Browser** - Select programs from multi-file disk images
- **Mobile Optimized** - Responsive design that works on phones and tablets

## How to Use

### On Mobile Phone:

1. Open `index.html` in your mobile browser
2. Tap "Toggle Keyboard" to show the virtual keyboard
3. Tap "Load Game (.prg/.d64)" to load a C64 game file or disk image
4. If loading a D64 file, select the program from the file browser
5. Use the virtual keyboard to control games

### On Desktop:

1. Open `index.html` in any modern browser
2. Use your physical keyboard to type
3. Load .prg or .d64 files using the "Load Game" button
4. For D64 files, click on the program you want to run from the list

## Controls

- **Load Game** - Load a .prg file (C64 program) or .d64 file (disk image)
- **Reset** - Restart the emulator
- **Toggle Keyboard** - Show/hide the virtual keyboard

## File Formats

### PRG Files
Single C64 program files. Click "Load Game" and select a .prg file to run it immediately.

### D64 Files
Disk image files that can contain multiple programs (like a virtual floppy disk). When you load a D64 file:
1. The emulator scans the disk directory
2. A file browser appears showing all programs on the disk
3. Click on any program to load and run it
4. The file browser shows the file type (PRG, SEQ, etc.) and size

## Where to Get Games

You can find free C64 games in .prg and .d64 format from:

- **CSDb** (csdb.dk) - Commodore 64 Scene Database
- **Archive.org** - C64 software collection (many D64 disk images)
- **Gamebase64** - Comprehensive C64 game database
- **Internet Archive C64 Preservation Project** - Thousands of D64 disk images

Popular games to try:
- Boulder Dash
- Pac-Man
- Space Invaders
- Frogger
- Jumpman

## Technical Details

### Implemented Features:

- 6502 CPU with main instruction set
- Text mode video (40x25 characters)
- 16-color C64 palette
- Keyboard input handling
- PRG file format support
- Memory mapped I/O at standard C64 addresses

### Memory Map:

- `$0000-$00FF` - Zero Page
- `$0100-$01FF` - Stack
- `$0400-$07FF` - Screen RAM (1000 bytes)
- `$0800-$FFFF` - Program RAM
- `$D800-$DBE7` - Color RAM

### Simplified Architecture:

This emulator prioritizes simplicity and mobile performance over 100% accuracy:

- Basic 6502 instruction set (not all opcodes)
- Text mode only (no bitmap/sprite modes)
- No SID sound chip emulation
- Simplified keyboard matrix
- No cycle-accurate timing

## Creating Your Own Programs

You can create simple 6502 assembly programs and save them as .prg files:

### Example PRG Structure:
```
Byte 0-1: Load address (little-endian)
Byte 2+:  6502 machine code
```

### Simple Example (fill screen):
```
Load Address: $0801

A9 01        LDA #$01     ; White color
A2 00        LDX #$00     ; X = 0
9D 00 04     STA $0400,X  ; Write to screen
E8           INX          ; X++
E0 FF        CPX #$FF     ; Compare X to 255
D0 F7        BNE loop     ; Loop if not equal
4C 0B 08     JMP $080B    ; Loop forever
```

## Browser Compatibility

Works best in:
- Chrome/Chromium (Android, iOS, Desktop)
- Safari (iOS, macOS)
- Firefox (Android, Desktop)
- Edge (Desktop)

Requires JavaScript enabled.

## License

This is a simplified educational emulator. Original Commodore 64 is © Commodore International.

## Notes

- This is a simplified emulator for learning and basic game playing
- Some complex games may not work perfectly
- No save state functionality (yet)
- Audio is not implemented

Enjoy your pocket C64! 🕹️
