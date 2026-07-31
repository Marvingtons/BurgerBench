"use client";

import { useEffect, useState } from "react";
import { getCruisinGrandState, msUntilNextCheck, type CruisinGrandState } from "./cruisinGrand";

const IDLE: CruisinGrandState = { isActive: false, resumesAt: "9:00pm" };

/**
 * Cruisin' Grand state, computed on the client so it reflects Pacific time
 * rather than build time. Server render is always the idle state, which keeps
 * hydration clean and means the banner only ever appears, never flickers away.
 */
export function useCruisinGrand(): CruisinGrandState {
  const [state, setState] = useState<CruisinGrandState>(IDLE);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;

    const tick = () => {
      setState(getCruisinGrandState());
      // Re-check on the next minute boundary — cheap, and the 5pm/9pm flip
      // lands within a minute without polling hard.
      timer = setTimeout(tick, msUntilNextCheck());
    };

    tick();
    return () => clearTimeout(timer);
  }, []);

  return state;
}
