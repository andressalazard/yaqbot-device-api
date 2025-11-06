const rpio = require("rpio") as any;
rpio.init({mapping: "physical"})

export function setOutput(pin: number){
    rpio.open(pin, rpio.OUTPUT, rpio.LOW);
    console.log(`Pin ${pin} configurado como salida.`);
}

export function writePin(pin:number, value: 'HIGH' | 'LOW'){
    const state = value === 'HIGH'? rpio.HIGH: rpio.LOW;
    rpio.write(pin, state);
    console.log(`Pin ${pin} => ${value}`);
}

export function togglePin(pin:number){
    const current = rpio.read(pin);
    const next = current ? rpio.LOW : rpio.HIGH;
    rpio.write(pin, next);
    console.log(`Pin ${pin} alternado a ${next === rpio.HIGH?"HIGH":"LOW"}`);
    return next === rpio.HIGH ? "HIGH": "LOW"
}


export function initPin(pin:number){
    setOutput(pin);
    writePin(pin,"LOW");
    togglePin(pin);
}
