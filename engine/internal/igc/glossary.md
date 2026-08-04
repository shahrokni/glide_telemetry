# IGC FLIGHT DATA FILES – PRINCIPLES

## Earth Model

Lat/long and GNSS altitude figures must be with respect to the WGS 84 ellipsoid (see WGS84 in the Glossary).

## Altitude

Both GNSS altitude above the WGS84 ellipsoid and pressure altitude to the ICAO ISA, must be recorded.

## GNSS Receiver and Satellite capability

For IGC-approval, the type of GNSS receiver must be of a type that is acceptable to GFAC, and must be able to process
data from at least 12 satellites at one time.

## Time

The time datum is UTC. For fixes in the IGC file the UTC time must be derived from the same data package in which the
lat/long and other material in the fix was derived, or, if GNSS is not locked on, from the Real-Time Clock (RTC) in the
recorder that gives continuity of time data. For GNSS systems where leap-second corrections need to be applied to obtain
current UTC, the correction must be applied in the FR so that accurate UTC is always shown in times in IGC files.

## Start of an IGC flight data file

After switching on the FR, fixes may either be recorded in the IGC file as soon as GNSS lock-on has occurred, or the
recorder may be configured to wait until movement or pressure altitude change is detected. Recommended thresholds for
movement detection are a speed of 15 kph or a pressure altitude change of 1 metre per second for 5 seconds. Starting an
IGC file when pressure change is detected is important where pressure altitudes are made in a sealed chamber in which
GNSS lock-on is not possible. Recording should always begin when the FR is switched on and horizontal or vertical
movement is detected, and no special switching should be required.

### Important Notes

For IGC-approval, the following are required: recording of fix validity; error circle; and IDs of
satellites used in position calculations.

Where data stored in multiple use records (B-, J- or M-records), ASCII 3F
characters ‘?’ may be used to indicate that the data is unobtainable or invalid in optional data fields. The number of ‘?’
characters must occupy the same data length. B-record Latitude and Longitude data fields must not use ‘?’ characters
for unobtainable or invalid data.

## Pre-take-off Baseline

To establish an accurate take-off position and pressure altitude, a baseline of at least 30
valid fixes must be provided at not less than 1 second intervals in the minute before take-off movement is detected.

## IGC file - Fix Data

The choice of fix intervals for normal flight must include 1 second (required for world
championships). A 5 second or longer interval should also be provided to allow for very long flights (some record
flights have been over 14 hours). 1 second fix intervals should be automatic when near to declared Start, Turn and
Finish points. After a Pilot Event (PEV) has been selected, a fix must be made immediately to which the PEV code is
attached in the IGC file, followed by at least 30 seconds at a 1 second fix interval. The Pilot Event must be easy to
select and not require more than one switch action or button-press, after which the pilot must receive a positive alert, for
instance, an audio tone, flashing light, or a clear indication on a display.

## End of an IGC file

The IGC file must not be ended until one of the following conditions apply:

- if no horizontal or vertical movement has been detected for at least 5 minutes with no change of exact position
  (thresholds as in 3.5 above) to allow for being static for a short time in ridge or wave lift;
- after the recorder is switched off by deliberate action,
- if power is lost in flight for more than one minute (the minute is to allow for battery change-over in flight or other
  short-term power loss). Also, for FRs with displays, when power is re-established, the previous display mode shall
  continue, or;
- if the recorder is still powered after the flight, when the user establishes a connection for downloading from the
  recorder.

## Task declarations

The C-record in an IGC file is for a pre-flight declaration. For IGC-approval, an electronic
declaration facility is mandatory.

## First lines of IGC files - Serial and Version Numbers

The first line of the IGC file contains a manufacturer identification and a six digit alphanumeric Serial ID (S/ID) unique to
that Recorder. (Older Recorders had a 3 character S/ID). The H- (header) record of the IGC file must also include the
version number of hardware, firmware, and details of the GNSS receiver and Pressure Altitude sensors

# WGS 84 (World Geodetic System 1984)

The global geodetic reference system used by GPS. It defines the Earth's shape and the coordinate system used to express latitude, longitude, and altitude. IGC flight recorder positions are recorded using WGS 84 coordinates.

# GNSS

GNSS stands for Global Navigation Satellite System.
It is the generic term for satellite-based positioning systems. GPS is just one GNSS.

Examples of GNSS constellations:

- GPS — United States
- GLONASS — Russia
- Galileo — European Union
- BeiDou — China

# GFAC

GFAC stands for GNSS Flight Recorder Approval Committee.

It is a committee of the International Gliding Commission (IGC) that is responsible for testing, evaluating, and approving GNSS flight recorders used for official gliding records, badges, and competitions.

# FR

In the IGC specification, FR stands for Flight Recorder.

# Fix

In GNSS and IGC terminology, a fix means a position fix.

In other words:

> A fix is a single determination of the aircraft's position at a specific point in time.

A fix usually contains:

- Time
- Latitude
- Longitude
- GNSS altitude
- Pressure altitude (if available)

For example, this B record:

> B1234564807123N01134567EA0123401234
