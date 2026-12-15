import { CONFIG, discountPct } from "../config.js";
import { pad, useCountdown } from "../hooks.js";

export default function OfferBar() {
  const t = useCountdown(CONFIG.offerEndsAt);
  if (t.ended) return null;
  return (
    <div className="offer-bar">
      <span>
        ❄ <strong>New Year launch offer</strong> · {discountPct}% off
        {CONFIG.shippingLine && <span className="hide-sm"> · {CONFIG.shippingLine}</span>}
      </span>
      <span className="offer-bar__timer" aria-label="Offer ends in">
        {pad(t.d)}d : {pad(t.h)}h : {pad(t.m)}m : {pad(t.s)}s
      </span>
    </div>
  );
}
