#!/usr/bin/env node

// Simple script to create a demo .prg file for testing the C64 emulator

const fs = require('fs');

// Create a simple color cycling demo
function createColorDemo() {
    const program = [
        // Load address: $0801
        0x01, 0x08,

        // Program starts here ($0801)
        0xA2, 0x00,       // LDX #$00 - Start at position 0

        // Loop: Fill screen with incrementing values
        0xA9, 0x01,       // LDA #$01 - Start with white
        0x9D, 0x00, 0x04, // STA $0400,X - Write to screen
        0x9D, 0x00, 0x05, // STA $0500,X - Write to screen
        0x9D, 0x00, 0x06, // STA $0600,X - Write to screen
        0x9D, 0x00, 0x07, // STA $0700,X - Write to screen
        0xE8,             // INX - Increment X
        0xD0, 0xF1,       // BNE loop - Loop while X != 0

        // Loop forever
        0x4C, 0x04, 0x08  // JMP $0804 - Jump back to start
    ];

    return Buffer.from(program);
}

// Create a pattern demo
function createPatternDemo() {
    const program = [
        // Load address: $0801
        0x01, 0x08,

        // Draw checkerboard pattern
        0xA2, 0x00,       // LDX #$00
        0xA9, 0x2A,       // LDA #$2A (*character)

        // Fill screen loop
        0x9D, 0x00, 0x04, // STA $0400,X
        0xE8,             // INX
        0xE8,             // INX (skip one)
        0xE0, 0xE8,       // CPX #$E8 (1000 bytes = $3E8, but we use less)
        0xD0, 0xF7,       // BNE loop

        // Infinite loop
        0x4C, 0x13, 0x08  // JMP $0813
    ];

    return Buffer.from(program);
}

// Create "HELLO WORLD" demo
function createHelloWorldDemo() {
    const program = [
        // Load address: $0801
        0x01, 0x08,

        // Write "HELLO WORLD" to screen
        // H=8, E=5, L=12, O=15, W=23, R=18, D=4

        0xA9, 0x08,       // LDA #$08 (H)
        0x8D, 0x00, 0x04, // STA $0400

        0xA9, 0x05,       // LDA #$05 (E)
        0x8D, 0x01, 0x04, // STA $0401

        0xA9, 0x0C,       // LDA #$0C (L)
        0x8D, 0x02, 0x04, // STA $0402
        0x8D, 0x03, 0x04, // STA $0403

        0xA9, 0x0F,       // LDA #$0F (O)
        0x8D, 0x04, 0x04, // STA $0404

        0xA9, 0x20,       // LDA #$20 (space)
        0x8D, 0x05, 0x04, // STA $0405

        0xA9, 0x17,       // LDA #$17 (W)
        0x8D, 0x06, 0x04, // STA $0406

        0xA9, 0x0F,       // LDA #$0F (O)
        0x8D, 0x07, 0x04, // STA $0407

        0xA9, 0x12,       // LDA #$12 (R)
        0x8D, 0x08, 0x04, // STA $0408

        0xA9, 0x0C,       // LDA #$0C (L)
        0x8D, 0x09, 0x04, // STA $0409

        0xA9, 0x04,       // LDA #$04 (D)
        0x8D, 0x0A, 0x04, // STA $040A

        // Infinite loop
        0x4C, 0x47, 0x08  // JMP $0847
    ];

    return Buffer.from(program);
}

// Write demo files
fs.writeFileSync('demo-colors.prg', createColorDemo());
fs.writeFileSync('demo-pattern.prg', createPatternDemo());
fs.writeFileSync('demo-hello.prg', createHelloWorldDemo());

console.log('Created demo .prg files:');
console.log('  - demo-colors.prg');
console.log('  - demo-pattern.prg');
console.log('  - demo-hello.prg');
console.log('\nLoad these in the emulator to test!');
