class Intel8080CPU {
    registers = new Uint8Array(7);
}

class MemoryBus {
    constructor(ROM_Data) {
        this.ROM = new Uint8Array(0x2000);
        this.RAM = new Uint8Array(0x400);
        this.V_RAM = new Uint8Array(0x1C00);
    }
}

class IOHandler {

}


