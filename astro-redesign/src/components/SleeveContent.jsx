export function SoundMark() {
  return <img className="sound-mark" src="/hero/ordersounds-logo.png" alt="" />;
}

export default function SleeveContent({ face }) {
  if (face === 'front') return <div className="sleeve-face sleeve-face--front" data-sleeve-front>
    <SoundMark />
    <span className="sleeve-brand">OrderSounds</span>
  </div>;
  return <div className="sleeve-face sleeve-face--back" data-sleeve-back aria-label="Desk, the other side">
    <div className="sleeve-heading">DESK / THE OTHER SIDE</div>
    <ol className="desk-rows">
      <li><span className="row-index">01 <span>/</span></span><div><strong>RELEASES</strong><span>Files · dates · release plan</span></div></li>
      <li><span className="row-index">02 <span>/</span></span><div><strong>MARKETING</strong><span>Content · pitches · creators</span></div></li>
      <li><span className="row-index">03 <span>/</span></span><div><strong>BUSINESS</strong><span>Credits · splits · approved spend</span></div></li>
      <li><span className="row-index">04 <span>/</span></span><div><strong>OPPORTUNITIES</strong><span>Find the fit · check the terms</span></div></li>
      <li><span className="row-index">05 <span>/</span></span><div><strong>NEXT MOVE</strong><span className="row-swap"><span data-before>What needs you · what happens next</span><span data-after>Approve the listening page</span></span></div></li>
    </ol>
  </div>;
}
