const DTCMAP = {
  "5D8C": ["A1000"],
  "5D8E": ["A4000"],
  "5D8F": ["A8000", "F0001", "F0002", "F0004", "F0008", "F0010", "F0020", "F0040", "F0080", "F0100", "F0200", "F0400", "F0800", "F1000", "F2000"],
  "5D90": ["20001"],
  "5D91": ["20002"],
  "5D92": ["20020"],
  "5D93": ["20008"],
  "5D94": ["20010"],
  "5D95": ["20004"],
  "5D96": ["20040"],
  "5D97": ["80020", "80040", "90400", "90800", "F4000", "F8000"],
  "5D99": ["A0200", "A0400"],
  "5D9A": ["1C0001", "1C0002", "1C0004", "1C0100", "1C0200", "1C0400"],
  "5D9B": ["1C0040", "1C0800", "1C1000"],
  "5D9C": ["1C0020"],
  "5D9D": ["1C0080"],
  "5D9E": ["1C0008"],
  "5D9F": ["1C4000"],
  "5DA0": ["30001"],
  "5DA1": ["30002"],
  "5DA2": ["30020"],
  "5DA3": ["30008"],
  "5DA4": ["30010"],
  "5DA5": ["30004"],
  "5DA6": ["30040"],
  "5DAA": ["1D0001", "1D0002", "1D0004", "1D0100", "1D0200", "1D0400"],
  "5DAB": ["1D0040", "1D0800", "1D1000"],
  "5DAC": ["1D0020"],
  "5DAD": ["1D0080"],
  "5DAE": ["1D0008"],
  "5DAF": ["1D4000"],
  "5DB0": ["40001"],
  "5DB1": ["40002"],
  "5DB2": ["40020"],
  "5DB3": ["40008"],
  "5DB4": ["40010"],
  "5DB5": ["40004"],
  "5DB6": ["40040"],
  "5DBA": ["1E0001", "1E0002", "1E0004", "1E0100", "1E0200", "1E0400"],
  "5DBB": ["1E0040", "1E0800", "1E1000"],
  "5DBC": ["1E0020"],
  "5DBD": ["1E0080"],
  "5DBE": ["1E0008"],
  "5DBF": ["1E4000"],
  "5DC0": ["50001"],
  "5DC1": ["50002"],
  "5DC2": ["50020"],
  "5DC3": ["50008"],
  "5DC4": ["50010"],
  "5DC5": ["50004"],
  "5DC6": ["50040"],
  "5DCA": ["1F0001", "1F0002", "1F0004", "1F0100", "1F0200", "1F0400"],
  "5DCB": ["1F0040", "1F0800", "1F1000"],
  "5DCC": ["1F0020"],
  "5DCD": ["1F0080"],
  "5DCE": ["1F0008"],
  "5DCF": ["1F4000"],
  "5DD0": ["88000"],
  "5DD1": ["84000"],
  "5DD2": ["150004"],
  "5DD3": ["150100", "150200", "150400", "150800", "151000", "152000", "154000"],
  "5DF0": ["60100", "60200", "60400"],
  "5DF1": ["60800"],
  "5DF2": ["10002", "10004", "10008", "10010", "10020", "10100", "A0001", "A0100"],
  "5DF4": ["80001", "A0080"],
  "5DF5": ["10001", "10080", "10200", "10400", "10800", "11000", "14000", "60001", "60002", "60004", "60008", "60010", "60020", "70001", "70002", "70004", "70008", "70010", "70020", "70040", "70080", "70100", "70200", "70400", "70800", "71000", "72000", "74000", "78000", "80004", "150080"],
  "5DF7": ["80002"],
  "5DFF": ["94000"],
  "5E00": ["140001"],
  "5E01": ["140002"],
  "5E02": ["140008"],
  "5E03": ["140010"],
  "5E04": ["140020"],
  "5E05": ["140040"],
  "5E06": ["140080"],
  "5E07": ["140100"],
  "5E08": ["140200"],
  "5E11": ["A0002", "A0004"],
  "5E14": ["A0008"],
  "5E15": ["A0010"],
  "5E16": ["B0004"],
  "5E18": ["B0010"],
  "5E19": ["B0040"],
  "5E1A": ["A0020"],
  "5E1E": ["A0040"],
  "5E1F": ["B0002", "120008", "120080"],
  "5E20": ["110001", "110002", "110004", "110100", "110200", "110400"],
  "5E24": ["110040", "110800", "111000"],
  "5E25": ["114000"],
  "5E26": ["80008", "80010"],
  "5E28": ["130400"],
  "5E29": ["131000"],
  "5E2D": ["B2000"],
  "5E2E": ["B4000"],
  "5E2F": ["90001", "90002"],
  "5E30": ["100100", "100200", "100400", "100800"],
  "5E32": ["101000", "102000"],
  "5E34": ["D0001", "D0002", "D0008"],
  "5E35": ["D0004"],
  "5E38": ["100001", "100002", "100004", "100008"],
  "5E3C": ["100010", "100020", "100040"],
  "5E40": ["120001", "120002", "120004", "120020", "120040"],
  "5E43": ["120010"],
  "5E4E": ["81000"],
  "5E4F": ["80800"],
  "5E52": ["B0800"],
  "5E53": ["B1000"],
  "5E54": ["C8000"],
  "5E58": ["C1000"],
  "5E59": ["C0001", "C0002", "C0004", "C0008", "C0010", "C0020", "C0040", "C0080"],
  "5E5B": ["91000"],
  "5E5C": ["92000"],
  "5E5D": ["90100", "90200"],
  "5E5E": ["90010", "90020"],
  "5E5F": ["C2000"]
};
// Fault code -> [meaning, ABS-lamp verdict (yes/no/?), effect]. See README "Faults and the ABS lamp".
const FAULTINFO = {
  "10001": ["ECU internal / hardware (bit 0)", "yes", "ABS off, ABS lamp"],
  "10002": ["ECU internal / hardware (bit 1)", "yes", "ABS off, ABS lamp"],
  "10004": ["valve-driver chip start-up failure, all valves off", "yes", "ABS off, ABS lamp"],
  "10008": ["ECU internal / hardware (bit 3)", "yes", "ABS off, ABS lamp"],
  "10010": ["ECU internal / hardware (bit 4)", "yes", "ABS off, ABS lamp"],
  "10020": ["ECU internal / hardware (bit 5)", "yes", "ABS off, ABS lamp"],
  "10080": ["ECU internal fault (direct lamp request, blink code)", "yes", "ABS lamp (direct request)"],
  "10100": ["ECU internal / hardware (bit 8)", "yes", "ABS off, ABS lamp"],
  "10200": ["ECU internal / hardware (bit 9)", "yes", "ABS off, ABS lamp"],
  "10400": ["ECU internal / hardware (bit 10)", "yes", "ABS off, ABS lamp"],
  "10800": ["ECU internal / hardware (bit 11)", "yes", "ABS off, ABS lamp"],
  "11000": ["ECU internal / hardware (bit 12)", "yes", "ABS off, ABS lamp"],
  "14000": ["NVM / EEPROM access failure", "?", "not traced"],
  "20001": ["wheel-speed sensor FL: sensor status report from the wheel-sensor ASIC (open / short / supply)", "yes", "ABS off, ABS lamp"],
  "20002": ["wheel-speed sensor FL: glitch recovery lasting too long above 20 km/h", "yes", "ABS off, ABS lamp"],
  "20004": ["wheel-speed sensor FL: sensor status report from the wheel-sensor ASIC", "yes", "ABS off, ABS lamp"],
  "20008": ["wheel-speed sensor FL: wheel below the slow-wheel / standstill limit (wheel stuck or sensor dead)", "yes", "ABS off, ABS lamp"],
  "20010": ["wheel-speed sensor FL: ABS phase on this wheel for more than 2800 frames (28 s)", "yes", "ABS off, ABS lamp"],
  "20020": ["wheel-speed sensor FL: missing tooth / irregular tooth period", "yes", "ABS off, ABS lamp"],
  "20040": ["wheel-speed sensor FL: sensor status report from the wheel-sensor ASIC", "yes", "ABS off, ABS lamp"],
  "30001": ["wheel-speed sensor FR: sensor status report from the wheel-sensor ASIC (open / short / supply)", "yes", "ABS off, ABS lamp"],
  "30002": ["wheel-speed sensor FR: glitch recovery lasting too long above 20 km/h", "yes", "ABS off, ABS lamp"],
  "30004": ["wheel-speed sensor FR: sensor status report from the wheel-sensor ASIC", "yes", "ABS off, ABS lamp"],
  "30008": ["wheel-speed sensor FR: wheel below the slow-wheel / standstill limit (wheel stuck or sensor dead)", "yes", "ABS off, ABS lamp"],
  "30010": ["wheel-speed sensor FR: ABS phase on this wheel for more than 2800 frames (28 s)", "yes", "ABS off, ABS lamp"],
  "30020": ["wheel-speed sensor FR: missing tooth / irregular tooth period", "yes", "ABS off, ABS lamp"],
  "30040": ["wheel-speed sensor FR: sensor status report from the wheel-sensor ASIC", "yes", "ABS off, ABS lamp"],
  "40001": ["wheel-speed sensor RL: sensor status report from the wheel-sensor ASIC (open / short / supply)", "yes", "ABS off, ABS lamp"],
  "40002": ["wheel-speed sensor RL: glitch recovery lasting too long above 20 km/h", "yes", "ABS off, ABS lamp"],
  "40004": ["wheel-speed sensor RL: sensor status report from the wheel-sensor ASIC", "yes", "ABS off, ABS lamp"],
  "40008": ["wheel-speed sensor RL: wheel below the slow-wheel / standstill limit (wheel stuck or sensor dead)", "yes", "ABS off, ABS lamp"],
  "40010": ["wheel-speed sensor RL: ABS phase on this wheel for more than 2800 frames (28 s)", "yes", "ABS off, ABS lamp"],
  "40020": ["wheel-speed sensor RL: missing tooth / irregular tooth period", "yes", "ABS off, ABS lamp"],
  "40040": ["wheel-speed sensor RL: sensor status report from the wheel-sensor ASIC", "yes", "ABS off, ABS lamp"],
  "50001": ["wheel-speed sensor RR: sensor status report from the wheel-sensor ASIC (open / short / supply)", "yes", "ABS off, ABS lamp"],
  "50002": ["wheel-speed sensor RR: glitch recovery lasting too long above 20 km/h", "yes", "ABS off, ABS lamp"],
  "50004": ["wheel-speed sensor RR: sensor status report from the wheel-sensor ASIC", "yes", "ABS off, ABS lamp"],
  "50008": ["wheel-speed sensor RR: wheel below the slow-wheel / standstill limit (wheel stuck or sensor dead)", "yes", "ABS off, ABS lamp"],
  "50010": ["wheel-speed sensor RR: ABS phase on this wheel for more than 2800 frames (28 s)", "yes", "ABS off, ABS lamp"],
  "50020": ["wheel-speed sensor RR: missing tooth / irregular tooth period", "yes", "ABS off, ABS lamp"],
  "50040": ["wheel-speed sensor RR: sensor status report from the wheel-sensor ASIC", "yes", "ABS off, ABS lamp"],
  "60001": ["valve relay / pump (bit 0)", "yes", "ABS off, ABS lamp"],
  "60002": ["valve relay / pump (bit 1)", "yes", "ABS off, ABS lamp"],
  "60004": ["valve relay / pump (bit 2)", "yes", "ABS off, ABS lamp"],
  "60008": ["valve relay / pump (bit 3)", "yes", "ABS off, ABS lamp"],
  "60010": ["valve relay / pump (bit 4)", "yes", "ABS off, ABS lamp"],
  "60020": ["valve relay / pump (bit 5)", "yes", "ABS off, ABS lamp"],
  "60100": ["pump motor fault (pump_fault_report)", "yes", "ABS off, ABS lamp"],
  "60200": ["pump motor fault (pump_fault_report)", "yes", "ABS off, ABS lamp"],
  "60400": ["pump motor fault (pump_fault_report)", "yes", "ABS off, ABS lamp"],
  "60800": ["valve relay / pump fault", "yes", "ABS off, ABS lamp"],
  "70001": ["valve-driver fault bit 0", "?", "not traced"],
  "70002": ["valve-driver fault bit 1", "?", "not traced"],
  "70004": ["valve-driver fault bit 2", "?", "not traced"],
  "70008": ["valve-driver fault bit 3", "?", "not traced"],
  "70010": ["valve-driver fault bit 4", "?", "not traced"],
  "70020": ["valve-driver fault bit 5", "?", "not traced"],
  "70040": ["valve-driver fault bit 6", "?", "not traced"],
  "70080": ["valve-driver fault bit 7", "?", "not traced"],
  "70100": ["valve-driver fault bit 8", "?", "not traced"],
  "70200": ["valve-driver fault bit 9", "?", "not traced"],
  "70400": ["valve-driver fault bit 10", "?", "not traced"],
  "70800": ["valve-driver fault bit 11", "?", "not traced"],
  "71000": ["valve-driver fault bit 12", "yes", "ABS off, ABS lamp"],
  "72000": ["valve-driver fault bit 13", "yes", "ABS off, ABS lamp"],
  "74000": ["valve-driver fault bit 14", "yes", "ABS off, ABS lamp"],
  "78000": ["valve-driver fault bit 15", "yes", "ABS off, ABS lamp"],
  "80001": ["hydraulic / USV (bit 0)", "?", "not traced"],
  "80002": ["hydraulic / USV (bit 1)", "?", "not traced"],
  "80004": ["hydraulic / USV (bit 2)", "?", "not traced"],
  "80008": ["hydraulic / USV (bit 3)", "?", "not traced"],
  "80010": ["hydraulic / USV (bit 4)", "?", "not traced"],
  "80020": ["hydraulic / USV (bit 5)", "?", "not traced"],
  "80040": ["hydraulic / USV (bit 6)", "?", "not traced"],
  "80800": ["hydraulic / USV (bit 11)", "?", "not traced"],
  "81000": ["hydraulic / USV (bit 12)", "?", "not traced"],
  "84000": ["hydraulic / USV (bit 14)", "?", "not traced"],
  "88000": ["USV disabled / USV learn aborted", "no", "brake TCS + ASR off (no ABS lamp)"],
  "90001": ["brake switch / fluid (bit 0)", "?", "not traced"],
  "90002": ["brake switch / fluid (bit 1)", "?", "not traced"],
  "90010": ["brake-light switch fault", "no", "pedal switch ignored by brake-TCS inhibit"],
  "90020": ["brake-light switch fault", "no", "pedal switch ignored by brake-TCS inhibit"],
  "90100": ["brake switch / fluid (bit 8)", "?", "not traced"],
  "90200": ["brake fluid level (no raiser in this firmware)", "no", "brake TCS + ASR off (no ABS lamp)"],
  "90400": ["brake switch / fluid (bit 10)", "?", "not traced"],
  "90800": ["brake switch / fluid (bit 11)", "?", "not traced"],
  "91000": ["brake switch / fluid (bit 12)", "?", "not traced"],
  "92000": ["brake switch / fluid (bit 13)", "?", "not traced"],
  "94000": ["brake switch / fluid (bit 14)", "?", "not traced"],
  "A0001": ["CAN controller / bus fault", "no", "brake TCS + ASR off (no ABS lamp)"],
  "A0002": ["CAN bus fault (suppresses the other CAN faults while set)", "no", "brake TCS + ASR off (no ABS lamp)"],
  "A0004": ["CAN controller / bus fault", "no", "brake TCS + ASR off (no ABS lamp)"],
  "A0008": ["engine CAN signals timed out (no DME on the bus)", "no", "brake TCS + ASR off (no ABS lamp)"],
  "A0010": ["CAN receive timeout (message watchdog 0x1242c)", "no", "logged (CAN)"],
  "A0020": ["engine data implausible: rpm invalid, torque 0xFF or engine-status bit set", "no", "brake TCS + ASR off (no ABS lamp)"],
  "A0040": ["steering frame 0x0C2 alive counter frozen, or sensor-cluster communication fault", "no", "yaw/ay/steering untrusted, DSC off (no ABS lamp)"],
  "A0080": ["CAN (bit 7)", "no", "logged (CAN)"],
  "A0100": ["CAN (bit 8)", "no", "logged (CAN)"],
  "A0200": ["CAN (bit 9)", "no", "logged (CAN)"],
  "A0400": ["CAN (bit 10)", "no", "logged (CAN)"],
  "A1000": ["CAN (bit 12)", "no", "logged (CAN)"],
  "A4000": ["CAN (bit 14)", "no", "logged (CAN)"],
  "A8000": ["CAN (bit 15)", "no", "logged (CAN)"],
  "B0002": ["CAN signal fault (no direct raiser found in the code)", "yes", "ABS off, ABS lamp"],
  "B0004": ["0x520 mode field = 3 without mode 2 seen (transmission message)", "yes", "ABS off, ABS lamp"],
  "B0010": ["engine message 0x280 error bit (byte 0 bit 7) set", "no", "brake TCS + ASR off (no ABS lamp)"],
  "B0040": ["gear-signal source bit on 0x440", "no", "brake TCS + ASR off (no ABS lamp)"],
  "B0800": ["CAN signal (bit 11)", "?", "not traced"],
  "B1000": ["CAN signal (bit 12)", "?", "not traced"],
  "B2000": ["CAN signal (bit 13)", "?", "not traced"],
  "B4000": ["CAN signal (bit 14)", "?", "not traced"],
  "C0001": ["coding / variant (bit 0)", "no", "brake TCS + ASR off (no ABS lamp)"],
  "C0002": ["vehicle coding out of range (row > 48 or field1 > 1); coding reset to row 0", "no", "brake TCS + ASR off (no ABS lamp)"],
  "C0004": ["coding / variant (bit 2)", "no", "brake TCS + ASR off (no ABS lamp)"],
  "C0008": ["coding / variant (bit 3)", "no", "brake TCS + ASR off (no ABS lamp)"],
  "C0010": ["coding / variant (bit 4)", "no", "brake TCS + ASR off (no ABS lamp)"],
  "C0020": ["coding / variant (bit 5)", "no", "brake TCS + ASR off (no ABS lamp)"],
  "C0040": ["vehicle coding mirror checksum wrong (EEPROM 0x0FA); coding reset to row 0", "no", "brake TCS + ASR off (no ABS lamp)"],
  "C0080": ["coding / variant (bit 7)", "no", "brake TCS + ASR off (no ABS lamp)"],
  "C1000": ["CAN scan / tester fault: any frame on 0x2C0, or 0x5DC with the flag bit set", "yes", "ABS off, ABS lamp"],
  "C2000": ["coding / variant fault", "?", "not traced"],
  "C8000": ["coding / variant (bit 15)", "no", "brake TCS + ASR off (no ABS lamp)"],
  "D0001": ["group 0xD (bit 0)", "?", "not traced"],
  "D0002": ["group 0xD (bit 1)", "?", "not traced"],
  "D0004": ["group 0xD (bit 2)", "?", "not traced"],
  "D0008": ["group 0xD (bit 3)", "?", "not traced"],
  "F0001": ["unused bit (bit 0)", "?", "not traced"],
  "F0002": ["unused bit (bit 1)", "?", "not traced"],
  "F0004": ["unused bit (bit 2)", "?", "not traced"],
  "F0008": ["unused bit (bit 3)", "?", "not traced"],
  "F0010": ["unused bit (bit 4)", "?", "not traced"],
  "F0020": ["unused bit (bit 5)", "?", "not traced"],
  "F0040": ["unused bit (bit 6)", "?", "not traced"],
  "F0080": ["unused bit (bit 7)", "?", "not traced"],
  "F0100": ["unused bit (bit 8)", "?", "not traced"],
  "F0200": ["unused bit (bit 9)", "?", "not traced"],
  "F0400": ["unused bit (bit 10)", "?", "not traced"],
  "F0800": ["unused bit (bit 11)", "?", "not traced"],
  "F1000": ["unused bit (bit 12)", "?", "not traced"],
  "F2000": ["unused bit (bit 13)", "?", "not traced"],
  "F4000": ["unused bit (bit 14)", "?", "not traced"],
  "F8000": ["unused bit (bit 15)", "?", "not traced"],
  "100001": ["group 0x10 (bit 0)", "?", "not traced"],
  "100002": ["group 0x10 (bit 1)", "?", "not traced"],
  "100004": ["group 0x10 (bit 2)", "?", "not traced"],
  "100008": ["group 0x10 (bit 3)", "?", "not traced"],
  "100010": ["group 0x10 (bit 4)", "?", "not traced"],
  "100020": ["group 0x10 (bit 5)", "?", "not traced"],
  "100040": ["group 0x10 (bit 6)", "?", "not traced"],
  "100100": ["group 0x10 (bit 8)", "?", "not traced"],
  "100200": ["group 0x10 (bit 9)", "?", "not traced"],
  "100400": ["group 0x10 (bit 10)", "?", "not traced"],
  "100800": ["group 0x10 (bit 11)", "?", "not traced"],
  "101000": ["group 0x10 (bit 12)", "?", "not traced"],
  "102000": ["group 0x10 (bit 13)", "?", "not traced"],
  "110001": ["pressure sensing / brake assist (bit 0)", "?", "not traced"],
  "110002": ["pressure sensing / brake assist (bit 1)", "?", "not traced"],
  "110004": ["brake-assist (HBA) fault", "no", "brake TCS off (no ABS lamp)"],
  "110040": ["pressure sensing / brake assist (bit 6)", "?", "not traced"],
  "110100": ["pressure sensing / brake assist (bit 8)", "?", "not traced"],
  "110200": ["pressure sensing / brake assist (bit 9)", "?", "not traced"],
  "110400": ["brake-assist (HBA) fault", "no", "brake TCS off (no ABS lamp)"],
  "110800": ["pressure sensing / brake assist (bit 11)", "?", "not traced"],
  "111000": ["pressure sensing / brake assist (bit 12)", "?", "not traced"],
  "114000": ["pressure sensing / brake assist (bit 14)", "?", "not traced"],
  "120001": ["steering offset out of range", "no", "yaw/ay/steering untrusted, DSC off (no ABS lamp)"],
  "120002": ["steering plausibility vs wheel speeds failed (verified state)", "no", "yaw/ay/steering untrusted, DSC off (no ABS lamp)"],
  "120004": ["steering plausibility vs yaw / lateral accel failed", "no", "yaw/ay/steering untrusted, DSC off (no ABS lamp)"],
  "120008": ["steering sensor never reported initialised (30 retries)", "no", "yaw/ay/steering untrusted, DSC off (no ABS lamp)"],
  "120010": ["0x0C2 checksum wrong, sensor state 3, or re-init timeout", "no", "yaw/ay/steering untrusted, DSC off (no ABS lamp)"],
  "120020": ["steering verification timeout (NVM latched, re-raised every start)", "no", "yaw/ay/steering untrusted, DSC off (no ABS lamp)"],
  "120040": ["steering verification timeout (NVM latched, re-raised every start)", "no", "yaw/ay/steering untrusted, DSC off (no ABS lamp)"],
  "120080": ["steering offset never calibrated (raised every cycle until a steering zero cal)", "no", "yaw/ay/steering untrusted, DSC off (no ABS lamp)"],
  "130400": ["group 0x13 (bit 10)", "?", "not traced"],
  "131000": ["group 0x13 (bit 12)", "?", "not traced"],
  "140001": ["group 0x14 (bit 0)", "?", "not traced"],
  "140002": ["group 0x14 (bit 1)", "?", "not traced"],
  "140008": ["group 0x14 (bit 3)", "?", "not traced"],
  "140010": ["group 0x14 (bit 4)", "?", "not traced"],
  "140020": ["group 0x14 (bit 5)", "?", "not traced"],
  "140040": ["group 0x14 (bit 6)", "?", "not traced"],
  "140080": ["group 0x14 (bit 7)", "?", "not traced"],
  "140100": ["group 0x14 (bit 8)", "?", "not traced"],
  "140200": ["group 0x14 (bit 9)", "?", "not traced"],
  "150004": ["master-pressure sensor invalid (also raised by a failed inlet-valve learn)", "yes", "ABS off, ABS lamp"],
  "150080": ["master-pressure sensor (bit 7)", "?", "not traced"],
  "150100": ["master-pressure sensor (bit 8)", "?", "not traced"],
  "150200": ["master-pressure sensor (bit 9)", "?", "not traced"],
  "150400": ["master-pressure sensor (bit 10)", "?", "not traced"],
  "150800": ["master-pressure sensor (bit 11)", "?", "not traced"],
  "151000": ["master-pressure sensor (bit 12)", "?", "not traced"],
  "152000": ["master-pressure sensor (bit 13)", "?", "not traced"],
  "154000": ["master-pressure sensor (bit 14)", "?", "not traced"],
  "1C0001": ["wheel-pressure sensor FL: signal / plausibility bit 0", "no", "sensor dropped by Z4 pressure code"],
  "1C0002": ["wheel-pressure sensor FL: signal / plausibility bit 1", "no", "sensor dropped by Z4 pressure code"],
  "1C0004": ["wheel-pressure sensor FL: signal / plausibility bit 2", "no", "sensor dropped by Z4 pressure code"],
  "1C0008": ["wheel-pressure sensor FL: signal / plausibility bit 3", "no", "sensor dropped by Z4 pressure code"],
  "1C0020": ["wheel-pressure sensor FL: signal / plausibility bit 5", "no", "sensor dropped by Z4 pressure code"],
  "1C0040": ["wheel-pressure sensor FL: signal / plausibility bit 6", "no", "sensor dropped by Z4 pressure code"],
  "1C0080": ["wheel-pressure sensor FL: signal / plausibility bit 7", "no", "sensor dropped by Z4 pressure code"],
  "1C0100": ["wheel-pressure sensor FL: signal / plausibility bit 8", "no", "sensor dropped by Z4 pressure code"],
  "1C0200": ["wheel-pressure sensor FL: signal / plausibility bit 9", "no", "sensor dropped by Z4 pressure code"],
  "1C0400": ["wheel-pressure sensor FL: signal / plausibility bit 10", "no", "sensor dropped by Z4 pressure code"],
  "1C0800": ["wheel-pressure sensor FL: signal / plausibility bit 11", "no", "sensor dropped by Z4 pressure code"],
  "1C1000": ["wheel-pressure sensor FL: signal / plausibility bit 12", "no", "sensor dropped by Z4 pressure code"],
  "1C4000": ["wheel-pressure sensor FL: signal / plausibility bit 14", "no", "sensor dropped by Z4 pressure code"],
  "1D0001": ["wheel-pressure sensor FR: signal / plausibility bit 0", "no", "sensor dropped by Z4 pressure code"],
  "1D0002": ["wheel-pressure sensor FR: signal / plausibility bit 1", "no", "sensor dropped by Z4 pressure code"],
  "1D0004": ["wheel-pressure sensor FR: signal / plausibility bit 2", "no", "sensor dropped by Z4 pressure code"],
  "1D0008": ["wheel-pressure sensor FR: signal / plausibility bit 3", "no", "sensor dropped by Z4 pressure code"],
  "1D0020": ["wheel-pressure sensor FR: signal / plausibility bit 5", "no", "sensor dropped by Z4 pressure code"],
  "1D0040": ["wheel-pressure sensor FR: signal / plausibility bit 6", "no", "sensor dropped by Z4 pressure code"],
  "1D0080": ["wheel-pressure sensor FR: signal / plausibility bit 7", "no", "sensor dropped by Z4 pressure code"],
  "1D0100": ["wheel-pressure sensor FR: signal / plausibility bit 8", "no", "sensor dropped by Z4 pressure code"],
  "1D0200": ["wheel-pressure sensor FR: signal / plausibility bit 9", "no", "sensor dropped by Z4 pressure code"],
  "1D0400": ["wheel-pressure sensor FR: signal / plausibility bit 10", "no", "sensor dropped by Z4 pressure code"],
  "1D0800": ["wheel-pressure sensor FR: signal / plausibility bit 11", "no", "sensor dropped by Z4 pressure code"],
  "1D1000": ["wheel-pressure sensor FR: signal / plausibility bit 12", "no", "sensor dropped by Z4 pressure code"],
  "1D4000": ["wheel-pressure sensor FR: signal / plausibility bit 14", "no", "sensor dropped by Z4 pressure code"],
  "1E0001": ["wheel-pressure sensor RL: signal / plausibility bit 0", "no", "sensor dropped by Z4 pressure code"],
  "1E0002": ["wheel-pressure sensor RL: signal / plausibility bit 1", "no", "sensor dropped by Z4 pressure code"],
  "1E0004": ["wheel-pressure sensor RL: signal / plausibility bit 2", "no", "sensor dropped by Z4 pressure code"],
  "1E0008": ["wheel-pressure sensor RL: signal / plausibility bit 3", "no", "sensor dropped by Z4 pressure code"],
  "1E0020": ["wheel-pressure sensor RL: signal / plausibility bit 5", "no", "sensor dropped by Z4 pressure code"],
  "1E0040": ["wheel-pressure sensor RL: signal / plausibility bit 6", "no", "sensor dropped by Z4 pressure code"],
  "1E0080": ["wheel-pressure sensor RL: signal / plausibility bit 7", "no", "sensor dropped by Z4 pressure code"],
  "1E0100": ["wheel-pressure sensor RL: signal / plausibility bit 8", "no", "sensor dropped by Z4 pressure code"],
  "1E0200": ["wheel-pressure sensor RL: signal / plausibility bit 9", "no", "sensor dropped by Z4 pressure code"],
  "1E0400": ["wheel-pressure sensor RL: signal / plausibility bit 10", "no", "sensor dropped by Z4 pressure code"],
  "1E0800": ["wheel-pressure sensor RL: signal / plausibility bit 11", "no", "sensor dropped by Z4 pressure code"],
  "1E1000": ["wheel-pressure sensor RL: signal / plausibility bit 12", "no", "sensor dropped by Z4 pressure code"],
  "1E4000": ["wheel-pressure sensor RL: signal / plausibility bit 14", "no", "sensor dropped by Z4 pressure code"],
  "1F0001": ["wheel-pressure sensor RR: signal / plausibility bit 0", "no", "sensor dropped by Z4 pressure code"],
  "1F0002": ["wheel-pressure sensor RR: signal / plausibility bit 1", "no", "sensor dropped by Z4 pressure code"],
  "1F0004": ["wheel-pressure sensor RR: signal / plausibility bit 2", "no", "sensor dropped by Z4 pressure code"],
  "1F0008": ["wheel-pressure sensor RR: signal / plausibility bit 3", "no", "sensor dropped by Z4 pressure code"],
  "1F0020": ["wheel-pressure sensor RR: signal / plausibility bit 5", "no", "sensor dropped by Z4 pressure code"],
  "1F0040": ["wheel-pressure sensor RR: signal / plausibility bit 6", "no", "sensor dropped by Z4 pressure code"],
  "1F0080": ["wheel-pressure sensor RR: signal / plausibility bit 7", "no", "sensor dropped by Z4 pressure code"],
  "1F0100": ["wheel-pressure sensor RR: signal / plausibility bit 8", "no", "sensor dropped by Z4 pressure code"],
  "1F0200": ["wheel-pressure sensor RR: signal / plausibility bit 9", "no", "sensor dropped by Z4 pressure code"],
  "1F0400": ["wheel-pressure sensor RR: signal / plausibility bit 10", "no", "sensor dropped by Z4 pressure code"],
  "1F0800": ["wheel-pressure sensor RR: signal / plausibility bit 11", "no", "sensor dropped by Z4 pressure code"],
  "1F1000": ["wheel-pressure sensor RR: signal / plausibility bit 12", "no", "sensor dropped by Z4 pressure code"],
  "1F4000": ["wheel-pressure sensor RR: signal / plausibility bit 14", "no", "sensor dropped by Z4 pressure code"]
};
// ---- $1A identification blocks ----
// Additional DTC names, shown when a DTC has no entry in the internal fault table.
const EXTRA_DTC = {
  "5DE0": "BBV FA not initialized (brake-pad thickness, front axle)",
  "5DE1": "BBV RA not initialized (brake-pad thickness, rear axle)",
  "5DE2": "critical brake-pad thickness front axle reached",
  "5DE3": "critical brake-pad thickness rear axle reached",
  "5E21": "pressure transducer 2 electrically defective or noisy",
  "5E50": "SZL serial number wrong (\"no fault\")",
  "5E51": "SZL serial number invalid (\"no fault\")",
};

// M3 (7846816A) DTC number -> text: the FORTTEXTE table of the M3 SGBD, in English (from mk60-patcher
// tools/dtc_texts_en.py). The M3 reports these BMW numbers directly; internal faults and lamp effects are not traced.
const M3_DTC_TEXT = {
  "5D8E": "Wrong sensor cluster",
  "5D8F": "Sensor cluster internal fault",
  "5D97": "Sensor cluster supply voltage out of range",
  "5D9A": "Pressure sensor FL electrical fault",
  "5D9B": "Pressure sensor FL implausible",
  "5D9C": "Pressure sensor FL front-axle plausibility",
  "5D9D": "Pressure sensor FL hydraulic leak, front axle",
  "5D9E": "Pressure sensor FL p1 gradient fault",
  "5D9F": "Pressure sensor FL plausibility fine-tuning fault",
  "5DA7": "Hydraulic leak, front or rear axle",
  "5DAA": "Pressure sensor FR electrical fault",
  "5DAB": "Pressure sensor FR implausible",
  "5DAC": "Pressure sensor FR front-axle plausibility",
  "5DAD": "Pressure sensor FR hydraulic leak, front axle",
  "5DAE": "Pressure sensor FR p1 gradient fault",
  "5DAF": "Pressure sensor FR plausibility fine-tuning fault",
  "5DBA": "Pressure sensor RL electrical fault",
  "5DBB": "Pressure sensor RL implausible",
  "5DBC": "Pressure sensor RL rear-axle plausibility",
  "5DBD": "Pressure sensor RL hydraulic leak, rear axle",
  "5DBE": "Pressure sensor RL p1 gradient fault",
  "5DBF": "Pressure sensor RL plausibility fine-tuning fault",
  "5DCA": "Pressure sensor RR electrical fault",
  "5DCB": "Pressure sensor RR implausible",
  "5DCC": "Pressure sensor RR rear-axle plausibility",
  "5DCD": "Pressure sensor RR hydraulic leak, rear axle",
  "5DCE": "Pressure sensor RR p1 gradient fault",
  "5DCF": "Pressure sensor RR plausibility fine-tuning fault",
  "5DD0": "Valve calibration data missing",
  "5DD1": "RPA EEPROM checksum error",
  "5DD2": "Inlet valve calibration data missing",
  "5DD3": "ECU internal: operating system (OSEC) detected an internal fault",
  "5D90": "Wheel speed sensor FL electrical fault",
  "5D91": "Wheel speed sensor FL extrapolation",
  "5D92": "Wheel speed sensor FL tone ring periodic monitoring",
  "5D93": "Wheel speed sensor FL drive-off detection, speed comparison",
  "5D94": "Wheel speed sensor FL long-term monitoring",
  "5D95": "Wheel speed sensor FL double tone-ring frequency check",
  "5D96": "Rotation direction detection FL",
  "5DA0": "Wheel speed sensor FR electrical fault",
  "5DA1": "Wheel speed sensor FR extrapolation",
  "5DA2": "Wheel speed sensor FR tone ring periodic monitoring",
  "5DA3": "Wheel speed sensor FR drive-off detection, speed comparison",
  "5DA4": "Wheel speed sensor FR long-term monitoring",
  "5DA5": "Wheel speed sensor FR double tone-ring frequency check",
  "5DA6": "Rotation direction detection FR",
  "5DB0": "Wheel speed sensor RL electrical fault",
  "5DB1": "Wheel speed sensor RL extrapolation",
  "5DB2": "Wheel speed sensor RL tone ring periodic monitoring",
  "5DB3": "Wheel speed sensor RL drive-off detection, speed comparison",
  "5DB4": "Wheel speed sensor RL long-term monitoring",
  "5DB5": "Wheel speed sensor RL double tone-ring frequency check",
  "5DB6": "Rotation direction detection RL",
  "5DC0": "Wheel speed sensor RR electrical fault",
  "5DC1": "Wheel speed sensor RR extrapolation",
  "5DC2": "Wheel speed sensor RR tone ring periodic monitoring",
  "5DC3": "Wheel speed sensor RR drive-off detection, speed comparison",
  "5DC4": "Wheel speed sensor RR long-term monitoring",
  "5DC5": "Wheel speed sensor RR double tone-ring frequency check",
  "5DC6": "Rotation direction detection RR",
  "5DF0": "Pump motor faulty",
  "5DF1": "Pump motor connector faulty",
  "5DF2": "Valve / ECU hardware fault, ROM/RAM check fault",
  "5DF4": "Supply voltage below 9 V",
  "5DF5": "Control unit internal fault",
  "5DF7": "Supply voltage above 18 V",
  "5DFF": "Pump motor maximum speed exceeded",
  "5E00": "End-of-line test active",
  "5E01": "End-of-line test timeout",
  "5E02": "End-of-line test: yaw rate sensor adjustment fault",
  "5E03": "End-of-line test: yaw rate sensor fault",
  "5E04": "End-of-line test: lateral acceleration sensor fault",
  "5E05": "End-of-line test: lateral acceleration and yaw rate swapped",
  "5E06": "End-of-line test: yaw rate sensor mounted wrongly",
  "5E07": "End-of-line test: lateral acceleration sensor mounted wrongly",
  "5E08": "End-of-line test: steering angle sensor fault",
  "5E09": "End-of-line test: brake light switch fault",
  "F14A": "End-of-line test: brake light switch fault",
  "5E18": "CAN DME/DDE message implausible",
  "5E19": "CAN DME/DDE: engine torque cannot be set",
  "5E1A": "CAN DME/DDE signal fault",
  "5E1B": "CAN DME/DDE engine torque signal fault",
  "5E1C": "PT-CAN HSA signal fault",
  "5E1D": "PT-CAN VIN invalid",
  "5E1F": "PT-CAN VIN wrong / ECU not initialised",
  "5E3F": "F-CAN SZL coding fault",
  "D347": "PT-CAN bus off",
  "D34B": "F-CAN bus off",
  "D354": "PT-CAN DME/DDE_1 torque 1 message 168 missing",
  "D355": "PT-CAN DME/DDE_2 torque 2 message 169 missing",
  "D356": "PT-CAN DME/DDE_3 torque 3 message 170 missing",
  "D357": "PT-CAN gearbox 1 data message 186 missing",
  "D358": "PT-CAN instrument cluster_1 outside temperature / relative time message 784 missing",
  "D359": "PT-CAN instrument cluster_2 mileage message 816 missing",
  "D35A": "PT-CAN gateway_1 terminal status message 304 missing",
  "D35B": "PT-CAN LDM fault: message 213, brake wheel-torque request (ID 0xD5)",
  "D35C": "PT-CAN ACC_2",
  "D35D": "PT-CAN ACC long-term timeout, message 419 missing",
  "D360": "PT-CAN Motronic_4 plausibility",
  "D361": "PT-CAN VIN timeout, message 896 missing",
  "D362": "PT-CAN Motronic_5",
  "D363": "PT-CAN instrument cluster_3",
  "D364": "PT-CAN operator key speed",
  "D370": "F-CAN sensor cluster_1 message 205 missing",
  "D371": "F-CAN sensor cluster_2 message 209 missing",
  "D372": "F-CAN sensor cluster_3 message 212 missing",
  "D373": "F-CAN steering angle sensor (top) message 200 or 201 missing",
  "D374": "F-CAN steering angle sensor (raw) message 195 missing",
  "D375": "F-CAN AFS: AFS-DSC exchange message 118 missing",
  "D376": "F-CAN AFS message 11F missing",
  "D377": "PT-CAN timeout: message 740 (trailer status) missing",
  "D378": "PT-CAN timeout: message 944 (reverse gear status) missing",
  "5E50": "F-CAN SZL serial number wrong",
  "5E51": "F-CAN SZL serial number invalid",
  "5E52": "AFS actuator signal implausible",
  "5E53": "Yaw control (GMK) blocked by AFS",
  "5E54": "Yaw control (GMK) blocked by continuous yaw control",
  "C987": "F-CAN SZL no messages, bus off",
  "C994": "F-CAN SZL wheel speed: communication with DSC timed out",
  "C995": "F-CAN SZL wheel speed plausibility: wheel speed above 300 km/h",
  "C996": "F-CAN SZL wheel speed plausibility: wheel speed below 300 km/h",
  "C997": "F-CAN SZL wheel tolerance: communication with DSC timed out",
  "C998": "F-CAN SZL wheel tolerance plausibility: below -5%",
  "C99A": "F-CAN SZL wheel tolerance plausibility: above 5%",
  "C99B": "F-CAN SZL sync: no communication with DSC, timeout",
  "C99C": "F-CAN SZL terminal status: no communication with DSC, timeout",
  "5E20": "Pressure sensor 1 electrical fault",
  "5E24": "Pressure sensor 1 implausible",
  "5E25": "Pressure sensor 1 implausible, fine-tuning fault",
  "5E26": "Sensor supply voltage",
  "5E28": "LDM fault: accelerator monitoring, brake request implausible against the accelerator pedal",
  "5E29": "LDM fault: enable monitoring, brake request without enable",
  "5E2A": "Over-braking detected during a DCC deceleration",
  "5E2B": "Under-braking detected during a DCC deceleration",
  "5E2C": "Hydraulic leak, front axle",
  "5E2D": "DSC differential pressure monitoring: front/rear permitted difference exceeded",
  "5E2E": "Reverse gear switch plausibility",
  "5E2F": "Temperature sensor",
  "5E30": "Lateral acceleration sensor signal out of range or electrical fault",
  "5E31": "Lateral acceleration sensor offset fault",
  "5E32": "Lateral acceleration sensor implausible",
  "5E33": "Lateral acceleration sensor offset fault",
  "5E34": "Longitudinal acceleration sensor signal out of range or electrical fault",
  "5E35": "Longitudinal acceleration sensor implausible",
  "5E36": "Longitudinal acceleration sensor offset fault",
  "5E37": "Longitudinal acceleration sensor self-test fault",
  "5E38": "Yaw rate sensor signal out of range or electrical fault",
  "5E39": "Yaw rate sensor offset fault",
  "5E3A": "Yaw rate sensor offset fault at standstill",
  "5E3B": "Yaw rate sensor offset fault (C-bit)",
  "5E3C": "Yaw rate sensor implausible",
  "5E3D": "Lateral acceleration sensor self-test fault",
  "5E40": "Steering angle sensor signal implausible, offset",
  "5E43": "Steering angle sensor internal fault",
  "5E46": "Steering angle sensor signal offset fault",
  "5E47": "Steering angle sensor terminal status fault",
  "5E48": "Steering angle sensor signal tolerance check fault",
  "5E49": "Steering angle sensor initialisation fault",
  "5E4E": "DSC sensor offset check",
  "5E4F": "DSC continuous control",
  "5E58": "DSC unit in the wrong vehicle",
  "5E59": "Coding fault",
  "5E5B": "DSC button pressed longer than 10 s, or button fault",
  "5E5C": "RPA button fault",
  "5E5D": "Brake fluid level low / switch faulty",
  "5E5E": "Brake light switch fault, plausibility fault",
  "5E60": "PT-CAN Engine4 signal fault",
  "5E61": "PT-CAN Engine5 signal fault",
  "5E62": "PT-CAN Gear1 signal fault",
  "5E63": "PT-CAN instrument cluster 3 signal fault",
  "5E64": "PT-CAN instrument cluster 3 plausibility fault 1",
  "5E65": "PT-CAN instrument cluster 3 plausibility fault 2",
  "5E66": "F-CAN Engine4 signal fault",
  "5E67": "PT-CAN DCC signal fault 1",
  "5E68": "PT-CAN DCC signal fault 2",
  "5DE0": "Brake pad wear, front axle: not or wrongly initialised",
  "5DE1": "Brake pad wear, rear axle: not or wrongly initialised",
  "5DE2": "Brake pad wear, front axle: critical pad thickness reached",
  "5DE3": "Brake pad wear, rear axle: critical pad thickness reached",
  "94B0": "F-CAN SZL steering angle sensor: synchronisation with sub-processor impossible",
  "94B1": "F-CAN SZL steering angle sensor: connection test to the PDA failed",
  "94B2": "F-CAN SZL steering angle sensor: ambient light too bright",
  "94B3": "F-CAN SZL steering angle sensor: no reference track found",
  "94B4": "F-CAN SZL steering angle sensor: reference track spacing out of tolerance",
  "94B5": "F-CAN SZL steering angle sensor: illegal code",
  "94B6": "F-CAN SZL steering angle sensor: angle jump too large",
  "94B7": "F-CAN SZL steering angle sensor: measuring range exceeded (turn overflow)",
  "94B8": "F-CAN SZL steering angle sensor: angle verification by main and sub failed",
  "94B9": "F-CAN SZL steering angle sensor: not calibrated, EEPROM fault (after terminal 30 connect)",
  "94BA": "F-CAN SZL steering angle sensor: internal software fault (LWS_BelZeit_0)",
  "94BB": "F-CAN SZL steering angle sensor: sub steering angle fault (LWS_VglAbwurf)",
  "94BC": "F-CAN SZL steering angle sensor: EEPROM data fault (LWS_CRCFehlInCDB)",
  "94BD": "F-CAN SZL steering angle sensor: undervoltage info, RAM area fault (LWS_CRCRamSave)",
  "94BE": "F-CAN SZL steering angle sensor: code disc faulty (LWS_Winkelpraediktion)",
  "94BF": "F-CAN SZL steering angle sensor: connection to sub faulty (LWS_TimeoutSubCom)",
  "94C0": "F-CAN SZL steering angle sensor: terminal 30 start-up time too long (LWS_BelTimeout)",
  "94C1": "F-CAN SZL steering angle sensor: sub communication fault (LWS_TimeoutSub)",
  "94C2": "F-CAN SZL steering angle sensor: zero-point data faulty (LWS_KeinAbgleich)",
  "94C3": "F-CAN SZL steering angle sensor: general sensor fault (LWS_ERROR)",
  "94C4": "F-CAN SZL steering angle sensor: no reference track found (LWS_REF_NOTFOUND)",
  "94C5": "F-CAN SZL steering angle sensor: RAM fault (LWS_CRCSaveRamCopy)",
  "94C6": "F-CAN SZL steering angle sensor: zero-point CRC fault",
  "94C7": "F-CAN SZL steering angle sensor: zero-point data CRC fault (LWS_CRCLwsNullShw)",
  "94C8": "F-CAN SZL steering angle sensor: configuration data CRC fault (LWS_CRCLwsShw)",
  "94C9": "F-CAN SZL steering angle sensor: EEPROM fault (LWS_TimeoutEEPROM)",
  "94E0": "F-CAN SZL EEPROM faulty, processor faulty",
  "94E1": "F-CAN SZL EEPROM faulty, internal auto-coding fault",
  "9500": "F-CAN SZL undervoltage, battery below 8.5 V",
  "9501": "F-CAN SZL overvoltage, battery above 16.5 V",
  "9502": "F-CAN SZL steering angle sensor undervoltage detected",
  "9503": "F-CAN SZL steering angle sensor overvoltage detected",
  "9510": "Cruise/ACC stalk switch stuck (all push switches): mechanical fault, contact",
  "9511": "Cruise/ACC stalk switch implausible: illegal combination with the cruise switch",
  "9512": "Cruise/ACC stalk switch electrical fault",
  "9518": "Wiper switch stuck (all push switches): mechanical fault, contact",
  "9519": "Wiper switch implausible: illegal combination",
  "951A": "Wiper switch electrical fault",
  "9520": "Steering wheel MFL: mechanical fault, contact",
  "5DD4": "RPA switched off by the air suspension control unit",
  "5DEF": "Info: converter launch control deactivated",
  "5DEC": "Info: performance reduction active",
  "5DF8": "Terminal 30 undervoltage",
  "5E44": "Steering angle sensor lost its initialisation",
  "5E45": "Steering angle sensor: fault evaluating the steering angle signal in the DSC",
  "D365": "PT-CAN air suspension message fault",
  "5E70": "Info: driving style gives implausible sensor signals with DSC off; RPA and other functions disabled",
  "D36E": "PT-CAN message 310h outside temperature / relative time missing or invalid; RPA+ tyre temperature model can't be calculated",
  "5DD7": "RPA+ can't initialise: not enough calibration values collected, tyres unsuitable for RPA+",
  "D379": "PT-CAN message 776 MSA status missing",
  "5EFB": "Vacuum system (ELUP): vacuum leak",
  "5EFE": "Vacuum system (ELUP): vacuum sensor faulty",
  "5EFF": "Vacuum system (ELUP): electric vacuum pump or its drive faulty",
  "D368": "Vacuum system (ELUP): PT-CAN message 8Dh STAT_ELUP invalid",
  "FFFF": "Unknown fault location",
};

// M3 (7846816A) DTC -> internal faults, from the reconstruction's flash tables dtc_tbl_system (index group*16+bit)
// and the CAN detail tables class 2 / class 3 (key class<<24 | code, as fault_history_push stores them).
const M3_DTCMAP = {
  "5D8C": ["A1000"],
  "5D8E": ["A4000"],
  "5D8F": ["A8000", "F0001", "F0002", "F0004", "F0008", "F0010", "F0020", "F0040", "F0080", "F0100", "F0200", "F0400", "F0800", "F1000", "F2000"],
  "5D90": ["20001", "20100"],
  "5D91": ["20002", "20200"],
  "5D92": ["20020", "22000"],
  "5D93": ["20008", "20800"],
  "5D94": ["20010", "21000"],
  "5D95": ["20004", "20400"],
  "5D96": ["20040"],
  "5D97": ["80020", "80040", "90400", "90800", "F4000", "F8000"],
  "5D98": ["1C0080"],
  "5D9A": ["1C0001", "1C0002", "1C0004", "1C0100", "1C0200", "1C0400"],
  "5D9B": ["1C0040", "1C0800", "1C1000"],
  "5D9C": ["1C0020"],
  "5D9D": ["1C8000", "1D8000"],
  "5D9E": ["1C0008"],
  "5D9F": ["1C4000"],
  "5DA0": ["30001", "30100"],
  "5DA1": ["30002", "30200"],
  "5DA2": ["30020", "32000"],
  "5DA3": ["30008", "30800"],
  "5DA4": ["30010", "31000"],
  "5DA5": ["30004", "30400"],
  "5DA6": ["30040"],
  "5DA7": ["118000"],
  "5DA8": ["1D0080"],
  "5DAA": ["1D0001", "1D0002", "1D0004", "1D0100", "1D0200", "1D0400"],
  "5DAB": ["1D0040", "1D0800", "1D1000"],
  "5DAC": ["1D0020"],
  "5DAE": ["1D0008"],
  "5DAF": ["1D4000"],
  "5DB0": ["40001", "40100"],
  "5DB1": ["40002", "40200"],
  "5DB2": ["40020", "42000"],
  "5DB3": ["40008", "40800"],
  "5DB4": ["40010", "41000"],
  "5DB5": ["40004", "40400"],
  "5DB6": ["40040"],
  "5DB8": ["1E0080"],
  "5DBA": ["1E0001", "1E0002", "1E0004", "1E0100", "1E0200", "1E0400"],
  "5DBB": ["1E0040", "1E0800", "1E1000"],
  "5DBC": ["1E0020"],
  "5DBD": ["1E8000", "1F8000"],
  "5DBE": ["1E0008"],
  "5DBF": ["1E4000"],
  "5DC0": ["50001", "50100"],
  "5DC1": ["50002", "50200"],
  "5DC2": ["50020", "52000"],
  "5DC3": ["50008", "50800"],
  "5DC4": ["50010", "51000"],
  "5DC5": ["50004", "50400"],
  "5DC6": ["50040"],
  "5DC8": ["1F0080"],
  "5DCA": ["1F0001", "1F0002", "1F0004", "1F0100", "1F0200", "1F0400"],
  "5DCB": ["1F0040", "1F0800", "1F1000"],
  "5DCC": ["1F0020"],
  "5DCE": ["1F0008"],
  "5DCF": ["1F4000"],
  "5DD0": ["88000"],
  "5DD1": ["84000"],
  "5DD2": ["150004"],
  "5DD3": ["150100", "150200", "150400", "150800", "151000", "152000", "154000"],
  "5DD4": ["B0020"],
  "5DD5": ["12000"],
  "5DD7": ["1B8000"],
  "5DE0": ["C0100"],
  "5DE1": ["C0200"],
  "5DE2": ["C0400"],
  "5DE3": ["C0800"],
  "5DEC": ["184000"],
  "5DEF": ["182000"],
  "5DF0": ["60100", "60200", "60400"],
  "5DF1": ["60800"],
  "5DF2": ["10002", "10004", "10008", "10010", "10020", "10100", "A0001", "A0100"],
  "5DF4": ["80001", "A0080"],
  "5DF5": ["10001", "10080", "10200", "10400", "10800", "11000", "14000", "60001", "60004", "60010", "70001", "70002", "70004", "70008", "70010", "70020", "70040", "70080", "70100", "70200", "70400", "70800", "71000", "72000", "74000", "78000", "80004", "150080"],
  "5DF7": ["80002"],
  "5DF8": ["188000"],
  "5DFF": ["94000"],
  "5E00": ["140001"],
  "5E01": ["140002"],
  "5E02": ["140008"],
  "5E03": ["140010"],
  "5E04": ["140020"],
  "5E05": ["140040"],
  "5E06": ["140080"],
  "5E07": ["140100"],
  "5E08": ["140200"],
  "5E09": ["140400"],
  "5E14": ["A0008"],
  "5E15": ["A0010"],
  "5E16": ["B0004"],
  "5E18": ["B0010", "2010800"],
  "5E19": ["B0040", "2010100"],
  "5E1A": ["A0020", "2010400"],
  "5E1B": ["2010200"],
  "5E1D": ["2014000"],
  "5E1E": ["A0040"],
  "5E1F": ["B0002", "120008", "120080", "2012000"],
  "5E20": ["110001", "110002", "110004", "110100", "110200", "110400"],
  "5E24": ["110040", "110800", "111000"],
  "5E25": ["114000"],
  "5E26": ["80008", "80010"],
  "5E28": ["130400"],
  "5E29": ["131000"],
  "5E2A": ["1A0400"],
  "5E2B": ["1A0800"],
  "5E2D": ["B2000"],
  "5E2E": ["B4000"],
  "5E2F": ["90001", "90002"],
  "5E30": ["100100"],
  "5E31": ["100200"],
  "5E32": ["101000", "102000"],
  "5E33": ["100400"],
  "5E34": ["D0001"],
  "5E35": ["D0004"],
  "5E36": ["D0002"],
  "5E37": ["D0008"],
  "5E38": ["100001"],
  "5E39": ["100002"],
  "5E3A": ["100004"],
  "5E3B": ["100008"],
  "5E3C": ["100010", "100020", "100040"],
  "5E3D": ["100800"],
  "5E3F": ["3010080"],
  "5E40": ["120002"],
  "5E43": ["120010"],
  "5E44": ["120200"],
  "5E45": ["121000"],
  "5E46": ["120001"],
  "5E47": ["120004"],
  "5E48": ["120020"],
  "5E49": ["120040"],
  "5E4E": ["81000"],
  "5E4F": ["80800"],
  "5E50": ["3010020"],
  "5E51": ["3010040"],
  "5E52": ["B0800"],
  "5E53": ["B1000"],
  "5E54": ["C8000"],
  "5E58": ["C1000"],
  "5E59": ["C0001", "C0002", "C0004", "C0008", "C0010", "C0020", "C0040", "C0080"],
  "5E5B": ["91000"],
  "5E5C": ["92000"],
  "5E5D": ["90100", "90200"],
  "5E5E": ["90010", "90020"],
  "5E5F": ["C2000"],
  "5E70": ["124000"],
  "94B0": ["3010100"],
  "94B1": ["3010200"],
  "94B2": ["3010400"],
  "94B3": ["3010800"],
  "94B4": ["3011000"],
  "94B5": ["3012000"],
  "94B6": ["3014000"],
  "94B7": ["3018000"],
  "94B8": ["3020001"],
  "94B9": ["3020002"],
  "94BA": ["3020004"],
  "94BB": ["3020008"],
  "94BC": ["3020010"],
  "94BD": ["3020020"],
  "94BE": ["3020040"],
  "94BF": ["3020080"],
  "94C0": ["3020100"],
  "94C1": ["3020200"],
  "94C2": ["3020400"],
  "94C3": ["3020800"],
  "94C4": ["3021000"],
  "94C5": ["3022000"],
  "94C6": ["3024000"],
  "94C7": ["3028000"],
  "94C8": ["3030001"],
  "94C9": ["3030002"],
  "94E0": ["3030004"],
  "94E1": ["3030008"],
  "9500": ["3030010"],
  "9501": ["3030020"],
  "9502": ["3040400"],
  "9503": ["3040800"],
  "9510": ["3030040"],
  "9511": ["3030080"],
  "9512": ["3030100"],
  "9518": ["3030200"],
  "9519": ["3030400"],
  "951A": ["3030800"],
  "9520": ["3031000"],
  "D347": ["A0002", "A0004"],
  "D34B": ["A0200", "A0400"],
  "D354": ["2000001", "2000002", "2000004"],
  "D355": ["2000008", "2000010", "2000020"],
  "D356": ["2000040", "2000080", "2000100"],
  "D357": ["2000200", "2000400", "2000800"],
  "D358": ["2001000"],
  "D359": ["2002000"],
  "D35A": ["2004000", "2008000", "2010001"],
  "D361": ["2011000"],
  "D36E": ["1B4000"],
  "D370": ["3000001", "3000002", "3000004"],
  "D371": ["3000008", "3000010", "3000020"],
  "D372": ["3000040", "3000080", "3000100"],
  "D373": ["3000200", "3000400", "3000800"],
  "D378": ["2020002"],
  "D379": ["2030008", "2030010", "2030020"],
};

// M3 fault -> [meaning, ABS-lamp verdict, effect, flags]. The effect is measured: each fault bit alone through the
// fault reaction (fault_summary_update + fault_reaction_update, ABS not in control, until settled) of the open_mk60e5
// build of the M3 code. flags: 1 ABS off, 2 traction control off, 4 DSC off, 8 brake assist off, 16 yaw / steering
// untrusted, 32 everything off. A CAN detail record acts through the system fault it sets with it.
const M3_FAULTINFO = {
  "10001": ["Control unit internal fault", "yes", "everything off, valves and pump off, ABS lamp", 47],
  "10002": ["Valve / ECU hardware fault, ROM/RAM check fault", "yes", "everything off, valves and pump off, ABS lamp", 47],
  "10004": ["Valve / ECU hardware fault, ROM/RAM check fault", "yes", "everything off, valves and pump off, ABS lamp", 47],
  "10008": ["Valve / ECU hardware fault, ROM/RAM check fault", "yes", "everything off, valves and pump off, ABS lamp", 47],
  "10010": ["Valve / ECU hardware fault, ROM/RAM check fault", "yes", "everything off, valves and pump off, ABS lamp", 47],
  "10020": ["Valve / ECU hardware fault, ROM/RAM check fault", "yes", "everything off, valves and pump off, ABS lamp", 47],
  "10080": ["Control unit internal fault", "yes", "everything off, valves and pump off, ABS lamp", 47],
  "10100": ["Valve / ECU hardware fault, ROM/RAM check fault", "yes", "everything off, valves and pump off, ABS lamp", 47],
  "10200": ["Control unit internal fault", "yes", "everything off, valves and pump off, ABS lamp", 47],
  "10400": ["Control unit internal fault", "yes", "everything off, valves and pump off, ABS lamp", 47],
  "10800": ["Control unit internal fault", "yes", "everything off, valves and pump off, ABS lamp", 47],
  "11000": ["Control unit internal fault", "yes", "everything off, valves and pump off, ABS lamp", 47],
  "12000": ["ECU configuration byte or identification not programmed (no SGBD text)", "no", "no function switched off", 0],
  "14000": ["Control unit internal fault", "yes", "ABS off, ABS lamp", 15],
  "20001": ["Wheel speed sensor FL electrical fault", "yes", "ABS off, ABS lamp", 15],
  "20002": ["Wheel speed sensor FL extrapolation", "yes", "ABS off, ABS lamp", 15],
  "20004": ["Wheel speed sensor FL double tone-ring frequency check", "yes", "ABS off, ABS lamp", 15],
  "20008": ["Wheel speed sensor FL drive-off detection, speed comparison", "yes", "ABS off, ABS lamp", 15],
  "20010": ["Wheel speed sensor FL long-term monitoring", "yes", "ABS off, ABS lamp", 15],
  "20020": ["Wheel speed sensor FL tone ring periodic monitoring", "yes", "ABS off, ABS lamp", 15],
  "20040": ["Rotation direction detection FL", "no", "no function switched off", 0],
  "20100": ["Wheel speed sensor FL electrical fault (detected, not yet confirmed)", "yes", "ABS off, ABS lamp", 15],
  "20200": ["Wheel speed sensor FL extrapolation (detected, not yet confirmed)", "yes", "ABS off, ABS lamp", 15],
  "20400": ["Wheel speed sensor FL double tone-ring frequency check (detected, not yet confirmed)", "yes", "ABS off, ABS lamp", 15],
  "20800": ["Wheel speed sensor FL drive-off detection, speed comparison (detected, not yet confirmed)", "yes", "ABS off, ABS lamp", 15],
  "21000": ["Wheel speed sensor FL long-term monitoring (detected, not yet confirmed)", "yes", "ABS off, ABS lamp", 15],
  "22000": ["Wheel speed sensor FL tone ring periodic monitoring (detected, not yet confirmed)", "yes", "ABS off, ABS lamp", 15],
  "30001": ["Wheel speed sensor FR electrical fault", "yes", "ABS off, ABS lamp", 15],
  "30002": ["Wheel speed sensor FR extrapolation", "yes", "ABS off, ABS lamp", 15],
  "30004": ["Wheel speed sensor FR double tone-ring frequency check", "yes", "ABS off, ABS lamp", 15],
  "30008": ["Wheel speed sensor FR drive-off detection, speed comparison", "yes", "ABS off, ABS lamp", 15],
  "30010": ["Wheel speed sensor FR long-term monitoring", "yes", "ABS off, ABS lamp", 15],
  "30020": ["Wheel speed sensor FR tone ring periodic monitoring", "yes", "ABS off, ABS lamp", 15],
  "30040": ["Rotation direction detection FR", "no", "no function switched off", 0],
  "30100": ["Wheel speed sensor FR electrical fault (detected, not yet confirmed)", "yes", "ABS off, ABS lamp", 15],
  "30200": ["Wheel speed sensor FR extrapolation (detected, not yet confirmed)", "yes", "ABS off, ABS lamp", 15],
  "30400": ["Wheel speed sensor FR double tone-ring frequency check (detected, not yet confirmed)", "yes", "ABS off, ABS lamp", 15],
  "30800": ["Wheel speed sensor FR drive-off detection, speed comparison (detected, not yet confirmed)", "yes", "ABS off, ABS lamp", 15],
  "31000": ["Wheel speed sensor FR long-term monitoring (detected, not yet confirmed)", "yes", "ABS off, ABS lamp", 15],
  "32000": ["Wheel speed sensor FR tone ring periodic monitoring (detected, not yet confirmed)", "yes", "ABS off, ABS lamp", 15],
  "40001": ["Wheel speed sensor RL electrical fault", "yes", "ABS off, ABS lamp", 15],
  "40002": ["Wheel speed sensor RL extrapolation", "yes", "ABS off, ABS lamp", 15],
  "40004": ["Wheel speed sensor RL double tone-ring frequency check", "yes", "ABS off, ABS lamp", 15],
  "40008": ["Wheel speed sensor RL drive-off detection, speed comparison", "yes", "ABS off, ABS lamp", 15],
  "40010": ["Wheel speed sensor RL long-term monitoring", "yes", "ABS off, ABS lamp", 15],
  "40020": ["Wheel speed sensor RL tone ring periodic monitoring", "yes", "ABS off, ABS lamp", 15],
  "40040": ["Rotation direction detection RL", "no", "no function switched off", 0],
  "40100": ["Wheel speed sensor RL electrical fault (detected, not yet confirmed)", "yes", "ABS off, ABS lamp", 15],
  "40200": ["Wheel speed sensor RL extrapolation (detected, not yet confirmed)", "yes", "ABS off, ABS lamp", 15],
  "40400": ["Wheel speed sensor RL double tone-ring frequency check (detected, not yet confirmed)", "yes", "ABS off, ABS lamp", 15],
  "40800": ["Wheel speed sensor RL drive-off detection, speed comparison (detected, not yet confirmed)", "yes", "ABS off, ABS lamp", 15],
  "41000": ["Wheel speed sensor RL long-term monitoring (detected, not yet confirmed)", "yes", "ABS off, ABS lamp", 15],
  "42000": ["Wheel speed sensor RL tone ring periodic monitoring (detected, not yet confirmed)", "yes", "ABS off, ABS lamp", 15],
  "50001": ["Wheel speed sensor RR electrical fault", "yes", "ABS off, ABS lamp", 15],
  "50002": ["Wheel speed sensor RR extrapolation", "yes", "ABS off, ABS lamp", 15],
  "50004": ["Wheel speed sensor RR double tone-ring frequency check", "yes", "ABS off, ABS lamp", 15],
  "50008": ["Wheel speed sensor RR drive-off detection, speed comparison", "yes", "ABS off, ABS lamp", 15],
  "50010": ["Wheel speed sensor RR long-term monitoring", "yes", "ABS off, ABS lamp", 15],
  "50020": ["Wheel speed sensor RR tone ring periodic monitoring", "yes", "ABS off, ABS lamp", 15],
  "50040": ["Rotation direction detection RR", "no", "no function switched off", 0],
  "50100": ["Wheel speed sensor RR electrical fault (detected, not yet confirmed)", "yes", "ABS off, ABS lamp", 15],
  "50200": ["Wheel speed sensor RR extrapolation (detected, not yet confirmed)", "yes", "ABS off, ABS lamp", 15],
  "50400": ["Wheel speed sensor RR double tone-ring frequency check (detected, not yet confirmed)", "yes", "ABS off, ABS lamp", 15],
  "50800": ["Wheel speed sensor RR drive-off detection, speed comparison (detected, not yet confirmed)", "yes", "ABS off, ABS lamp", 15],
  "51000": ["Wheel speed sensor RR long-term monitoring (detected, not yet confirmed)", "yes", "ABS off, ABS lamp", 15],
  "52000": ["Wheel speed sensor RR tone ring periodic monitoring (detected, not yet confirmed)", "yes", "ABS off, ABS lamp", 15],
  "60001": ["Control unit internal fault", "yes", "everything off, valves and pump off, ABS lamp", 47],
  "60004": ["Control unit internal fault", "yes", "everything off, valves and pump off, ABS lamp", 47],
  "60010": ["Control unit internal fault", "yes", "everything off, valves and pump off, ABS lamp", 47],
  "60100": ["Pump motor faulty", "yes", "ABS off, ABS lamp", 15],
  "60200": ["Pump motor faulty", "yes", "ABS off, ABS lamp", 15],
  "60400": ["Pump motor faulty", "yes", "ABS off, ABS lamp", 15],
  "60800": ["Pump motor connector faulty", "no", "no function switched off", 0],
  "70001": ["Control unit internal fault (valve output 0)", "yes", "everything off, valves and pump off, ABS lamp (raised with 0x78000 / 0x74000)", 47],
  "70002": ["Control unit internal fault (valve output 1)", "yes", "everything off, valves and pump off, ABS lamp (raised with 0x78000 / 0x74000)", 47],
  "70004": ["Control unit internal fault (valve output 2)", "yes", "everything off, valves and pump off, ABS lamp (raised with 0x78000 / 0x74000)", 47],
  "70008": ["Control unit internal fault (valve output 3)", "yes", "everything off, valves and pump off, ABS lamp (raised with 0x78000 / 0x74000)", 47],
  "70010": ["Control unit internal fault (valve output 4)", "yes", "everything off, valves and pump off, ABS lamp (raised with 0x78000 / 0x74000)", 47],
  "70020": ["Control unit internal fault (valve output 5)", "yes", "everything off, valves and pump off, ABS lamp (raised with 0x78000 / 0x74000)", 47],
  "70040": ["Control unit internal fault (valve output 6)", "yes", "everything off, valves and pump off, ABS lamp (raised with 0x78000 / 0x74000)", 47],
  "70080": ["Control unit internal fault (valve output 7)", "yes", "everything off, valves and pump off, ABS lamp (raised with 0x78000 / 0x74000)", 47],
  "70100": ["Control unit internal fault (valve output 8)", "yes", "everything off, valves and pump off, ABS lamp (raised with 0x78000 / 0x74000)", 47],
  "70200": ["Control unit internal fault (valve output 9)", "yes", "everything off, valves and pump off, ABS lamp (raised with 0x78000 / 0x74000)", 47],
  "70400": ["Control unit internal fault (valve output 10)", "yes", "everything off, valves and pump off, ABS lamp (raised with 0x78000 / 0x74000)", 47],
  "70800": ["Control unit internal fault (valve output 11)", "yes", "everything off, valves and pump off, ABS lamp (raised with 0x78000 / 0x74000)", 47],
  "71000": ["Control unit internal fault", "yes", "everything off, valves and pump off, ABS lamp", 47],
  "72000": ["Control unit internal fault", "yes", "everything off, valves and pump off, ABS lamp", 47],
  "74000": ["Control unit internal fault", "yes", "everything off, valves and pump off, ABS lamp", 47],
  "78000": ["Control unit internal fault", "yes", "everything off, valves and pump off, ABS lamp", 47],
  "80001": ["Supply voltage below 9 V", "no", "no function switched off", 0],
  "80002": ["Supply voltage above 18 V", "no", "no function switched off", 0],
  "80004": ["Control unit internal fault", "no", "ASR / MSR + brake TCS, DSC, brake assist off (no ABS lamp); master pressure untrusted", 14],
  "80008": ["Sensor supply voltage", "no", "ASR / MSR + brake TCS, DSC, brake assist off (no ABS lamp); master pressure untrusted", 14],
  "80010": ["Sensor supply voltage", "no", "ASR / MSR + brake TCS, DSC, brake assist off (no ABS lamp); master pressure untrusted", 14],
  "80020": ["Sensor cluster supply voltage out of range", "no", "ASR / MSR + brake TCS, DSC, brake assist off (no ABS lamp); yaw / lateral accel + longitudinal accel untrusted", 30],
  "80040": ["Sensor cluster supply voltage out of range", "no", "no function switched off", 0],
  "80800": ["DSC continuous control", "no", "ASR / MSR + brake TCS, DSC, brake assist off (no ABS lamp); yaw / lateral accel + steering untrusted", 30],
  "81000": ["DSC sensor offset check", "no", "ASR / MSR + brake TCS, DSC, brake assist off (no ABS lamp); yaw / lateral accel + steering + longitudinal accel + master pressure untrusted", 30],
  "84000": ["RPA EEPROM checksum error", "no", "no function switched off", 0],
  "88000": ["Valve calibration data missing", "no", "ASR / MSR + brake TCS, DSC, brake assist off (no ABS lamp)", 14],
  "90001": ["Temperature sensor", "no", "no function switched off", 0],
  "90002": ["Temperature sensor", "no", "no function switched off", 0],
  "90010": ["Brake light switch fault, plausibility fault", "no", "no function switched off", 0],
  "90020": ["Brake light switch fault, plausibility fault", "no", "no function switched off", 0],
  "90100": ["Brake fluid level low / switch faulty", "no", "no function switched off", 0],
  "90200": ["Brake fluid level low / switch faulty", "no", "ASR / MSR + brake TCS, DSC, brake assist off (no ABS lamp)", 14],
  "90400": ["Sensor cluster supply voltage out of range", "no", "no function switched off", 0],
  "90800": ["Sensor cluster supply voltage out of range", "no", "no function switched off", 0],
  "91000": ["DSC button pressed longer than 10 s, or button fault", "no", "no function switched off", 0],
  "92000": ["RPA button fault", "no", "no function switched off", 0],
  "94000": ["Pump motor maximum speed exceeded", "no", "no function switched off", 0],
  "A0001": ["Valve / ECU hardware fault, ROM/RAM check fault", "no", "ASR / MSR + brake TCS, DSC, brake assist off (no ABS lamp)", 14],
  "A0002": ["PT-CAN bus off", "no", "ASR / MSR + brake TCS, DSC, brake assist off (no ABS lamp)", 14],
  "A0004": ["PT-CAN bus off", "no", "ASR / MSR + brake TCS, DSC, brake assist off (no ABS lamp)", 14],
  "A0008": ["PT-CAN engine messages 0x0A8 / 0x0A9 / 0x0AA missing or invalid (no SGBD text)", "no", "ASR / MSR + brake TCS, DSC, brake assist off (no ABS lamp)", 14],
  "A0010": ["PT-CAN gearbox 0x0BA or reverse 0x3B0 missing (no SGBD text)", "no", "no function switched off", 0],
  "A0020": ["CAN DME/DDE signal fault", "no", "ASR / MSR + brake TCS, DSC, brake assist off (no ABS lamp)", 14],
  "A0040": ["F-CAN steering angle frames 0x0C8 / 0x0C9 missing (no SGBD text)", "no", "no function switched off", 0],
  "A0080": ["Supply voltage below 9 V", "no", "no function switched off", 0],
  "A0100": ["Valve / ECU hardware fault, ROM/RAM check fault", "no", "ASR / MSR + brake TCS, DSC, brake assist off (no ABS lamp); yaw / lateral accel + steering + longitudinal accel untrusted", 30],
  "A0200": ["F-CAN bus off", "no", "ASR / MSR + brake TCS, DSC, brake assist off (no ABS lamp); yaw / lateral accel + steering + longitudinal accel untrusted", 30],
  "A0400": ["F-CAN bus off", "no", "ASR / MSR + brake TCS, DSC, brake assist off (no ABS lamp); yaw / lateral accel + steering + longitudinal accel untrusted", 30],
  "A1000": ["F-CAN sensor cluster frames 0x0CD / 0x0D1 / 0x0D4 missing (no SGBD text)", "no", "ASR / MSR + brake TCS, DSC, brake assist off (no ABS lamp); yaw / lateral accel + longitudinal accel untrusted", 30],
  "A4000": ["Wrong sensor cluster", "no", "ASR / MSR + brake TCS, DSC, brake assist off (no ABS lamp); yaw / lateral accel + longitudinal accel untrusted", 30],
  "A8000": ["Sensor cluster internal fault", "no", "ASR / MSR + brake TCS, DSC, brake assist off (no ABS lamp); yaw / lateral accel + longitudinal accel untrusted", 30],
  "B0002": ["PT-CAN VIN wrong / ECU not initialised", "no", "ASR / MSR + brake TCS, DSC, brake assist off (no ABS lamp)", 14],
  "B0004": ["PT-CAN clock 0x310 or odometer 0x330 missing (no SGBD text)", "no", "no function switched off", 0],
  "B0010": ["CAN DME/DDE message implausible", "no", "ASR / MSR + brake TCS, DSC, brake assist off (no ABS lamp)", 14],
  "B0020": ["RPA switched off by the air suspension control unit", "no", "no function switched off", 0],
  "B0040": ["CAN DME/DDE: engine torque cannot be set", "no", "ASR / MSR + brake TCS, DSC, brake assist off (no ABS lamp)", 14],
  "B0800": ["AFS actuator signal implausible", "no", "ASR / MSR + brake TCS, DSC, brake assist off (no ABS lamp); yaw / lateral accel + steering untrusted", 30],
  "B1000": ["Yaw control (GMK) blocked by AFS", "no", "no function switched off", 0],
  "B2000": ["DSC differential pressure monitoring: front/rear permitted difference exceeded", "no", "no function switched off", 0],
  "B4000": ["Reverse gear switch plausibility", "no", "no function switched off", 0],
  "C0001": ["Coding fault", "no", "ASR / MSR + brake TCS, DSC, brake assist off (no ABS lamp)", 14],
  "C0002": ["Coding fault", "no", "ASR / MSR + brake TCS, DSC, brake assist off (no ABS lamp)", 14],
  "C0004": ["Coding fault", "no", "ASR / MSR + brake TCS, DSC, brake assist off (no ABS lamp)", 14],
  "C0008": ["Coding fault", "no", "ASR / MSR + brake TCS, DSC, brake assist off (no ABS lamp)", 14],
  "C0010": ["Coding fault", "no", "ASR / MSR + brake TCS, DSC, brake assist off (no ABS lamp)", 14],
  "C0020": ["Coding fault", "no", "ASR / MSR + brake TCS, DSC, brake assist off (no ABS lamp)", 14],
  "C0040": ["Coding fault", "no", "ASR / MSR + brake TCS, DSC, brake assist off (no ABS lamp)", 14],
  "C0080": ["Coding fault", "no", "no function switched off", 0],
  "C0100": ["Brake pad wear, front axle: not or wrongly initialised", "no", "no function switched off", 0],
  "C0200": ["Brake pad wear, rear axle: not or wrongly initialised", "no", "no function switched off", 0],
  "C0400": ["Brake pad wear, front axle: critical pad thickness reached", "no", "no function switched off", 0],
  "C0800": ["Brake pad wear, rear axle: critical pad thickness reached", "no", "no function switched off", 0],
  "C1000": ["DSC unit in the wrong vehicle", "yes", "everything off, valves and pump off, ABS lamp", 47],
  "C2000": ["Coding / CBS, fault bit 13 (no SGBD text)", "no", "no function switched off", 0],
  "C8000": ["Yaw control (GMK) blocked by continuous yaw control", "no", "no function switched off", 0],
  "D0001": ["Longitudinal acceleration sensor signal out of range or electrical fault", "no", "longitudinal accel untrusted", 0],
  "D0002": ["Longitudinal acceleration sensor offset fault", "no", "longitudinal accel untrusted", 0],
  "D0004": ["Longitudinal acceleration sensor implausible", "no", "longitudinal accel untrusted", 0],
  "D0008": ["Longitudinal acceleration sensor self-test fault", "no", "longitudinal accel untrusted", 0],
  "F0001": ["Sensor cluster internal fault", "no", "ASR / MSR + brake TCS, DSC, brake assist off (no ABS lamp); yaw / lateral accel + longitudinal accel untrusted", 30],
  "F0002": ["Sensor cluster internal fault", "no", "ASR / MSR + brake TCS, DSC, brake assist off (no ABS lamp); yaw / lateral accel + longitudinal accel untrusted", 30],
  "F0004": ["Sensor cluster internal fault", "no", "ASR / MSR + brake TCS, DSC, brake assist off (no ABS lamp); yaw / lateral accel + longitudinal accel untrusted", 30],
  "F0008": ["Sensor cluster internal fault", "no", "ASR / MSR + brake TCS, DSC, brake assist off (no ABS lamp); yaw / lateral accel + longitudinal accel untrusted", 30],
  "F0010": ["Sensor cluster internal fault", "no", "ASR / MSR + brake TCS, DSC, brake assist off (no ABS lamp); yaw / lateral accel + longitudinal accel untrusted", 30],
  "F0020": ["Sensor cluster internal fault", "no", "ASR / MSR + brake TCS, DSC, brake assist off (no ABS lamp); yaw / lateral accel + longitudinal accel untrusted", 30],
  "F0040": ["Sensor cluster internal fault", "no", "ASR / MSR + brake TCS, DSC, brake assist off (no ABS lamp); yaw / lateral accel + longitudinal accel untrusted", 30],
  "F0080": ["Sensor cluster internal fault", "no", "no function switched off", 0],
  "F0100": ["Sensor cluster internal fault", "no", "ASR / MSR + brake TCS, DSC, brake assist off (no ABS lamp); yaw / lateral accel + longitudinal accel untrusted", 30],
  "F0200": ["Sensor cluster internal fault", "no", "ASR / MSR + brake TCS, DSC, brake assist off (no ABS lamp); yaw / lateral accel + longitudinal accel untrusted", 30],
  "F0400": ["Sensor cluster internal fault", "no", "ASR / MSR + brake TCS, DSC, brake assist off (no ABS lamp); yaw / lateral accel + longitudinal accel untrusted", 30],
  "F0800": ["Sensor cluster internal fault", "no", "ASR / MSR + brake TCS, DSC, brake assist off (no ABS lamp); yaw / lateral accel + longitudinal accel untrusted", 30],
  "F1000": ["Sensor cluster internal fault", "no", "ASR / MSR + brake TCS, DSC, brake assist off (no ABS lamp); yaw / lateral accel + longitudinal accel untrusted", 30],
  "F2000": ["Sensor cluster internal fault", "no", "ASR / MSR + brake TCS, DSC, brake assist off (no ABS lamp); yaw / lateral accel + longitudinal accel untrusted", 30],
  "F4000": ["Sensor cluster supply voltage out of range", "no", "no function switched off", 0],
  "F8000": ["Sensor cluster supply voltage out of range", "no", "no function switched off", 0],
  "100001": ["Yaw rate sensor signal out of range or electrical fault", "no", "ASR / MSR + brake TCS, DSC, brake assist off (no ABS lamp); yaw / lateral accel untrusted", 30],
  "100002": ["Yaw rate sensor offset fault", "no", "ASR / MSR + brake TCS, DSC, brake assist off (no ABS lamp); yaw / lateral accel untrusted", 30],
  "100004": ["Yaw rate sensor offset fault at standstill", "no", "ASR / MSR + brake TCS, DSC, brake assist off (no ABS lamp); yaw / lateral accel untrusted", 30],
  "100008": ["Yaw rate sensor offset fault (C-bit)", "no", "ASR / MSR + brake TCS, DSC, brake assist off (no ABS lamp); yaw / lateral accel untrusted", 30],
  "100010": ["Yaw rate sensor implausible", "no", "ASR / MSR + brake TCS, DSC, brake assist off (no ABS lamp); yaw / lateral accel untrusted", 30],
  "100020": ["Yaw rate sensor implausible", "no", "ASR / MSR + brake TCS, DSC, brake assist off (no ABS lamp); yaw / lateral accel untrusted", 30],
  "100040": ["Yaw rate sensor implausible", "no", "ASR / MSR + brake TCS, DSC, brake assist off (no ABS lamp); yaw / lateral accel untrusted", 30],
  "100100": ["Lateral acceleration sensor signal out of range or electrical fault", "no", "ASR / MSR + brake TCS, DSC, brake assist off (no ABS lamp); yaw / lateral accel untrusted", 30],
  "100200": ["Lateral acceleration sensor offset fault", "no", "ASR / MSR + brake TCS, DSC, brake assist off (no ABS lamp); yaw / lateral accel untrusted", 30],
  "100400": ["Lateral acceleration sensor offset fault", "no", "ASR / MSR + brake TCS, DSC, brake assist off (no ABS lamp); yaw / lateral accel untrusted", 30],
  "100800": ["Lateral acceleration sensor self-test fault", "no", "ASR / MSR + brake TCS, DSC, brake assist off (no ABS lamp); yaw / lateral accel untrusted", 30],
  "101000": ["Lateral acceleration sensor implausible", "no", "ASR / MSR + brake TCS, DSC, brake assist off (no ABS lamp); yaw / lateral accel untrusted", 30],
  "102000": ["Lateral acceleration sensor implausible", "no", "ASR / MSR + brake TCS, DSC, brake assist off (no ABS lamp); yaw / lateral accel untrusted", 30],
  "110001": ["Pressure sensor 1 electrical fault", "no", "ASR / MSR + brake TCS, DSC, brake assist off (no ABS lamp); master pressure untrusted", 14],
  "110002": ["Pressure sensor 1 electrical fault", "no", "ASR / MSR + brake TCS, DSC, brake assist off (no ABS lamp); master pressure untrusted", 14],
  "110004": ["Pressure sensor 1 electrical fault", "no", "ASR / MSR + brake TCS, DSC, brake assist off (no ABS lamp)", 14],
  "110040": ["Pressure sensor 1 implausible", "no", "ASR / MSR + brake TCS, DSC, brake assist off (no ABS lamp); master pressure untrusted", 14],
  "110100": ["Pressure sensor 1 electrical fault", "no", "ASR / MSR + brake TCS, DSC, brake assist off (no ABS lamp); master pressure untrusted", 14],
  "110200": ["Pressure sensor 1 electrical fault", "no", "ASR / MSR + brake TCS, DSC, brake assist off (no ABS lamp); master pressure untrusted", 14],
  "110400": ["Pressure sensor 1 electrical fault", "no", "ASR / MSR + brake TCS, DSC, brake assist off (no ABS lamp)", 14],
  "110800": ["Pressure sensor 1 implausible", "no", "ASR / MSR + brake TCS, DSC, brake assist off (no ABS lamp); master pressure untrusted", 14],
  "111000": ["Pressure sensor 1 implausible", "no", "ASR / MSR + brake TCS, DSC, brake assist off (no ABS lamp); master pressure untrusted", 14],
  "114000": ["Pressure sensor 1 implausible, fine-tuning fault", "no", "no function switched off", 0],
  "118000": ["Hydraulic leak, front or rear axle", "no", "ASR / MSR + brake TCS, DSC, brake assist off (no ABS lamp)", 14],
  "120001": ["Steering angle sensor signal offset fault", "no", "ASR / MSR + brake TCS, DSC, brake assist off (no ABS lamp); yaw / lateral accel + steering untrusted", 30],
  "120002": ["Steering angle sensor signal implausible, offset", "no", "ASR / MSR + brake TCS, DSC, brake assist off (no ABS lamp); yaw / lateral accel + steering untrusted", 30],
  "120004": ["Steering angle sensor terminal status fault", "no", "ASR / MSR + brake TCS, DSC, brake assist off (no ABS lamp); yaw / lateral accel + steering untrusted", 30],
  "120008": ["PT-CAN VIN wrong / ECU not initialised", "no", "ASR / MSR + brake TCS, DSC, brake assist off (no ABS lamp); yaw / lateral accel + steering untrusted", 30],
  "120010": ["Steering angle sensor internal fault", "no", "ASR / MSR + brake TCS, DSC, brake assist off (no ABS lamp); yaw / lateral accel + steering untrusted", 30],
  "120020": ["Steering angle sensor signal tolerance check fault", "no", "no function switched off", 0],
  "120040": ["Steering angle sensor initialisation fault", "no", "no function switched off", 0],
  "120080": ["PT-CAN VIN wrong / ECU not initialised", "no", "ASR / MSR + brake TCS, DSC, brake assist off (no ABS lamp); yaw / lateral accel + steering untrusted", 30],
  "120200": ["Steering angle sensor lost its initialisation", "no", "ASR / MSR + brake TCS, DSC, brake assist off (no ABS lamp); yaw / lateral accel + steering untrusted", 30],
  "121000": ["Steering angle sensor: fault evaluating the steering angle signal in the DSC", "no", "ASR / MSR + brake TCS, DSC, brake assist off (no ABS lamp); yaw / lateral accel + steering untrusted", 30],
  "124000": ["Info: driving style gives implausible sensor signals with DSC off; RPA and other functions disabled", "no", "no function switched off", 0],
  "130400": ["LDM fault: accelerator monitoring, brake request implausible against the accelerator pedal", "no", "no function switched off", 0],
  "131000": ["LDM fault: enable monitoring, brake request without enable", "no", "no function switched off", 0],
  "140001": ["End-of-line test active", "no", "no function switched off", 0],
  "140002": ["End-of-line test timeout", "no", "no function switched off", 0],
  "140008": ["End-of-line test: yaw rate sensor adjustment fault", "no", "no function switched off", 0],
  "140010": ["End-of-line test: yaw rate sensor fault", "no", "no function switched off", 0],
  "140020": ["End-of-line test: lateral acceleration sensor fault", "no", "no function switched off", 0],
  "140040": ["End-of-line test: lateral acceleration and yaw rate swapped", "no", "no function switched off", 0],
  "140080": ["End-of-line test: yaw rate sensor mounted wrongly", "no", "no function switched off", 0],
  "140100": ["End-of-line test: lateral acceleration sensor mounted wrongly", "no", "no function switched off", 0],
  "140200": ["End-of-line test: steering angle sensor fault", "no", "no function switched off", 0],
  "140400": ["End-of-line test: brake light switch fault", "no", "no function switched off", 0],
  "150004": ["Inlet valve calibration data missing", "yes", "ABS off, ABS lamp", 15],
  "150080": ["Control unit internal fault", "yes", "everything off, valves and pump off, ABS lamp", 47],
  "150100": ["ECU internal: operating system (OSEC) detected an internal fault", "no", "no function switched off", 0],
  "150200": ["ECU internal: operating system (OSEC) detected an internal fault", "no", "no function switched off", 0],
  "150400": ["ECU internal: operating system (OSEC) detected an internal fault", "no", "no function switched off", 0],
  "150800": ["ECU internal: operating system (OSEC) detected an internal fault", "no", "no function switched off", 0],
  "151000": ["ECU internal: operating system (OSEC) detected an internal fault", "no", "no function switched off", 0],
  "152000": ["ECU internal: operating system (OSEC) detected an internal fault", "no", "no function switched off", 0],
  "154000": ["ECU internal: operating system (OSEC) detected an internal fault", "no", "no function switched off", 0],
  "182000": ["Info: converter launch control deactivated", "no", "no function switched off", 0],
  "184000": ["Info: performance reduction active", "no", "no function switched off", 0],
  "188000": ["Terminal 30 undervoltage", "no", "no function switched off", 0],
  "1A0400": ["Over-braking detected during a DCC deceleration", "no", "no function switched off", 0],
  "1A0800": ["Under-braking detected during a DCC deceleration", "no", "no function switched off", 0],
  "1B4000": ["PT-CAN message 310h outside temperature / relative time missing or invalid; RPA+ tyre temperature model can't be calculated", "no", "no function switched off", 0],
  "1B8000": ["RPA+ can't initialise: not enough calibration values collected, tyres unsuitable for RPA+", "no", "no function switched off", 0],
  "1C0001": ["Pressure sensor FL electrical fault", "no", "wheel pressure FL marked invalid", 0],
  "1C0002": ["Pressure sensor FL electrical fault", "no", "wheel pressure FL marked invalid", 0],
  "1C0004": ["Pressure sensor FL electrical fault", "no", "no function switched off", 0],
  "1C0008": ["Pressure sensor FL p1 gradient fault", "no", "no function switched off", 0],
  "1C0020": ["Pressure sensor FL front-axle plausibility", "no", "no function switched off", 0],
  "1C0040": ["Pressure sensor FL implausible", "no", "wheel pressure FL marked invalid", 0],
  "1C0080": ["Pressure sensor FL, fault bit 7 (no SGBD text)", "no", "no function switched off", 0],
  "1C0100": ["Pressure sensor FL electrical fault", "no", "wheel pressure FL marked invalid", 0],
  "1C0200": ["Pressure sensor FL electrical fault", "no", "wheel pressure FL marked invalid", 0],
  "1C0400": ["Pressure sensor FL electrical fault", "no", "no function switched off", 0],
  "1C0800": ["Pressure sensor FL implausible", "no", "wheel pressure FL marked invalid", 0],
  "1C1000": ["Pressure sensor FL implausible", "no", "wheel pressure FL marked invalid", 0],
  "1C4000": ["Pressure sensor FL plausibility fine-tuning fault", "no", "no function switched off", 0],
  "1C8000": ["Pressure sensor FL hydraulic leak, front axle", "no", "ASR / MSR + brake TCS, DSC, brake assist off (no ABS lamp)", 14],
  "1D0001": ["Pressure sensor FR electrical fault", "no", "wheel pressure FR marked invalid", 0],
  "1D0002": ["Pressure sensor FR electrical fault", "no", "wheel pressure FR marked invalid", 0],
  "1D0004": ["Pressure sensor FR electrical fault", "no", "no function switched off", 0],
  "1D0008": ["Pressure sensor FR p1 gradient fault", "no", "no function switched off", 0],
  "1D0020": ["Pressure sensor FR front-axle plausibility", "no", "no function switched off", 0],
  "1D0040": ["Pressure sensor FR implausible", "no", "wheel pressure FR marked invalid", 0],
  "1D0080": ["Pressure sensor FR, fault bit 7 (no SGBD text)", "no", "no function switched off", 0],
  "1D0100": ["Pressure sensor FR electrical fault", "no", "wheel pressure FR marked invalid", 0],
  "1D0200": ["Pressure sensor FR electrical fault", "no", "wheel pressure FR marked invalid", 0],
  "1D0400": ["Pressure sensor FR electrical fault", "no", "no function switched off", 0],
  "1D0800": ["Pressure sensor FR implausible", "no", "wheel pressure FR marked invalid", 0],
  "1D1000": ["Pressure sensor FR implausible", "no", "wheel pressure FR marked invalid", 0],
  "1D4000": ["Pressure sensor FR plausibility fine-tuning fault", "no", "no function switched off", 0],
  "1D8000": ["Pressure sensor FL hydraulic leak, front axle", "no", "ASR / MSR + brake TCS, DSC, brake assist off (no ABS lamp)", 14],
  "1E0001": ["Pressure sensor RL electrical fault", "no", "wheel pressure RL marked invalid", 0],
  "1E0002": ["Pressure sensor RL electrical fault", "no", "wheel pressure RL marked invalid", 0],
  "1E0004": ["Pressure sensor RL electrical fault", "no", "no function switched off", 0],
  "1E0008": ["Pressure sensor RL p1 gradient fault", "no", "no function switched off", 0],
  "1E0020": ["Pressure sensor RL rear-axle plausibility", "no", "no function switched off", 0],
  "1E0040": ["Pressure sensor RL implausible", "no", "wheel pressure RL marked invalid", 0],
  "1E0080": ["Pressure sensor RL, fault bit 7 (no SGBD text)", "no", "no function switched off", 0],
  "1E0100": ["Pressure sensor RL electrical fault", "no", "wheel pressure RL marked invalid", 0],
  "1E0200": ["Pressure sensor RL electrical fault", "no", "wheel pressure RL marked invalid", 0],
  "1E0400": ["Pressure sensor RL electrical fault", "no", "no function switched off", 0],
  "1E0800": ["Pressure sensor RL implausible", "no", "wheel pressure RL marked invalid", 0],
  "1E1000": ["Pressure sensor RL implausible", "no", "wheel pressure RL marked invalid", 0],
  "1E4000": ["Pressure sensor RL plausibility fine-tuning fault", "no", "no function switched off", 0],
  "1E8000": ["Pressure sensor RL hydraulic leak, rear axle", "no", "ASR / MSR + brake TCS, DSC, brake assist off (no ABS lamp)", 14],
  "1F0001": ["Pressure sensor RR electrical fault", "no", "wheel pressure RR marked invalid", 0],
  "1F0002": ["Pressure sensor RR electrical fault", "no", "wheel pressure RR marked invalid", 0],
  "1F0004": ["Pressure sensor RR electrical fault", "no", "no function switched off", 0],
  "1F0008": ["Pressure sensor RR p1 gradient fault", "no", "no function switched off", 0],
  "1F0020": ["Pressure sensor RR rear-axle plausibility", "no", "no function switched off", 0],
  "1F0040": ["Pressure sensor RR implausible", "no", "wheel pressure RR marked invalid", 0],
  "1F0080": ["Pressure sensor RR, fault bit 7 (no SGBD text)", "no", "no function switched off", 0],
  "1F0100": ["Pressure sensor RR electrical fault", "no", "wheel pressure RR marked invalid", 0],
  "1F0200": ["Pressure sensor RR electrical fault", "no", "wheel pressure RR marked invalid", 0],
  "1F0400": ["Pressure sensor RR electrical fault", "no", "no function switched off", 0],
  "1F0800": ["Pressure sensor RR implausible", "no", "wheel pressure RR marked invalid", 0],
  "1F1000": ["Pressure sensor RR implausible", "no", "wheel pressure RR marked invalid", 0],
  "1F4000": ["Pressure sensor RR plausibility fine-tuning fault", "no", "no function switched off", 0],
  "1F8000": ["Pressure sensor RL hydraulic leak, rear axle", "no", "ASR / MSR + brake TCS, DSC, brake assist off (no ABS lamp)", 14],
  "2000001": ["PT-CAN DME/DDE_1 torque 1 message 168 missing (timeout)", "no", "ASR / MSR + brake TCS, DSC, brake assist off (no ABS lamp); sets 0xA0008", 14],
  "2000002": ["PT-CAN DME/DDE_1 torque 1 message 168 missing (alive counter)", "no", "ASR / MSR + brake TCS, DSC, brake assist off (no ABS lamp); sets 0xA0008", 14],
  "2000004": ["PT-CAN DME/DDE_1 torque 1 message 168 missing (checksum)", "no", "ASR / MSR + brake TCS, DSC, brake assist off (no ABS lamp); sets 0xA0008", 14],
  "2000008": ["PT-CAN DME/DDE_2 torque 2 message 169 missing (timeout)", "no", "ASR / MSR + brake TCS, DSC, brake assist off (no ABS lamp); sets 0xA0008", 14],
  "2000010": ["PT-CAN DME/DDE_2 torque 2 message 169 missing (alive counter)", "no", "ASR / MSR + brake TCS, DSC, brake assist off (no ABS lamp); sets 0xA0008", 14],
  "2000020": ["PT-CAN DME/DDE_2 torque 2 message 169 missing (checksum)", "no", "ASR / MSR + brake TCS, DSC, brake assist off (no ABS lamp); sets 0xA0008", 14],
  "2000040": ["PT-CAN DME/DDE_3 torque 3 message 170 missing (timeout)", "no", "ASR / MSR + brake TCS, DSC, brake assist off (no ABS lamp); sets 0xA0008", 14],
  "2000080": ["PT-CAN DME/DDE_3 torque 3 message 170 missing (alive counter)", "no", "ASR / MSR + brake TCS, DSC, brake assist off (no ABS lamp); sets 0xA0008", 14],
  "2000100": ["PT-CAN DME/DDE_3 torque 3 message 170 missing (checksum)", "no", "ASR / MSR + brake TCS, DSC, brake assist off (no ABS lamp); sets 0xA0008", 14],
  "2000200": ["PT-CAN gearbox 1 data message 186 missing (timeout)", "no", "no function switched off; sets 0xA0010", 0],
  "2000400": ["PT-CAN gearbox 1 data message 186 missing (alive counter)", "no", "no function switched off; sets 0xA0010", 0],
  "2000800": ["PT-CAN gearbox 1 data message 186 missing (checksum)", "no", "no function switched off; sets 0xA0010", 0],
  "2001000": ["PT-CAN instrument cluster_1 outside temperature / relative time message 784 missing (timeout)", "no", "no function switched off; sets 0xB0004", 0],
  "2002000": ["PT-CAN instrument cluster_2 mileage message 816 missing (timeout)", "no", "no function switched off; sets 0xB0004", 0],
  "2004000": ["PT-CAN gateway_1 terminal status message 304 missing (timeout)", "no", "no function switched off (recorded only)", 0],
  "2008000": ["PT-CAN gateway_1 terminal status message 304 missing (alive counter)", "no", "no function switched off (recorded only)", 0],
  "2010001": ["PT-CAN gateway_1 terminal status message 304 missing (checksum)", "no", "no function switched off (recorded only)", 0],
  "2010100": ["CAN DME/DDE: engine torque cannot be set (checksum)", "no", "ASR / MSR + brake TCS, DSC, brake assist off (no ABS lamp); sets 0xB0040", 14],
  "2010200": ["CAN DME/DDE engine torque signal fault (checksum)", "no", "ASR / MSR + brake TCS, DSC, brake assist off (no ABS lamp); sets 0xA0020", 14],
  "2010400": ["CAN DME/DDE signal fault (checksum)", "no", "ASR / MSR + brake TCS, DSC, brake assist off (no ABS lamp); sets 0xA0020", 14],
  "2010800": ["CAN DME/DDE message implausible (checksum)", "no", "ASR / MSR + brake TCS, DSC, brake assist off (no ABS lamp); sets 0xB0010", 14],
  "2011000": ["PT-CAN VIN timeout, message 896 missing (timeout)", "no", "ASR / MSR + brake TCS, DSC, brake assist off (no ABS lamp); sets 0xB0002", 14],
  "2012000": ["PT-CAN VIN wrong / ECU not initialised", "no", "ASR / MSR + brake TCS, DSC, brake assist off (no ABS lamp); sets 0xB0002", 14],
  "2014000": ["PT-CAN VIN invalid", "no", "ASR / MSR + brake TCS, DSC, brake assist off (no ABS lamp); sets 0xB0002", 14],
  "2020002": ["PT-CAN timeout: message 944 (reverse gear status) missing (timeout)", "no", "no function switched off; sets 0xA0010", 0],
  "2030008": ["PT-CAN message 776 MSA status missing (timeout)", "no", "no function switched off (recorded only)", 0],
  "2030010": ["PT-CAN message 776 MSA status missing (checksum)", "no", "no function switched off (recorded only)", 0],
  "2030020": ["PT-CAN message 776 MSA status missing (alive counter)", "no", "no function switched off (recorded only)", 0],
  "3000001": ["F-CAN sensor cluster_1 message 205 missing (timeout)", "no", "ASR / MSR + brake TCS, DSC, brake assist off (no ABS lamp); yaw / lateral accel + longitudinal accel untrusted; sets 0xA1000", 30],
  "3000002": ["F-CAN sensor cluster_1 message 205 missing (alive counter)", "no", "ASR / MSR + brake TCS, DSC, brake assist off (no ABS lamp); yaw / lateral accel + longitudinal accel untrusted; sets 0xA1000", 30],
  "3000004": ["F-CAN sensor cluster_1 message 205 missing (checksum)", "no", "ASR / MSR + brake TCS, DSC, brake assist off (no ABS lamp); yaw / lateral accel + longitudinal accel untrusted; sets 0xA1000", 30],
  "3000008": ["F-CAN sensor cluster_2 message 209 missing (timeout)", "no", "ASR / MSR + brake TCS, DSC, brake assist off (no ABS lamp); yaw / lateral accel + longitudinal accel untrusted; sets 0xA1000", 30],
  "3000010": ["F-CAN sensor cluster_2 message 209 missing (alive counter)", "no", "ASR / MSR + brake TCS, DSC, brake assist off (no ABS lamp); yaw / lateral accel + longitudinal accel untrusted; sets 0xA1000", 30],
  "3000020": ["F-CAN sensor cluster_2 message 209 missing (checksum)", "no", "ASR / MSR + brake TCS, DSC, brake assist off (no ABS lamp); yaw / lateral accel + longitudinal accel untrusted; sets 0xA1000", 30],
  "3000040": ["F-CAN sensor cluster_3 message 212 missing (timeout)", "no", "ASR / MSR + brake TCS, DSC, brake assist off (no ABS lamp); yaw / lateral accel + longitudinal accel untrusted; sets 0xA1000", 30],
  "3000080": ["F-CAN sensor cluster_3 message 212 missing (alive counter)", "no", "ASR / MSR + brake TCS, DSC, brake assist off (no ABS lamp); yaw / lateral accel + longitudinal accel untrusted; sets 0xA1000", 30],
  "3000100": ["F-CAN sensor cluster_3 message 212 missing (checksum)", "no", "ASR / MSR + brake TCS, DSC, brake assist off (no ABS lamp); yaw / lateral accel + longitudinal accel untrusted; sets 0xA1000", 30],
  "3000200": ["F-CAN steering angle sensor (top) message 200 or 201 missing (timeout)", "no", "ASR / MSR + brake TCS, DSC, brake assist off (no ABS lamp); yaw / lateral accel + steering untrusted; sets 0xA0040", 30],
  "3000400": ["F-CAN steering angle sensor (top) message 200 or 201 missing (alive counter)", "no", "ASR / MSR + brake TCS, DSC, brake assist off (no ABS lamp); yaw / lateral accel + steering untrusted; sets 0xA0040", 30],
  "3000800": ["F-CAN steering angle sensor (top) message 200 or 201 missing (checksum)", "no", "ASR / MSR + brake TCS, DSC, brake assist off (no ABS lamp); yaw / lateral accel + steering untrusted; sets 0xA0040", 30],
  "3010020": ["F-CAN SZL serial number wrong", "no", "ASR / MSR + brake TCS, DSC, brake assist off (no ABS lamp); yaw / lateral accel + steering untrusted; sets 0xB0400", 30],
  "3010040": ["F-CAN SZL serial number invalid", "no", "ASR / MSR + brake TCS, DSC, brake assist off (no ABS lamp); yaw / lateral accel + steering untrusted; sets 0xB0400", 30],
  "3010080": ["F-CAN SZL coding fault", "no", "ASR / MSR + brake TCS, DSC, brake assist off (no ABS lamp); yaw / lateral accel + steering untrusted; sets 0xB0400", 30],
  "3010100": ["F-CAN SZL steering angle sensor: synchronisation with sub-processor impossible", "no", "no function switched off (recorded only)", 0],
  "3010200": ["F-CAN SZL steering angle sensor: connection test to the PDA failed", "no", "no function switched off (recorded only)", 0],
  "3010400": ["F-CAN SZL steering angle sensor: ambient light too bright", "no", "no function switched off (recorded only)", 0],
  "3010800": ["F-CAN SZL steering angle sensor: no reference track found", "no", "no function switched off (recorded only)", 0],
  "3011000": ["F-CAN SZL steering angle sensor: reference track spacing out of tolerance", "no", "no function switched off (recorded only)", 0],
  "3012000": ["F-CAN SZL steering angle sensor: illegal code", "no", "no function switched off (recorded only)", 0],
  "3014000": ["F-CAN SZL steering angle sensor: angle jump too large", "no", "no function switched off (recorded only)", 0],
  "3018000": ["F-CAN SZL steering angle sensor: measuring range exceeded (turn overflow)", "no", "no function switched off (recorded only)", 0],
  "3020001": ["F-CAN SZL steering angle sensor: angle verification by main and sub failed", "no", "no function switched off (recorded only)", 0],
  "3020002": ["F-CAN SZL steering angle sensor: not calibrated, EEPROM fault (after terminal 30 connect)", "no", "no function switched off (recorded only)", 0],
  "3020004": ["F-CAN SZL steering angle sensor: internal software fault (LWS_BelZeit_0)", "no", "no function switched off (recorded only)", 0],
  "3020008": ["F-CAN SZL steering angle sensor: sub steering angle fault (LWS_VglAbwurf)", "no", "no function switched off (recorded only)", 0],
  "3020010": ["F-CAN SZL steering angle sensor: EEPROM data fault (LWS_CRCFehlInCDB)", "no", "no function switched off (recorded only)", 0],
  "3020020": ["F-CAN SZL steering angle sensor: undervoltage info, RAM area fault (LWS_CRCRamSave)", "no", "no function switched off (recorded only)", 0],
  "3020040": ["F-CAN SZL steering angle sensor: code disc faulty (LWS_Winkelpraediktion)", "no", "no function switched off (recorded only)", 0],
  "3020080": ["F-CAN SZL steering angle sensor: connection to sub faulty (LWS_TimeoutSubCom)", "no", "no function switched off (recorded only)", 0],
  "3020100": ["F-CAN SZL steering angle sensor: terminal 30 start-up time too long (LWS_BelTimeout)", "no", "no function switched off (recorded only)", 0],
  "3020200": ["F-CAN SZL steering angle sensor: sub communication fault (LWS_TimeoutSub)", "no", "no function switched off (recorded only)", 0],
  "3020400": ["F-CAN SZL steering angle sensor: zero-point data faulty (LWS_KeinAbgleich)", "no", "no function switched off (recorded only)", 0],
  "3020800": ["F-CAN SZL steering angle sensor: general sensor fault (LWS_ERROR)", "no", "no function switched off (recorded only)", 0],
  "3021000": ["F-CAN SZL steering angle sensor: no reference track found (LWS_REF_NOTFOUND)", "no", "no function switched off (recorded only)", 0],
  "3022000": ["F-CAN SZL steering angle sensor: RAM fault (LWS_CRCSaveRamCopy)", "no", "no function switched off (recorded only)", 0],
  "3024000": ["F-CAN SZL steering angle sensor: zero-point CRC fault", "no", "no function switched off (recorded only)", 0],
  "3028000": ["F-CAN SZL steering angle sensor: zero-point data CRC fault (LWS_CRCLwsNullShw)", "no", "no function switched off (recorded only)", 0],
  "3030001": ["F-CAN SZL steering angle sensor: configuration data CRC fault (LWS_CRCLwsShw)", "no", "no function switched off (recorded only)", 0],
  "3030002": ["F-CAN SZL steering angle sensor: EEPROM fault (LWS_TimeoutEEPROM)", "no", "no function switched off (recorded only)", 0],
  "3030004": ["F-CAN SZL EEPROM faulty, processor faulty", "no", "no function switched off (recorded only)", 0],
  "3030008": ["F-CAN SZL EEPROM faulty, internal auto-coding fault", "no", "no function switched off (recorded only)", 0],
  "3030010": ["F-CAN SZL undervoltage, battery below 8.5 V", "no", "no function switched off (recorded only)", 0],
  "3030020": ["F-CAN SZL overvoltage, battery above 16.5 V", "no", "no function switched off (recorded only)", 0],
  "3030040": ["Cruise/ACC stalk switch stuck (all push switches): mechanical fault, contact", "no", "no function switched off (recorded only)", 0],
  "3030080": ["Cruise/ACC stalk switch implausible: illegal combination with the cruise switch", "no", "no function switched off (recorded only)", 0],
  "3030100": ["Cruise/ACC stalk switch electrical fault", "no", "no function switched off (recorded only)", 0],
  "3030200": ["Wiper switch stuck (all push switches): mechanical fault, contact", "no", "no function switched off (recorded only)", 0],
  "3030400": ["Wiper switch implausible: illegal combination", "no", "no function switched off (recorded only)", 0],
  "3030800": ["Wiper switch electrical fault", "no", "no function switched off (recorded only)", 0],
  "3031000": ["Steering wheel MFL: mechanical fault, contact", "no", "no function switched off (recorded only)", 0],
  "3040400": ["F-CAN SZL steering angle sensor undervoltage detected", "no", "no function switched off (recorded only)", 0],
  "3040800": ["F-CAN SZL steering angle sensor overvoltage detected", "no", "no function switched off (recorded only)", 0],
};

const IDENT_LEN = { 0x80: 29, 0x8F: 30, 0x90: 7, 0x94: 30, 0x99: 4 };
const IDENT_SRC = { 0x80: "EEPROM block 10 +0x1A", 0x8F: "EEPROM block 0 +0", 0x90: "EEPROM block 10 +0x37",
                    0x94: "fixed block", 0x99: "EEPROM block 10 +0x16" };
const SW_IDENT_94 = [0x0c, 0x41, 0x4e, 0x5f, 0x42, 0x42, 0x46, 0x30, 0x30, 0x30, 0x33, 0x38, 0x20,
                     0x90, 0x00, 0x0e, 0x00, 0x1d, 0x07, 0x14, 0x0a, 0x1d, 0x00, 0x03, 0x00, 0x00, 0x00, 0x82, 0x01, 0x01];

// Per-DTC ABS-lamp verdict from its candidate internal faults: "yes" / "no" / "depends" / "?".
function dtcLamp(faults, table = FAULTINFO) {
  const v = faults.map(f => (table[f] || [])[1] || "?");
  if (!v.length) return "?";
  if (v.every(x => x === "yes")) return "yes";
  if (v.every(x => x === "no")) return "no";
  if (v.includes("yes")) return "depends";
  return v.includes("no") ? "no" : "?";
}
// ---- System status: which functions the stored / present faults switch off ----
// Each check is a test on one internal fault code and its FAULTINFO row [meaning, lamp, effect].
// A DTC can stand for several internal faults; a check counts as certain only when every
// candidate behind the DTC trips it, and as possible when only some do.
const isAbsOff = (f, i) => i[1] === "yes";
const STATUS_FUNCS = [
  { key: "abs", name: "ABS", test: isAbsOff,
    okNote: "no fault that switches ABS off", offNote: "ABS off, ABS lamp (pin 44) on" },
  { key: "tcs", name: "Traction control (brake TCS + ASR)",
    test: (f, i) => isAbsOff(f, i) || /brake TCS( \+ ASR)? off/.test(i[2] || ""),
    okNote: "no fault that switches it off (0x5BA mode 0 only stops the engine-torque cut)",
    offNote: "brake TCS / ASR off; counted off whenever ABS is off" },
  { key: "sens", name: "Yaw / lateral accel / steering sensors",
    test: (f, i) => /untrusted/.test(i[2] || ""),
    okNote: "trusted", offNote: "marked untrusted (expected until a steering zero cal; see Sensor cal)" },
  { key: "hba", name: "Brake assist", test: f => f === "110004" || f === "110400" || f === "150004",
    okNote: "no brake-assist or master-pressure fault", offNote: "brake-assist or master-pressure fault" },
];
// Hardware groups, by the internal fault code's group digits.
const STATUS_PARTS = [
  ["Wheel speed FL", /^2[0-9A-F]{4}$/], ["Wheel speed FR", /^3[0-9A-F]{4}$/],
  ["Wheel speed RL", /^4[0-9A-F]{4}$/], ["Wheel speed RR", /^5[0-9A-F]{4}$/],
  ["Wheel pressure FL", /^1C/], ["Wheel pressure FR", /^1D/], ["Wheel pressure RL", /^1E/], ["Wheel pressure RR", /^1F/],
  ["Master pressure", /^15[0-9A-F]{4}$/], ["Pump / valve relay", /^6[0-9A-F]{4}$/],
  ["Valve drivers", /^7[0-9A-F]{4}$/], ["ECU internal", /^1[0-9A-F]{4}$/],
  ["Hydraulics / USV", /^8[0-9A-F]{4}$/], ["Brake switch / fluid", /^9[0-9A-F]{4}$/],
  ["CAN", /^[AB][0-9A-F]{4}$/], ["Coding", /^C[0-9A-F]{4}$/], ["Steering", /^12[0-9A-F]{4}$/],
];
// M3: the same checks on the measured effect flags (M3_FAULTINFO [3]).
const m3has = bit => (f, i) => ((i[3] || 0) & bit) !== 0;
const M3_STATUS_FUNCS = [
  { key: "abs", name: "ABS", test: m3has(1 | 32),
    okNote: "no fault that switches ABS off", offNote: "ABS off, ABS warning lamp on (sent to the cluster on CAN)" },
  { key: "tcs", name: "Traction control (ASR / MSR + brake TCS)", test: m3has(2),
    okNote: "no fault that switches it off", offNote: "ASR / MSR and brake TCS off; off whenever ABS is off" },
  { key: "dsc", name: "DSC (stability control)", test: m3has(4),
    okNote: "no fault that switches it off (the DSC button still can)", offNote: "DSC off" },
  { key: "sens", name: "Yaw / lateral accel / steering sensors", test: m3has(16),
    okNote: "trusted", offNote: "marked untrusted" },
  { key: "hba", name: "Brake assist (DBC)", test: m3has(8),
    okNote: "no fault that switches it off", offNote: "brake assist off" },
];
const m3cls3 = f => f.length === 7 && f[0] === "3" ? parseInt(f.slice(1), 16) : -1;
const M3_STATUS_PARTS = [
  ["Wheel speed FL", /^2[0-9A-F]{4}$/], ["Wheel speed FR", /^3[0-9A-F]{4}$/],
  ["Wheel speed RL", /^4[0-9A-F]{4}$/], ["Wheel speed RR", /^5[0-9A-F]{4}$/],
  ["Wheel pressure FL", /^1C[0-9A-F]{4}$/], ["Wheel pressure FR", /^1D[0-9A-F]{4}$/],
  ["Wheel pressure RL", /^1E[0-9A-F]{4}$/], ["Wheel pressure RR", /^1F[0-9A-F]{4}$/],
  ["Master pressure", /^11[0-9A-F]{4}$/], ["Yaw / lateral accel", /^10[0-9A-F]{4}$/],
  ["Longitudinal accel", /^D[0-9A-F]{4}$/],
  ["Sensor cluster", f => /^F[0-9A-F]{4}$|^A[148]000$/.test(f) || (m3cls3(f) >= 0 && m3cls3(f) < 0x200)],
  ["Steering", f => /^12[0-9A-F]{4}$|^A0040$/.test(f) || m3cls3(f) >= 0x200],
  ["Pump / valve relay", /^6[0-9A-F]{4}$/], ["Valves", /^7[0-9A-F]{4}$/],
  ["ECU internal", /^1[0-9A-F]{4}$|^15[0-9A-F]{4}$/], ["Supply / NVM", /^8[0-9A-F]{4}$/],
  ["Brake switch / fluid", /^9[0-9A-F]{4}$/],
  ["CAN", f => (/^[AB][0-9A-F]{4}$/.test(f) && !/^A[148]000$|^A0040$/.test(f)) || /^2[0-9A-F]{6}$/.test(f)],
  ["Coding", /^C[0-9A-F]{4}$/],
];
const STATE_RANK = { ok: 0, stored: 1, maybe: 2, off: 3 };

// dtcs: the Module.readDtcs() list. Returns per-function and per-part states:
//   off = a present fault certainly trips it, maybe = a present fault may, stored = only a
//   stored (not present) fault trips it, ok = nothing does. Untraced faults are listed apart.
function systemStatus(dtcs, target = "z4") {
  const FUNCS = target === "m3" ? M3_STATUS_FUNCS : STATUS_FUNCS;
  const PARTS = target === "m3" ? M3_STATUS_PARTS : STATUS_PARTS;
  const worse = (a, b) => STATE_RANK[b] > STATE_RANK[a] ? b : a;
  const judge = (d, test) => {
    const hits = d.faults.filter((f, k) => test(f, d.info[k] || []));
    if (!hits.length) return null;
    const present = (d.status & 0x40) !== 0;
    return !present ? "stored" : hits.length === d.faults.length ? "off" : "maybe";
  };
  const funcs = FUNCS.map(c => {
    let state = "ok"; const why = [];
    dtcs.forEach(d => { const s = judge(d, c.test); if (s) { state = worse(state, s); why.push({ dtc: d.dtc, state: s }); } });
    return { key: c.key, name: c.name, state, why, note: state === "ok" ? c.okNote : c.offNote };
  });
  const parts = PARTS.map(([name, re]) => {
    let state = "ok"; const why = [];
    const hit = typeof re === "function" ? re : f => re.test(f);
    dtcs.forEach(d => { const s = judge(d, hit); if (s) { state = worse(state, s); why.push({ dtc: d.dtc, state: s }); } });
    return { name, state, why };
  });
  // DTCs with no decode, or with a candidate fault whose effect was never traced
  const untraced = dtcs.filter(d => !d.faults.length || d.info.some(i => (i || [])[1] === "?")).map(d => d.dtc);
  return { funcs, parts, untraced };
}

const NRCN = {0x10:"generalReject",0x11:"serviceNotSupported",0x12:"subFuncNotSupported",0x13:"wrongLength",0x22:"conditionsNotCorrect",0x31:"requestOutOfRange",0x33:"securityAccessDenied",0x35:"invalidKey",0x78:"responsePending"};
const TGT=0x29, sleep=ms=>new Promise(r=>setTimeout(r,ms));
class KwpError extends Error{constructor(nrc,sid){super(`NRC 0x${nrc.toString(16)} ${NRCN[nrc]||'?'}`+(sid!==undefined?` (7F ${sid.toString(16).padStart(2,'0').toUpperCase()} ${nrc.toString(16).padStart(2,'0').toUpperCase()})`:''));this.nrc=nrc;this.sid=sid;}}

// ---- key algorithms (ported from kwp.py / kline_ident) ----
const ror16 = (v, n) => ((v >>> n) | (v << (16 - n))) & 0xFFFF;

function bitrev16(v) {
  let r = 0;
  for (let i = 0; i < 16; i++) r |= ((v >> i) & 1) << (15 - i);
  return r & 0xFFFF;
}

const ktSeedrev = s => (bitrev16(s) ^ ror16(s, 5)) & 0xFFFF;

function ktCcpKey(seed, c) {
  const s = seed & 0xFFFF, ns = (~s) & 0xFFFF;
  let res = 0;
  for (let i = 0; i < 4; i++) {
    const b = i * 4;
    res |= ((s >> b) & 1) << (b + 2);
    res |= ((s >> (b + 2)) & 1) << b;
    res |= ((ns >> (b + 1)) & 1) << (b + 1);
    res |= ((ns >> (b + 3)) & 1) << (b + 3);
  }
  res = (res ^ ror16(s, 5)) & 0xFFFF;
  let acc = 0;
  for (let i = 0; i < 13; i++) {
    acc = (acc ^ (((res & (0xF << i)) << ((res >> i) & 0xF)) >>> 0)) >>> 0;
  }
  acc = (acc ^ (acc >>> 16)) >>> 0;
  return (res ^ acc ^ c) & 0xFFFF;
}

function ktCodingKey(seed, c) {
  const X = ror16(seed, 3);
  let res = 0;
  for (let i = 0; i < 8; i++) {
    const a = 15 - i, b = 7 - i;
    if (((X >> i) & 1) ^ ((X >> (i + 8)) & 1)) {
      res |= ((X >> a) & 1) << b;
      res |= ((X >> b) & 1) << a;
    } else {
      res |= ((~X >> a) & 1) << a;
      res |= ((~X >> b) & 1) << b;
    }
  }
  return (res ^ c) & 0xFFFF;
}

// MD5, for the M3 level-5 Authentisierung (Web Crypto has no MD5). Input and output
// are byte arrays. Verified against the RFC vectors and kwp.py in test_kwp.js.
function md5(input) {
  const s = [7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22,
             5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20,
             4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23,
             6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21];
  const K = new Uint32Array(64);
  for (let i = 0; i < 64; i++) K[i] = Math.floor(Math.abs(Math.sin(i + 1)) * 2 ** 32) >>> 0;
  let a0 = 0x67452301, b0 = 0xefcdab89, c0 = 0x98badcfe, d0 = 0x10325476;
  const msg = Array.from(input), bits = msg.length * 8;
  msg.push(0x80);
  while (msg.length % 64 !== 56) msg.push(0);
  for (let i = 0; i < 4; i++) msg.push((bits >>> (8 * i)) & 0xff);
  for (let i = 0; i < 4; i++) msg.push((Math.floor(bits / 2 ** 32) >>> (8 * i)) & 0xff);
  const rotl = (x, c) => (x << c) | (x >>> (32 - c));
  for (let off = 0; off < msg.length; off += 64) {
    const M = new Uint32Array(16);
    for (let i = 0; i < 16; i++) {
      M[i] = (msg[off + i * 4]) | (msg[off + i * 4 + 1] << 8) |
             (msg[off + i * 4 + 2] << 16) | (msg[off + i * 4 + 3] << 24);
    }
    let A = a0, B = b0, C = c0, D = d0;
    for (let i = 0; i < 64; i++) {
      let F, g;
      if (i < 16) { F = (B & C) | (~B & D); g = i; }
      else if (i < 32) { F = (D & B) | (~D & C); g = (5 * i + 1) % 16; }
      else if (i < 48) { F = B ^ C ^ D; g = (3 * i + 5) % 16; }
      else { F = C ^ (B | ~D); g = (7 * i) % 16; }
      F = (F + A + K[i] + M[g]) >>> 0;
      A = D; D = C; C = B;
      B = (B + rotl(F, s[i])) >>> 0;
    }
    a0 = (a0 + A) >>> 0; b0 = (b0 + B) >>> 0; c0 = (c0 + C) >>> 0; d0 = (d0 + D) >>> 0;
  }
  const out = new Uint8Array(16);
  [a0, b0, c0, d0].forEach((h, j) => { for (let i = 0; i < 4; i++) out[j * 4 + i] = (h >>> (8 * i)) & 0xff; });
  return out;
}

// ---- Web Serial transport ----
class WebSerialKwp {
  // proto "kwp"  = K-line KWP2000* (8E1, DTR low, B8 header, XOR checksum)  -> Z4 GT3
  // proto "fast" = BMW-FAST / D-CAN (8N1, DTR high, 0x80|len header, sum)   -> M3 (to confirm on hardware)
  constructor(baud, proto) {
    this.baud = baud;
    this.proto = proto || "kwp";
    this.kind = "serial";
    this.wait = 350;
    this.rx = [];
  }

  async connect() {
    this.port = await navigator.serial.requestPort();
    const kline = this.proto === "kwp";
    await this.port.open({
      baudRate: this.baud, dataBits: 8,
      parity: kline ? "even" : "none", stopBits: 1, flowControl: "none",
    });
    try {
      // K-line holds DTR low; BMW-FAST / D-CAN holds it high
      await this.port.setSignals({ dataTerminalReady: !kline, requestToSend: false });
    } catch (e) { /* some cables ignore signal control */ }
    this._pump();
  }

  // background reader: push everything the port delivers into this.rx
  async _pump() {
    this.reader = this.port.readable.getReader();
    try {
      for (;;) {
        const { value, done } = await this.reader.read();
        if (done) break;
        if (value) for (const b of value) this.rx.push(b);
      }
    } catch (e) {
      /* port closed */
    } finally {
      try { this.reader.releaseLock(); } catch (e) {}
    }
  }

  xor(a) {
    let x = 0;
    for (const b of a) x ^= b;
    return x & 0xFF;
  }

  sum(a) {
    let s = 0;
    for (const b of a) s = (s + b) & 0xFF;
    return s;
  }

  frame(p) {
    if (this.proto === "fast") {
      // BMW-FAST: [0x80|len] [tgt] [0xF1] data... [sum]
      const f = [0x80 | p.length, TGT, 0xF1, ...p];
      f.push(this.sum(f));
      return Uint8Array.from(f);
    }
    // K-line KWP2000*: [0xB8] [tgt] [0xF1] [len] data... [xor]
    const f = [0xB8, TGT, 0xF1, p.length, ...p];
    f.push(this.xor(f));
    return Uint8Array.from(f);
  }

  async request(p) {
    const req = this.frame(p);
    this.rx.length = 0;
    const w = this.port.writable.getWriter();
    await w.write(req);
    w.releaseLock();

    // wait for the response to arrive and settle (quiet gap), then parse
    const start = Date.now();
    let last = 0, stable = Date.now();
    while (Date.now() - start < this.wait + p.length * 6) {
      await sleep(20);
      if (this.rx.length !== last) {
        last = this.rx.length;
        stable = Date.now();
      } else if (this.rx.length > req.length && Date.now() - stable > 70) {
        break;
      }
    }

    let rx = this.rx.slice();
    // single-wire lines echo the request; drop it if present
    if (rx.length >= req.length && req.every((b, i) => rx[i] === b)) rx = rx.slice(req.length);
    let body;
    if (this.proto === "fast") {
      // response: [0x80|len] [0xF1] [tgt] body... [sum]
      body = rx.length >= 4 ? rx.slice(3, rx.length - 1) : rx;
    } else {
      body = (rx.length >= 5 && rx[0] === 0xB8) ? rx.slice(4, rx.length - 1) : rx;
    }
    if (body.length && body[0] === 0x7F) throw new KwpError(body[2] || 0, body[1]);
    return body;
  }

  async close() {
    try { await this.reader.cancel(); } catch (e) {}
    try { await this.port.close(); } catch (e) {}
  }
}

// ---- JS mock (mirrors kwp.py MockKwp) ----
class MockKwp {
  constructor(target) {
    this.kind = "mock";
    this.m3 = target === "m3";
    this.m3coding = [0x8F, 0x03, 0x00, 0xAB, 0xE6, 0xCD, 0xA6, 0x80, 0x40, 0xB3, 0x03, 0xE5, 0xE4, 0x7A, 0x20, 0x00, 0x00, 0x00,
                     0x00, 0x00, 0x80, ...new Array(27).fill(0)];   // the M3 reference coding: E92 EU manual
    this.session = 0x81;
    this.sec = 0;
    this.ee = new Uint8Array(0x400);
    this.ee[0xFA] = 0xFA;                 // bench coding checksum (test pattern)
    this.rout = {};
    this.dtcs = [[0x5E, 0x59, 0x60], [0x5E, 0x1F, 0x60], [0x5E, 0x1E, 0x60]];
  }

  async connect() {}

  async request(p) {
    const s = p[0];
    if (s === 0x10) {                     // start diagnostic session
      this.session = p[1];
      return [0x50, p[1]];
    }
    if (s === 0x27) {                     // security access
      const sub = p[1];
      if (sub === 0x03 || sub === 0xFB || sub === 0xFD) return [0x67, sub, 0x12, 0x34];  // seed
      this.sec = { 4: 0x03, 0xFC: 0x7E, 0xFE: 0x7F }[sub] || this.sec;                   // key: mock grants
      return [0x67, sub];
    }
    if (s === 0x1A) {                     // read ECU identification
      const id = p[1];
      if (id === 0x94) return [0x5A, 0x94, ...SW_IDENT_94];
      if (id === 0x89) return [0x5A, 0x89, 0x00, 0xB4, 0x00, 0x00];   // level-5 W564 = last 4 bytes
      const n = IDENT_LEN[id];
      if (n === undefined) throw new KwpError(0x12);
      const blk = new Array(n).fill(0);            // EEPROM-backed blocks: content not on file
      if (id === 0x80) blk.splice(2, 4, 0x06, 0x76, 0x91, 0x62);   // part number 6769162, packed BCD at bytes 2..5
      return [0x5A, id, ...blk];
    }
    if (s === 0x18) {                     // read DTC by status
      const o = [0x58, this.dtcs.length];
      this.dtcs.forEach(d => o.push(...d));
      return o;
    }
    if (s === 0x14) {                     // clear DTCs
      if (!(p[1] === 0xFF && (p[2] === 0xFF || p[2] === 0xFC))) throw new KwpError(0x12);
      this.dtcs = [];
      return [0x54];
    }
    if (s === 0x23) {                     // read memory by address
      const a = (p[2] << 8) | p[3], n = p[5];
      return [0x63, ...this.ee.slice(a, a + n)];
    }
    if (s === 0x3D) {                     // write memory by address
      if (this.sec !== 0x7F || this.session !== 0x87) throw new KwpError(0x33);
      this.ee[(p[2] << 8) | p[3]] = p[6];
      return [0x7D, 0, p[2], p[3], 0x03];
    }
    if (s === 0x31) {                     // start routine / level-5 auth
      if (p[1] === 0x07) return [0x71, 0x07, 0, 1, 2, 3, 4, 5, 6, 7];   // auth: random (zufall)
      if (p[1] === 0x08) return [0x71, 0x08, 0x01];                     // auth: accepted (mock grants)
      if (this.session === 0x81) throw new KwpError(0x22);
      this.rout[p[1]] = 4;
      return [0x71, p[1]];
    }
    if (s === 0x33) {                     // routine status (counts down to done)
      const r = p[1];
      if (this.m3 && this.session !== 0x87) throw new KwpError(0x22);   // M3: adjustment services, opened by 10 87 only
      if (this.rout[r] > 0) this.rout[r]--;
      const done = (this.rout[r] || 0) === 0;
      if (this.m3) {
        if (r === 0x21) { if (!done) throw new KwpError(0x23); return [0x73, r, 1]; }
        if (r !== 0x28 && r !== 0x29) throw new KwpError(0x12);
        if (this.rout[r] === undefined) return [0x73, r, 0x02];   // nothing run: the values loaded at power-up
        return [0x73, r, done ? 0x03 : 0x05];
      }
      return [0x73, r, done ? 2 : 1];
    }
    if (s === 0x30) {                     // input/output control: bleeding, valve actuation
      if (this.session === 0x81) throw new KwpError(0x22);
      if (p[1] !== 0x10 || p[2] !== 0x07 || p.length !== 8) throw new KwpError(0x12);
      return [0x70, 0x10, 0x07];
    }
    if (s === 0x22) {                     // read data by common id: 0x3000 = coding
      if (p[1] !== 0x30 || p[2] !== 0x00) throw new KwpError(0x31);
      if (this.m3) return [0x62, 0x30, 0x00, ...this.m3coding];
      return [0x62, 0x30, 0x00, this.ee[0xFA], this.ee[0xFB], this.ee[0xFC]];
    }
    if (s === 0x21) return [0x61, p[1], ...mockLive(p[1])];   // live data
    if (s === 0x3E) return [0x7E, p[1] || 0];                 // tester present
    throw new KwpError(0x11);
  }

  async close() {}
}

function mockLive(lid) {
  if (lid === 0x02) {                     // conditioned values, 16-bit BE, FFFF = invalid
    const v = [0x0190, 0, 0xFFFF, 0xFFFF, 0xFFFF, 0, 0, 0, 0, 0xFFFF], o = [];
    v.forEach(x => o.push(x >> 8, x & 0xFF));
    return o;
  }
  if (lid === 0x07) return [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];  // raw wheel speeds + pad
  return [0];
}

// ---- Brake bleeding ----
// The module bleeds with $30 InputOutputControlByLocalIdentifier on local id 0x10,
// control parameter 0x07 (short-term adjustment), one frame per actuator state:
//   30 10 07 <valves> <aux> 01 <valves> <aux>
// valves: two bits per wheel (FL bits 0-1, FR 2-3, RL 4-5, RR 6-7), aux: 0x10 = pump motor,
// 0x0F = the four switching valves, 0x00 = everything off. Each side is a 104-frame sequence;
// the default inter-frame pause is 200 ms.
// The same frames, in the same order, are the M3 SGBD's (DSC_87) jobs NA_ENTLUEFTUNG_LI_DX / _RE_DX; its
// _VA_DX / _HA_DX are the front and rear axle (sw: the circuit valves of the last frames).
const BLEED_SIDES = {
  left:  { label: "FL + RL", one: 0x11, mixed: 0xDD, sw: 0x0F },
  right: { label: "FR + RR", one: 0x44, mixed: 0x77, sw: 0x0F },
  front: { label: "FL + FR (front axle)", one: 0x05, mixed: 0xF5, sw: 0x0D },
  rear:  { label: "RL + RR (rear axle)", one: 0x50, mixed: 0x5F, sw: 0x0E },
};
function bleedSeq(side) {
  const s = BLEED_SIDES[side];
  if (!s) throw new Error("bleed side must be left, right, front or rear");
  const q = [[s.one, 0x00]];
  for (let i = 0; i < 10; i++) q.push([0x55, 0x10], [s.mixed, 0x10], [0x55, 0x10], [0x55, 0x10], [s.one, 0x10], [s.one, 0x10]);
  for (let i = 0; i < 20; i++) q.push([s.one, 0x00], [0x00, 0x00]);
  q.push([0x00, s.sw], [0x00, s.sw], [0x00, 0x00]);
  return q;
}
const bleedFrame = (v, aux) => [0x30, 0x10, 0x07, v, aux, 0x01, v, aux];
// One-shot per-wheel form, inlet + outlet valves + pump:
//   30 10 07 00 00 FF <valves> 10
const WHEEL_MASK = { FL: 0x03, FR: 0x0C, RL: 0x30, RR: 0xC0 };
const actuateFrame = (v, aux) => [0x30, 0x10, 0x07, 0x00, 0x00, 0xFF, v, aux];
// M3: duration byte 0 drives bytes 6/7 at once for 2 s (kwp_30_io_ctl; the SGBD's STEUERN_DIGITAL template). The
// FF form above is a timed test there: 2.5 s idle and busy, then the valves for 2 s.
const actuateFrameM3 = (v, aux) => [0x30, 0x10, 0x07, 0x00, 0x00, 0x00, v, aux];

// ---- M3 coding: the 48-byte NCS record of block 0x3000 ($22 30 00), index MK60_M3 C08 ----
const M3_BAUART = { 0: "E90 sedan", 1: "individual (ESM)", 3: "E92 coupe", 4: "E93 convertible", 5: "E90 Competition",
                    8: "E92 Competition", 9: "E93 Competition", 10: "E92 M3 GTS", 11: "E90 4.4 l" };
function m3CodingDecode(b) {
  if (b.length < 48) return { len: b.length, raw: b };
  let x = 0;
  for (let i = 1; i < 48; i++) x ^= b[i];
  const variant = b[1] & 0x1F, gearbox = b[2] >> 6;
  return {
    raw: b, ck: b[0], ok: b[0] === ((x + 1) & 0xFF),        // coding_checksum: (b0 - 1) ^ b1 ^ .. ^ b47 == 0
    blank: b.every(v => v === 0xFF) || b.every(v => v === 0),
    variant, variantName: M3_BAUART[variant] || "value no coding selects",
    gearbox, gearboxName: { 0: "manual", 2: "DKG" }[gearbox] || "invalid (rejected)",
    brakeFront: (b[2] >> 3) & 7, brakeRear: b[2] & 7,         // DRUCKMODELL_VA / _HA: 0 standard, 1 GTS
    steeringCurve: b[13] & 7,                                 // LENKWINKELKENNLINIE: 0 E90, 2 E92/E93
    usVehicle: !!(b[3] & 0x40), mdynamicUsa: !!(b[10] & 0x20), latEbd: !!(b[13] & 0x80),
    rpa: !!(b[3] & 0x08), msa: !!(b[20] & 0x40), dscOffAllowed: !!(b[20] & 0x80),
  };
}

// ---- M3 routine results ($33): the SGBD's ABGLEICH_V_ERGEBNIS (28 inlet valves, 29 MCI circuit valves) and
// ABGLEICH_LWS_ERGEBNIS (21 steering); 20 / 22 / 24 have no result service (33 answers 7F 33 12). ----
const M3_CAL_STATE = { 1: "no valid calibration values", 2: "valid calibration values stored", 3: "calibration done, good result",
                       4: "external error during calibration", 5: "calibration running", 6: "internal error after ignition on",
                       7: "external error after ignition on", 8: "internal error during calibration" };
const M3_CAL_CAUSE = { 0x10: "external leak", 0x20: "wheels turning", 0x30: "brake pressed",
                       0x40: "brake pressure not reached in time", 0x50: "supply voltage out of range" };
const M3_RESULT_ROUTINES = [0x21, 0x28, 0x29];
function m3CalResult(rid, st) {
  if (rid === 0x21) return { text: st === 1 ? "done" : "not done, or not started", running: false, done: st === 1, ok: st === 1 };
  if (st === 0x0F) return { text: "no inlet valves selected", running: false, done: true, ok: false };
  if (st === 0xF0) return { text: "no MCI valves selected", running: false, done: true, ok: false };
  const lo = st & 0x0F, hi = st & 0xF0;
  const text = (M3_CAL_STATE[lo] || `state ${lo}`) + (hi ? `: ${M3_CAL_CAUSE[hi] || "cause 0x" + hi.toString(16)}` : "");
  return { text, running: lo === 5, done: lo !== 5, ok: lo === 2 || lo === 3 };
}
// Human-readable actuator state for one bleeding frame.
function bleedDesc(v, aux) {
  const w = ["FL", "FR", "RL", "RR"].map((n, i) => { const b = (v >> (2 * i)) & 3; return b ? `${n}${b === 3 ? " (both)" : ""}` : null; }).filter(Boolean);
  const a = aux === 0x10 ? "pump" : (aux && !(aux & 0xF0)) ? "switching valves" : aux ? `aux 0x${aux.toString(16)}` : null;
  return [...w, a].filter(Boolean).join(", ") || "all off";
}

// ---- Module (ported) ----
class Module {
  constructor(t, keys, target, auth) {
    this.t = t;
    this.keys = keys;
    this.target = target || "z4";   // "z4" decodes DTCs via DTCMAP; "m3" via M3_DTCMAP
    this.auth = auth || {};          // M3 level-5 material: { uid, w564, key16 } (byte arrays)
  }

  // M3 level-5 Authentisierung (KWP 0x31 07 / 0x31 08). uid defaults to WinKFP's "273c";
  // w564 (null) is read per-unit from $1A 89; key16 is the 16-byte level-5 key (not stored
  // in the repo). Must run before the 0x7E unlock that gates CCP on the M3.
  async auth5(uid, w564, key16) {
    if (!key16 || key16.length !== 16) throw new Error("M3 CCP needs the 16-byte level-5 key: type it in the L5 field");
    uid = (uid && uid.length) ? uid.slice(0, 4) : [0x32, 0x37, 0x33, 0x63];   // "273c"
    await this.session(0x81).catch(() => {});   // tolerate a refusal from a stuck session
    await this.session(0x87).catch(() => {});
    if (!w564 || !w564.length) {
      const r = await this.t.request([0x1A, 0x89]);
      const d = (r.length >= 2 && r[0] === 0x5A) ? r.slice(2) : r;
      w564 = Array.from(d.slice(-4));
    }
    const rnd = await this.t.request([0x31, 0x07, 0x03, ...uid]);   // -> 71 07 <zufall:8>
    const zufall = Array.from(rnd.slice(2, 10));
    if (zufall.length !== 8) throw new Error("level-5 auth: no random from the module (31 07)");
    const data16 = [...uid.slice(0, 4), ...w564.slice(0, 4), ...zufall];   // uid || w564 || zufall
    const resp = md5([...key16, ...data16, ...key16]);                     // MD5(key || data16 || key)
    const rr = await this.t.request([0x31, 0x08, ...resp]);                // -> 71 08 01
    if (!(rr[0] === 0x71 && rr[2] === 0x01)) throw new Error("level-5 auth rejected by the module (wrong key or W564)");
    return { zufall };
  }

  async session(l) {
    await this.t.request([0x10, l]);
    return { session: `0x${l.toString(16)}` };
  }

  async unlock(l) {
    const [seedSub, keySub] = { 0x03: [0x03, 0x04], 0x7E: [0xFB, 0xFC], 0x7F: [0xFD, 0xFE] }[l];
    const b = await this.t.request([0x27, seedSub]);
    if (b.length < 4 || b[0] !== 0x67) throw new KwpError(0x22);
    const seed = (b[2] << 8) | b[3];
    if (seed === 0) return { level: `0x${l.toString(16)}`, already: true };

    let key;
    if (l === 0x03) {
      key = ktSeedrev(seed);
    } else if (l === 0x7E) {
      if (!this.keys.ccpKey) throw new Error("no CCP key (0x7E): type it in the toolbar field and retry");
      key = ktCcpKey(seed, this.keys.ccpKey);
    } else {
      if (!this.keys.codingKey) throw new Error("no coding key (0x7F): type it in the toolbar field and retry");
      key = ktCodingKey(seed, this.keys.codingKey);
    }
    try {
      await this.t.request([0x27, keySub, (key >> 8) & 0xFF, key & 0xFF]);
    } catch (e) {
      if (e.nrc === 0x10) throw new Error(`key 0x${key.toString(16)} rejected for seed 0x${seed.toString(16)} (NRC 0x10): wrong constant for this unit`);
      throw e;
    }
    return { level: `0x${l.toString(16)}`, seed: `0x${seed.toString(16)}`, key: `0x${key.toString(16)}` };
  }

  async readIdent(id) {
    const b = await this.t.request([0x1A, id]);
    const d = Array.from((b.length >= 2 && b[0] === 0x5A) ? b.slice(2) : b);
    const out = { id, bytes: d, source: (this.target === "z4" && IDENT_SRC[id]) || "?" };   // Z4 firmware locations
    if (id === 0x80 && d.length >= 6) {
      // BMW part number (ZB): packed BCD in bytes 2..5 of the 0x80 block (5A 80 00 00 <ZB:4> ...)
      const bcd = d.slice(2, 6);
      if (bcd.every(b => (b >> 4) <= 9 && (b & 0xF) <= 9)) {
        out.zb = bcd.map(b => b.toString(16).padStart(2, '0')).join('').replace(/^0+/, '') || "0";
      }
    }
    const n = d[0];
    if (id === 0x94 && d.length > 1 && n > 0 && n < d.length &&
        d.slice(1, 1 + n).every(c => c >= 0x20 && c < 0x7F)) {
      out.swId = String.fromCharCode(...d.slice(1, 1 + n)).trim();
      out.tail = d.slice(1 + n);
      if (d.length > 0x15) {
        out.keys = {
          ccpKey: (d[0x11] << 8) | d[0x13],
          codingKey: (d[0x14] << 8) | d[0x15],
        };
      }
    } else {
      out.ascii = d.map(c => (c >= 0x20 && c < 0x7F) ? String.fromCharCode(c) : ".").join("");
    }
    return out;
  }

  // One-click sequences, order-independent: open the adjustment session, then unlock.
  async enableCodingWrite() {
    await this.session(0x87);
    return await this.unlock(0x7F);
  }

  async enableCcp() {
    // M3: CCP (0x797/0x798) is gated behind level 0x7E, which in turn needs the
    // level-5 Authentisierung first. Z4: just the 0x87 session.
    if (this.target === "m3") {
      await this.auth5(this.auth.uid, this.auth.w564, this.auth.key16);
      const u = await this.unlock(0x7E);
      await this.t.request([0x31, 0x31, 0x01]);
      return { ...u, auth5: true };
    }
    await this.session(0x87);
    const u = await this.unlock(0x7E);
    await this.t.request([0x31, 0x31, 0x01]);   // diagnostic state 4: CCP is served on CAN
    return u;
  }

  async readDtcs() {
    const b = await this.t.request([0x18, 0x02, 0xFF, 0xFF]);
    if (!b.length || b[0] !== 0x58) throw new KwpError(0x10);
    const n = b[1], out = [];
    for (let i = 0; i < n; i++) {
      const o = 2 + i * 3;
      const dtc = (b[o] << 8) | b[o + 1];
      const key = dtc.toString(16).toUpperCase().padStart(4, '0');
      // each target has its own fault table: Z4 GT3 (DTCMAP / FAULTINFO), M3 (M3_DTCMAP / M3_FAULTINFO)
      const z4 = this.target === "z4";
      const map = z4 ? DTCMAP : M3_DTCMAP, table = z4 ? FAULTINFO : M3_FAULTINFO;
      const faults = map[key] || [];
      const info = faults.map(f => table[f] || ["(no entry)", "?", ""]);
      const extra = faults.length ? null : (z4 ? EXTRA_DTC[key] : M3_DTC_TEXT[key]) || null;
      out.push({ dtc: key, status: b[o + 2], faults, info, extra, lamp: dtcLamp(faults, table) });
    }
    return { count: n, dtcs: out };
  }

  async clearDtcs() {
    await this.t.request([0x14, 0xFF, 0xFF]);
  }

  async readCoding() {
    if (this.target === "m3") {                   // the NCS record, through an EEPROM job (answer 62 30 00 + 48 bytes)
      const b = await this.t.request([0x22, 0x30, 0x00]);
      return { m3: true, ...m3CodingDecode(Array.from((b.length >= 3 && b[0] === 0x62) ? b.slice(3) : b)) };
    }
    const b = await this.t.request([0x23, 0, 0, 0xFA, 0x03, 0x03]);
    const d = b[0] === 0x63 ? b.slice(1) : b;
    const ck = d[0], row = d[1], f1 = d[2];
    return { ck, row, f1, ok: ck === (((row ^ f1) + 1) & 0xFF) };
  }

  async writeCoding(row, f1) {
    if (this.target === "m3") throw new Error("M3 coding is the 48-byte NCS record (2E 30 00); writing it is not supported here");
    await this.enableCodingWrite();            // session + 0x7F, whatever was clicked before
    const ck = ((row ^ f1) + 1) & 0xFF;
    const writes = [[0xFB, row], [0xFC, f1], [0xFA, ck]];
    const done = [];
    for (const [a, v] of writes) {
      await this.t.request([0x3D, 0, 0, a, 0x03, 0x01, v]);
      done.push(`0x0${a.toString(16).toUpperCase()}=0x${v.toString(16).padStart(2, '0')}`);
    }
    return done;
  }

  async routine(rid) {
    await this.session(0x87);                 // routines need the adjustment session
    await this.t.request([0x31, rid, 0x00]);  // routine-entry option byte
  }

  async rstatus(rid) {
    if (this.target === "m3") {
      if (!M3_RESULT_ROUTINES.includes(rid)) return { st: null, running: false, done: false, text: "the M3 gives no result for this routine" };
      // $33 is an adjustment service on the M3 (session mask 0x10): outside the session it answers 7F 33 22.
      // Only 10 87 opens it (its mode handshake runs kwp_session_pre_dispatch; 10 81 leaves the mask at 0x80),
      // and it lapses about 5 s after the last request, except while a calibration is selected, which holds the
      // idle timer. So ask first, and open 10 87 only when refused, to send no mode request mid-calibration.
      const ask = () => this.t.request([0x33, rid]);
      let b;
      try {
        try {
          b = await ask();
        } catch (e) {
          if (e.nrc !== 0x22) throw e;
          try {
            await this.session(0x87);
          } catch (e2) {
            if (e2.nrc === 0x22) throw new Error("the M3 refused the adjustment session (10 87): the car must be stationary");
            throw e2;
          }
          b = await ask();
        }
      } catch (e) {
        if (e.nrc === 0x23) return { st: null, running: true, done: false, text: "running (routine not complete)" };
        throw e;
      }
      const st = b[2] || 0;
      return { st, ...m3CalResult(rid, st) };
    }
    const b = await this.t.request([0x33, rid]);
    const st = b[2] || 0;
    return { st, running: st === 1, done: st === 2 };
  }

  async readMem(a, n, t) {
    let out = [];
    while (n > 0) {
      const k = Math.min(n, 0x20);
      const b = await this.t.request([0x23, 0, (a >> 8) & 0xFF, a & 0xFF, t, k]);
      out = out.concat(Array.from(b[0] === 0x63 ? b.slice(1) : b));
      a += k;
      n -= k;
    }
    return out;
  }

  async live(lid) {
    const b = await this.t.request([0x21, lid]);
    return (b.length >= 2 && b[0] === 0x61) ? b.slice(2) : b;
  }

  // Brake bleeding: runs one side's sequence (see bleedSeq). onStep(i, n, valves, aux) is
  // called before each frame; stop() is polled between frames and, when it returns true, the
  // all-off frame is sent and the run ends early. The target's own session/NRC checks still apply.
  async bleed(side, { pause = 200, onStep, stop } = {}) {
    const seq = bleedSeq(side);
    await this.session(0x87);
    await sleep(100);                              // settle after 10 87
    for (let i = 0; i < seq.length; i++) {
      if (stop && stop()) {
        await this.t.request(bleedFrame(0x00, 0x00));
        return { side, frames: i, total: seq.length, stopped: true };
      }
      const [v, aux] = seq[i];
      if (onStep) onStep(i, seq.length, v, aux);
      await this.t.request(bleedFrame(v, aux));
      if (pause) await sleep(pause);
    }
    return { side, frames: seq.length, total: seq.length, stopped: false };
  }

  // One wheel's inlet + outlet valves with the pump (one-shot form).
  async actuate(wheel) {
    const v = WHEEL_MASK[wheel];
    if (v === undefined) throw new Error("wheel must be FL, FR, RL or RR");
    await this.session(0x87);
    await this.t.request((this.target === "m3" ? actuateFrameM3 : actuateFrame)(v, 0x10));
    return { wheel, valves: v };
  }

  async actuateOff() {
    await this.t.request(bleedFrame(0x00, 0x00));   // everything off
  }

  // Coding via $22 30 00 (readDataByCommonIdentifier 0x3000): a cross-check for the EEPROM
  // read in readCoding().
  async readCodingId() {
    const b = await this.t.request([0x22, 0x30, 0x00]);
    return Array.from((b.length >= 3 && b[0] === 0x62) ? b.slice(3) : b);
  }
}


if (typeof module !== "undefined") module.exports = { md5, Module, MockKwp, ktCcpKey, ktCodingKey, ktSeedrev, bleedSeq, bleedFrame, actuateFrame, bleedDesc, WHEEL_MASK, EXTRA_DTC, actuateFrameM3, m3CodingDecode, m3CalResult, BLEED_SIDES, M3_DTC_TEXT, systemStatus };
