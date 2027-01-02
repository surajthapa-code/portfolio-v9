import { forwardRef } from "react";

interface HeroCharacterLayerProps {
  className?: string;
}

/**
 * Single solid, unbreakable monochrome SVG character silhouette.
 * Zero per-part animation rigs — the entire body, head, headphones, hoodie,
 * reaching right arm, baggy trousers, and sneakers stay permanently welded
 * together as one unified graphic.
 */
export const HeroCharacterBody = forwardRef<
  SVGSVGElement,
  HeroCharacterLayerProps
>(function HeroCharacterBody({ className = "" }, ref) {
  return (
    <svg
      ref={ref}
      viewBox="0 0 1100 619"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`pointer-events-none select-none dark:[filter:drop-shadow(0_0_1px_rgba(255,255,255,0.45))] ${className}`.trim()}
    >
      {/* Subtle monochrome ground shadow */}
      <ellipse cx="786" cy="583" rx="112" ry="10" fill="#E5E5E5" className="dark:fill-[#1F1F1F]" />

      {/* Left Sneaker (back-right visually) */}
      <g stroke="#0A0A0A" strokeWidth="2.5" strokeLinejoin="round">
        <path
          d="M808 552 C808 548, 845 546, 868 550 C882 553, 888 564, 884 574 C862 580, 822 578, 804 572 C802 566, 804 558, 808 552 Z"
          fill="#FFFFFF"
        />
        <path
          d="M809 536 L840 534 L863 549 C876 552, 883 558, 882 565 L805 562 C804 553, 805 544, 809 536 Z"
          fill="#0A0A0A"
        />
        <path
          d="M852 548 L874 553 C879 555, 882 559, 882 563 L854 562 Z"
          fill="#FFFFFF"
          strokeWidth="2"
        />
        <path
          d="M816 550 L842 554 L852 558"
          stroke="#A3A3A3"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M805 569 C832 574, 862 573, 883 569"
          stroke="#1F1F1F"
          strokeWidth="1.5"
        />
      </g>

      {/* Right Sneaker (front-left visually) */}
      <g stroke="#0A0A0A" strokeWidth="2.5" strokeLinejoin="round">
        <path
          d="M712 556 C700 562, 694 573, 700 582 C720 588, 754 587, 766 579 C770 572, 768 560, 760 554 Z"
          fill="#FFFFFF"
        />
        <path
          d="M722 538 L758 538 L764 564 C746 574, 718 574, 700 568 C703 556, 711 545, 722 538 Z"
          fill="#0A0A0A"
        />
        <path
          d="M703 563 C712 555, 724 553, 738 557 L740 568 C726 572, 711 571, 701 567 Z"
          fill="#FFFFFF"
          strokeWidth="2"
        />
        <path
          d="M724 547 L740 549 M721 552 L737 554"
          stroke="#E5E5E5"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M701 576 C722 582, 748 581, 765 574"
          stroke="#1F1F1F"
          strokeWidth="1.5"
        />
      </g>

      {/* Loose wide-leg baggy light-grey trousers */}
      <g stroke="#0A0A0A" strokeWidth="2.5" strokeLinejoin="round">
        <path
          d="M716 328 L845 328 L863 442 L862 544 C842 550, 816 550, 798 544 L788 430 L777 430 L768 548 C748 554, 722 554, 705 546 L706 438 Z"
          fill="#E5E5E5"
        />
        <path
          d="M788 430 L798 544 C812 548, 826 549, 838 547 L828 386 L788 386 Z"
          fill="#D4D4D4"
          stroke="none"
        />
        <path
          d="M713 526 C728 532, 748 530, 764 522"
          stroke="#A3A3A3"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M708 538 C726 544, 746 543, 766 535"
          stroke="#0A0A0A"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M803 522 C822 528, 842 527, 859 518"
          stroke="#A3A3A3"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M800 534 C819 541, 841 540, 860 532"
          stroke="#0A0A0A"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M782 368 L782 426"
          stroke="#0A0A0A"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M742 392 C736 420, 734 456, 738 492"
          stroke="#A3A3A3"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M826 392 C832 422, 834 456, 830 490"
          stroke="#A3A3A3"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M726 364 C732 378, 738 390, 744 398"
          stroke="#0A0A0A"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M838 364 C832 378, 826 390, 820 398"
          stroke="#0A0A0A"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </g>

      {/* Left arm casually tucked into hoodie pocket */}
      <path
        d="M836 184 C862 198, 882 232, 886 278 C888 304, 872 324, 846 330 L830 314 C848 306, 858 292, 856 274 C854 252, 842 232, 828 218 Z"
        fill="#1F1F1F"
        stroke="#0A0A0A"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />

      {/* Boxy cropped matte black hoodie torso */}
      <path
        d="M708 172 C730 158, 756 154, 782 154 C810 154, 834 162, 852 178 C862 188, 864 202, 860 220 L846 334 C845 346, 838 354, 826 355 L732 356 C718 355, 710 347, 708 334 L696 220 C694 198, 698 182, 708 172 Z"
        fill="#0A0A0A"
        stroke="#0A0A0A"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />

      {/* Subtle matte chest panel highlight */}
      <path
        d="M718 178 C744 166, 774 164, 804 170 L792 268 L720 264 Z"
        fill="#1F1F1F"
        opacity="0.55"
      />

      {/* Cropped ribbed hem */}
      <path
        d="M712 338 C748 342, 808 342, 844 336"
        stroke="#2E2E2E"
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* Kangaroo pocket */}
      <path
        d="M736 286 L822 284 L832 326 C832 330, 828 334, 822 334 L736 334 C730 334, 726 330, 726 326 Z"
        fill="#141414"
        stroke="#2E2E2E"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M736 286 L728 320 M822 284 L830 318"
        stroke="#404040"
        strokeWidth="1.6"
        strokeLinecap="round"
      />

      {/* Hood collar draped behind neck */}
      <path
        d="M738 148 C754 134, 796 132, 818 148 C828 156, 828 168, 816 174 C792 184, 760 184, 740 174 C728 168, 728 156, 738 148 Z"
        fill="#1F1F1F"
        stroke="#0A0A0A"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />

      {/* Neck & aesthetic side jawline (face turned away) */}
      <path
        d="M762 126 L798 126 L802 172 C790 178, 770 178, 758 172 Z"
        fill="#E5E5E5"
        stroke="#0A0A0A"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="M784 98 C804 94, 816 106, 816 122 C816 134, 808 144, 794 146 L782 142 Z"
        fill="#E5E5E5"
        stroke="#0A0A0A"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />

      {/* Messy layered matte dark hair */}
      <path
        d="M738 112 C736 86, 754 66, 782 62 C806 59, 824 72, 828 94 C832 96, 834 102, 826 108 L818 106 C814 114, 806 118, 798 116 L790 128 C780 126, 770 128, 760 132 C748 134, 740 124, 738 112 Z"
        fill="#0A0A0A"
        stroke="#0A0A0A"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M754 68 L746 58 L764 62 M786 60 L794 52 L800 62 M822 76 L832 72 L828 84"
        fill="#0A0A0A"
        stroke="#0A0A0A"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M756 84 C768 74, 786 72, 800 76"
        stroke="#2E2E2E"
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* Sleek matte black over-ear headphones */}
      <g>
        <path
          d="M768 104 C766 72, 784 62, 802 72"
          stroke="#1F1F1F"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <path
          d="M768 104 C766 72, 784 62, 802 72"
          stroke="#A3A3A3"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <ellipse
          cx="774"
          cy="112"
          rx="11"
          ry="16"
          fill="#1F1F1F"
          stroke="#0A0A0A"
          strokeWidth="2.5"
        />
        <ellipse
          cx="774"
          cy="112"
          rx="5.5"
          ry="9"
          fill="#0A0A0A"
          stroke="#1DACD6"
          strokeWidth="1.4"
        />
        {/* Tiny warm coral status LED */}
        <circle cx="774" cy="121.5" r="1.4" fill="#E76F51" />
      </g>

      {/* Front hood collar lip overlapping neck base */}
      <path
        d="M744 156 C764 168, 796 168, 814 156 L818 176 C794 188, 760 188, 740 176 Z"
        fill="#0A0A0A"
      />
      <path
        d="M750 162 C768 172, 792 172, 808 162"
        stroke="#2E2E2E"
        strokeWidth="1.8"
        strokeLinecap="round"
      />

      {/* Hoodie drawstrings */}
      <path
        d="M764 176 C763 196, 762 214, 764 232"
        stroke="#A3A3A3"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M792 175 C794 194, 795 210, 793 226"
        stroke="#A3A3A3"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <line
        x1="764"
        y1="230"
        x2="764"
        y2="236"
        stroke="#1DACD6"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <line
        x1="793"
        y1="224"
        x2="793"
        y2="230"
        stroke="#1DACD6"
        strokeWidth="2.4"
        strokeLinecap="round"
      />

      {/* Welded RIGHT arm reaching forward to hold the phone */}
      <g stroke="#0A0A0A" strokeWidth="2.5" strokeLinejoin="round">
        <path
          d="M718 176 C666 178, 594 198, 534 226 C498 242, 472 252, 456 260 L468 386 C512 378, 562 356, 614 316 C662 280, 698 246, 728 228 Z"
          fill="#0A0A0A"
        />
        <path
          d="M706 188 C648 198, 578 224, 514 256 L516 286 C576 262, 640 236, 704 214 Z"
          fill="#1F1F1F"
          stroke="none"
        />
        <path
          d="M652 204 C644 234, 634 260, 616 286"
          stroke="#2E2E2E"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M578 224 C568 258, 558 292, 544 328"
          stroke="#2E2E2E"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M506 250 C498 286, 496 328, 502 368"
          stroke="#2E2E2E"
          strokeWidth="2"
          strokeLinecap="round"
        />
        {/* Wide ribbed cuff */}
        <path
          d="M454 254 L478 250 L492 384 L466 388 Z"
          fill="#1F1F1F"
          stroke="#0A0A0A"
          strokeWidth="2.5"
        />
        {/* Wrist bridge leading behind the phone grip */}
        <path
          d="M458 258 L412 248 C398 246, 386 258, 388 276 L392 374 C394 396, 412 406, 434 398 L470 384 Z"
          fill="#E5E5E5"
        />
        <path
          d="M448 286 C434 302, 424 322, 422 346"
          stroke="#A3A3A3"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M456 328 C442 338, 434 352, 432 370"
          stroke="#A3A3A3"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
});

/**
 * Foreground grip (curled fingertips + thumb) in phone-local coordinates.
 * Lives inside `phoneRef` so the fingers remain 100% locked to the phone bezel
 * as it glides to center and zooms toward the camera.
 */
export const HeroCharacterFingers = forwardRef<
  SVGSVGElement,
  HeroCharacterLayerProps
>(function HeroCharacterFingers({ className = "" }, ref) {
  return (
    <svg
      ref={ref}
      viewBox="0 0 220 420"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`pointer-events-none select-none overflow-visible ${className}`.trim()}
    >
      {/* Curled fingertips wrapping cleanly over the LEFT edge of the phone */}
      <g
        stroke="#0A0A0A"
        strokeWidth="2.8"
        strokeLinejoin="round"
        fill="#E5E5E5"
      >
        <rect x="-12" y="128" width="40" height="30" rx="15" />
        <path
          d="M14 136 C20 139, 20 147, 14 150"
          stroke="#A3A3A3"
          strokeWidth="1.6"
          fill="none"
        />

        <rect x="-18" y="166" width="46" height="33" rx="16.5" />
        <path
          d="M12 174 C19 178, 19 187, 12 190"
          stroke="#A3A3A3"
          strokeWidth="1.6"
          fill="none"
        />

        <rect x="-14" y="208" width="42" height="31" rx="15.5" />
        <path
          d="M12 216 C18 219, 18 228, 12 231"
          stroke="#A3A3A3"
          strokeWidth="1.6"
          fill="none"
        />

        <rect x="-6" y="248" width="35" height="27" rx="13.5" />
        <path
          d="M14 255 C20 258, 20 264, 14 268"
          stroke="#A3A3A3"
          strokeWidth="1.6"
          fill="none"
        />
      </g>

      {/* Thumb gripping the RIGHT edge of the phone */}
      <g
        stroke="#0A0A0A"
        strokeWidth="2.8"
        strokeLinejoin="round"
        fill="#E5E5E5"
      >
        <path d="M196 178 C185 167, 185 142, 198 132 C211 122, 230 134, 228 159 L224 202 C222 213, 209 215, 202 204 Z" />
        <path
          d="M206 146 C213 146, 217 152, 215 160"
          stroke="#A3A3A3"
          strokeWidth="1.6"
          fill="none"
        />
      </g>
    </svg>
  );
});

export default HeroCharacterBody;
