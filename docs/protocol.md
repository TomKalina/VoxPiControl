# VOX Valvetronix X MIDI Protocol (Draft)

This document summarizes the VOX Valvetronix X MIDI implementation for VT20X/VT40X/VT100X. It is based on the official PDF and automated extraction. Some sections remain incomplete and need manual verification against the PDF tables.

**Primary source:**
- https://voxamps.com/wp-content/uploads/2019/07/VTX_Midi_Implementation.pdf

## SysEx Frame Format

```
F0 42 30 00 01 34 ff (dd) F7
```

**Fields**
- `F0` SysEx start
- `42` KORG manufacturer ID
- `30` Format ID (global channel 0)
- `00 01 34` VTX model ID
- `ff` Function code (see below)
- `(dd)` Data (variable length)
- `F7` SysEx end

## Function Codes

| Hex | Description | Direction |
| --- | --- | --- |
| 0x10 | Current Program Data Dump Request | Rx |
| 0x11 | Program Write Request | Rx |
| 0x12 | Mode Request | Rx |
| 0x1C | Program Data Dump Request | Rx |
| 0x26 | Data Set Request | Rx/Tx |
| 0x31 | Custom Amp/FX Data Dump Request | Rx |
| 0x40 | Current Program Data Dump | Rx/Tx |
| 0x41 | Parameter Change | Rx/Tx |
| 0x42 | Mode Data | Tx |
| 0x4C | Program Data Dump | Rx/Tx |
| 0x4E | Mode Change | Rx |
| 0x65 | Custom Amp/FX Data Dump | Rx/Tx |

## Parameter Change (0x41)

```
F0 42 30 00 01 34 41 [PP] [SS] [LL] [MM] F7
```

- `PP`: Parameter ID (7-bit)
- `SS`: Sub ID (7-bit)
- `LL`: Value LSB (bits 0-6)
- `MM`: Value MSB (bits 7-13)

## Device Inquiry

**Request**
```
F0 7E 0g 06 01 F7
```

**Reply (VTX)**
```
F0 7E 0g 06 02 42 16 01 00 00 00 34 00 00 00 00 00 F7
```

## Program Parameter Map (Partial)

> Extracted automatically; verify against PDF Table 1.

| Parameter | ID (hex) | Sub ID (hex) | Range |
| --- | --- | --- | --- |
| Noise reduction sensitivity | 0x01 | 0x00 | 0.0–10.0 |
| Effect status (Pedal1/Pedal2/Reverb) | 0x02 | 0x01/0x02/0x04 | 0/1 |
| Amp model | 0x03 | 0x00 | 0x00–0x13 |
| Gain | 0x04 | 0x00 | 0.0–10.0 |
| Treble | 0x05 | 0x00 | 0–100 |
| Middle | 0x06 | 0x00 | 0–100 |
| Bass | 0x07 | 0x00 | 0–100 |
| Volume | 0x08 | 0x00 | 0–100 |
| Presence/Tone | 0x09 | 0x00 | 0–100 |
| Resonance | 0x0A | 0x00 | 0–100 |
| Bright cap | 0x0B | 0x00 | Off/On |
| Low cut | 0x0C | 0x00 | Off/On |
| Mid boost | 0x0D | 0x00 | Off/On |
| Bias shift | 0x0E | 0x00 | Off/On |
| Class A/AB | 0x0F | 0x00 | A/AB |

## Amp Model Table (Partial)

> Extracted automatically; verify against PDF Table 1-A.

| Value (hex) | Model |
| --- | --- |
| 0x00 | Deluxe CL Vibrato |
| 0x01 | Deluxe CL Normal |
| 0x02 | Tweed 4x10 Bright |
| 0x03 | Tweed 4x10 Normal |
| 0x04 | Boutique CL |
| 0x05 | Boutique OD |
| 0x06 | VOX AC30 |
| 0x07 | VOX AC30TB |
| 0x08 | Brit 1959 Treble |
| 0x09 | Brit 1959 Normal |
| 0x0A | Brit 800 |
| 0x0B | Brit VM |
| 0x0C | SL-OD |
| 0x0D | Double Rec |
| 0x0E | Cali Elation |
| 0x0F | Erupt III Ch2 |
| 0x10 | Erupt III Ch3 |
| 0x11 | Boutique Metal |
| 0x12 | Brit OR MKII |
| 0x13 | Original CL |

## Effect Blocks (Incomplete)

> The PDF contains tables for Pedal 1/2 and Reverb parameters that need manual extraction.

- Pedal 1: COMP, CHORUS, OVERDRIVE, DISTORTION
- Pedal 2: FLANGER, PHASER, TREMOLO, DELAY
- Reverb: ROOM, SPRING, HALL, PLATE

## CC/PC Mapping (Not Fully Documented)

The official PDF does not clearly list a complete CC/PC table in extracted text. If you have the table page, provide a screenshot and I will populate this section.

## TODO (Needs PDF Table Extraction)

- Table 1-1: Pedal 1 parameters per effect
- Table 1-2: Pedal 2 parameters per effect
- Table 1-3: Reverb parameters
- Table 2: Program data dump layout
- Complete CC/PC mapping table (if present in PDF)
