type: internal

The TestKit doubles no longer put a redundant null-forgiving operator on the progress sink in their tick handler; the sink is always set before the handler is created.
