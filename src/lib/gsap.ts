'use client';

import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
import { Flip } from 'gsap/Flip';
import { Draggable } from 'gsap/Draggable';
import { InertiaPlugin } from 'gsap/InertiaPlugin';
import { SplitText } from 'gsap/SplitText';
import { Observer } from 'gsap/Observer';

let registered = false;

export function ensureGsapRegistered() {
  if (typeof window === 'undefined' || registered) return;
  gsap.registerPlugin(
    useGSAP,
    ScrollTrigger,
    ScrollToPlugin,
    Flip,
    Draggable,
    InertiaPlugin,
    SplitText,
    Observer
  );
  registered = true;
}

export {
  gsap,
  useGSAP,
  ScrollTrigger,
  ScrollToPlugin,
  Flip,
  Draggable,
  InertiaPlugin,
  SplitText,
  Observer,
};
