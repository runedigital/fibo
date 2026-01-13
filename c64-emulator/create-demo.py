#!/usr/bin/env python3
"""
Simple script to create demo .prg files for testing the C64 emulator
"""

def create_color_demo():
    """Create a simple color cycling demo"""
    program = bytes([
        # Load address: $0801
        0x01, 0x08,

        # Program starts here ($0801)
        0xA2, 0x00,       # LDX #$00 - Start at position 0

        # Loop: Fill screen with values
        0xA9, 0x01,       # LDA #$01 - Start with white
        0x9D, 0x00, 0x04, # STA $0400,X - Write to screen
        0x9D, 0x00, 0x05, # STA $0500,X - Write to screen
        0x9D, 0x00, 0x06, # STA $0600,X - Write to screen
        0x9D, 0x00, 0x07, # STA $0700,X - Write to screen
        0xE8,             # INX - Increment X
        0xD0, 0xF1,       # BNE loop - Loop while X != 0

        # Loop forever
        0x4C, 0x04, 0x08  # JMP $0804 - Jump back to start
    ])
    return program

def create_pattern_demo():
    """Create a pattern demo"""
    program = bytes([
        # Load address: $0801
        0x01, 0x08,

        # Draw checkerboard pattern
        0xA2, 0x00,       # LDX #$00
        0xA9, 0x2A,       # LDA #$2A (*character)

        # Fill screen loop
        0x9D, 0x00, 0x04, # STA $0400,X
        0xE8,             # INX
        0xE8,             # INX (skip one)
        0xE0, 0xE8,       # CPX #$E8
        0xD0, 0xF7,       # BNE loop

        # Infinite loop
        0x4C, 0x13, 0x08  # JMP $0813
    ])
    return program

def create_hello_world_demo():
    """Create a 'HELLO WORLD' demo"""
    program = bytes([
        # Load address: $0801
        0x01, 0x08,

        # Write "HELLO WORLD" to screen using PETSCII codes
        0xA9, 0x48,       # LDA #$48 (H)
        0x8D, 0x00, 0x04, # STA $0400

        0xA9, 0x45,       # LDA #$45 (E)
        0x8D, 0x01, 0x04, # STA $0401

        0xA9, 0x4C,       # LDA #$4C (L)
        0x8D, 0x02, 0x04, # STA $0402
        0x8D, 0x03, 0x04, # STA $0403

        0xA9, 0x4F,       # LDA #$4F (O)
        0x8D, 0x04, 0x04, # STA $0404

        0xA9, 0x20,       # LDA #$20 (space)
        0x8D, 0x05, 0x04, # STA $0405

        0xA9, 0x57,       # LDA #$57 (W)
        0x8D, 0x06, 0x04, # STA $0406

        0xA9, 0x4F,       # LDA #$4F (O)
        0x8D, 0x07, 0x04, # STA $0407

        0xA9, 0x52,       # LDA #$52 (R)
        0x8D, 0x08, 0x04, # STA $0408

        0xA9, 0x4C,       # LDA #$4C (L)
        0x8D, 0x09, 0x04, # STA $0409

        0xA9, 0x44,       # LDA #$44 (D)
        0x8D, 0x0A, 0x04, # STA $040A

        # Infinite loop
        0x4C, 0x47, 0x08  # JMP $0847
    ])
    return program

def main():
    # Write demo files
    with open('demo-colors.prg', 'wb') as f:
        f.write(create_color_demo())

    with open('demo-pattern.prg', 'wb') as f:
        f.write(create_pattern_demo())

    with open('demo-hello.prg', 'wb') as f:
        f.write(create_hello_world_demo())

    print('Created demo .prg files:')
    print('  - demo-colors.prg')
    print('  - demo-pattern.prg')
    print('  - demo-hello.prg')
    print('\nLoad these in the emulator to test!')

if __name__ == '__main__':
    main()
