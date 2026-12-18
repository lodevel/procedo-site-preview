# Test Procedures Summary

## 1. Input voltage check

**Requirement:** PWR-01

Check the input voltage on the AX-2210 board.

### Equipment

- PSU1 (psu) — CH1: max 28.0 V
- DMM1 (dmm)

### Steps

1. Set PSU1, channel 1, to 28 V.
2. Switch on the output of PSU1, channel 1.
3. Measure the DC voltage at VIN with DMM1.
4. Switch off the output of PSU1, channel 1.

### Success Conditions

- The input voltage must be between 27.5 V and 28.5 V.
