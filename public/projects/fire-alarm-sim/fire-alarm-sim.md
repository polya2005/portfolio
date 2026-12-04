# Fire Alarm Simulator

## Introduction

Remember that frustration of someone setting off the fire alarm at 1 AM during the finals week? Double the frustration and give it to the next person! I designed and built a fire alarm simulator which imitates the sound of a fire alarm with just a press of a button.

### Okay, but...

> Why don't you just play the sound from YouTube or something?

Well, I _can_ do that, but everthing is way cooler when it exists in the physical world. I also wanted some fun making hardware.

> Sure, but at least you're using a microcontroller, right?

Nope! Despite my passion in embedded systems and firmware, I wanted to make this project without writing a single line of code, just for extra challenge.

## Circuit Design

To imitate the sound of a fire alarm, I needed to generate a square wave with a frequency of 520 Hz and a duty cycle of 50%, and play it for 0.5 seconds, pause for 0.5 seconds, repeat two more times, and then pause for 1 second before repeating the whole cycle. This is not trivial to do in the analog world, so I broke it down into four parts:

- Generating a 520 Hz square wave with a duty cycle of 50%
- Generating a 1 Hz square wave with a duty cycle of 50%
- Generating a square wave that is low for every fourth high pulse of the 1Hz square wave. This is for the pause.
- Combining all these signals to drive a speaker

In all the schematics, `+BATT` represents the positive terminal of the battery, `-BATT` represents the negative terminal, and `GND` represents the ground, like this:
![Power connection](/projects/fire-alarm-sim/schematic-power.png)
Where each of `BT1` and `BT2` consists of two AA batteries in series, providing the voltage rails of +3V and -3V.

Now, let's get into the details of each part.

### Generating a 520 Hz Square Wave

The first thought that comes to everyone's mind is to use a 555 timer in astable mode. However, I would need to use one chip _per frequency_. Since I would also need a 1 Hz square wave as well, I decided to use an op-amp relaxation oscillator instead as the LM358 op-amp I used came in a dual package. (Don't worry, 555-timer lovers. The legendary IC will make an appearance later in the project.) Here is the circuit I used to generate a 520 Hz square wave:

![520 Hz square wave generator](/projects/fire-alarm-sim/schematic-520hz.png)

The circuit is a simple relaxation oscillator. The op-amp is configured as a comparator with hysteresis, and the capacitor charges and discharges through the resistor network, creating a square wave output. The frequency can be calculated using the formula:

$$f=\\frac{1}{2R_1C_1\\ln3}$$

This works as long as $R_2=R_3$. As shown in the schematic, I used $R_1=1.3k\\Omega$, $R_2=R_3=100k\\Omega$, and $C_1=0.68\\mu F$, which gives a frequency of about 515 Hz. Close enough for my purposes.

### Generating a 1 Hz Square Wave

This is basically the same circuit as the 520 Hz square wave generator, but with different component values. I am including the schematic here for completeness:

![1 Hz square wave generator](/projects/fire-alarm-sim/schematic-1hz.png)

Here, I used $R_4=68k\\Omega$, $R_5=R_6=100k\\Omega$, and $C_2=6.8\\mu F$, which gives a frequency of about 0.98 Hz. Again, close enough for my purposes.

### Generating a Square Wave for the Pause

This is a little more tricky because of the synchronization requirement. This is also where the 555 timer comes in. Behold the schematic:

![Pause generator](/projects/fire-alarm-sim/schematic-555.png)

The `TRIG` pin of the 555 timer is connected to the output of the 1 Hz square wave generator. The 555 timer is configured in monostable mode, which means that it will generate a single pulse when triggered. The pulse width can be calculated using the formula:

$$T = 1.1R_7C_4$$

The pulse width is determined by the values of $R_7$ and $C_4$. In this case, I used $R_7=30k\\Omega$ and $C_4=100\\mu F$, which gives a pulse width of about 3.3 seconds.

When the `TRIG` pin is pulled low by the 1Hz square wave, the 555 timer will generate a high pulse for 3.3 seconds. After that, the output will go low again until the next trigger, which is exactly 4 pulses after the first one. This creates a square wave that is low for every fourth high pulse of the 1Hz square wave, which is exactly what I needed for the pause.

### Putting It All Together

Now that I have all the needed signals, I can combine them to drive a speaker. Actually, _two_ speakers, because two is better than one, and also because I had enough power for two. The schematic for this part is shown below:

![Amplifier and control circuit](/projects/fire-alarm-sim/schematic-amp-ctrl.png)

The NPN transistors `Q2` and `Q3` essentially act as an AND gate, allowing the 520 Hz square wave to pass through only when the 1 Hz square wave is high and the pause signal is high. The output of the transistors is then fed into a simple class A amplifier made with `Q1`, which drives the speakers.

## Circuit Board

After designing the circuit and simulating it in LTSpice, I designed a circuit board using KiCAD. Here is the final design:

![Circuit board](/projects/fire-alarm-sim/board-layout.png)

Before you freak out, do you notice how I said "circuit board" and not "PCB"? That's because I milled the board out of a piece of one-sided copper-clad board using a desktop CNC mill courtesy of the [Metropolis Makerspace](https://make.mit.edu) at MIT. This means that the traces are super thick and all on one side of the board. All SMD components are on the top side of the board, and all THT components are on the bottom side. This prevents confusion when soldering the components onto the board. Lastly, I added 4 mounting holes to the corners of the board so that I can mount it in some kind of enclosure.

To assemble the board, I first soldered all the SMD components onto the board. Then, I flipped the board over and soldered all the THT components and a jumper wire (for the ±3V rail) onto the bottom side of the board ...

OK, that's a lie. Kind of. I did not solder the +3V rail directly onto the board. Instead, I added a pushbutton in series so that the alarm will only sound when the button is pressed and held. Apart from that, I was telling the truth.

## Enclosure

The enclosure is a simple 3D-printed box with a lid. It is designed to be printed without supports. I printed everything in red PLA to match the color of a fire alarm. Here is how to assemble the enclosure and how it looks like:

[Assembly](https://www.youtube.com/embed/36gt7dsQ0Ck)

## Results

After assembly, the entire thing looks like this:
![Front view](/projects/fire-alarm-sim/result_front.jpeg)
![Front view](/projects/fire-alarm-sim/result_back.jpeg)

And below is a short demo video:
[Demo](https://www.youtube.com/embed/mJM2kxXLyaQ)

As you can see, it seems to be acting up: I only got 2 beeps and a short pause.
A possible explanation is that the capacitor value drifts as the temperature changes or is just inaccurate from the start.
I guess this is why most people use microcontroller for these kind of things.

## Fun Fact

Since you have reached the end of this writeup, I will tell you a fun fact: 5 is pronounced /ha/ in Thai, so 555 means laughing to us instead of an IC.
