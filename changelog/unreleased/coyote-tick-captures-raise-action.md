type: internal

The Coyote tick-vs-Dispose scenario hands its tick task only the timer's raise action, so InspectCode no longer reports the timer as used after it is disposed.
