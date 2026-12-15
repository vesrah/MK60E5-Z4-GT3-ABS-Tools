# Z4 GT3 MK60E5 DBCs

CAN databases for the Z4 GT3 ABS/DSC module (Continental MK60E5, software `AN_BBF00038`). Node `DSC` is the ABS module.

| File | Bus | Messages |
|---|---|---|
| `e85_z4_gt3_mk60e5_dsc_ptcan.dbc` | PT-CAN, the main bus you tap for datalogging | 20 |
| `e85_z4_gt3_mk60e5_dsc_fcan.dbc` | F-CAN, the bus to the yaw/acceleration sensor cluster | 4 |

DBCs for the other modules in the family (E46 MK60, E46 M3 MK60, E85 Z4 road car, E90 MK60E1, E9x M3 and M3 GT4 MK60E5) are in [MK60-Family-CANBUS-DBCs](https://github.com/vesrah/MK60-Family-CANBUS-DBCs).
