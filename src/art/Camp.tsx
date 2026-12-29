import type { KeyboardEvent, ReactNode } from 'react';
import { Akshat } from './Akshat';
import { hatchOval } from './hatch';
import { Ink } from './Ink';

export type Prop = 'akshat' | 'work' | 'kit' | 'about' | 'fire' | 'radio' | 'lantern' | 'tent';

interface CampProps {
  viewBox: string;
  night: boolean;
  tentOpen: boolean;
  fed: number;
  sent: boolean;
  line: string;
  onPoint: (prop: Prop | null) => void;
  onUse: (prop: Prop) => void;
}

const STARS = [
  [690, 90], [810, 40], [560, 30], [980, 70], [1110, 20], [1240, 66], [1500, 120], [1560, 30], [1420, 330], [740, 250], [640, 330], [90, 20], [330, 40], [-120, 120], [-260, 40], [1720, 90], [1840, 200], [1960, 60], [1690, 300],
];

export function Camp({ viewBox, night, tentOpen, fed, sent, line, onPoint, onUse }: CampProps) {
  const item = (prop: Prop, label: string, children: ReactNode, extra = '') => (
    <g
      id={`prop-${prop}`}
      className={`prop ${extra}`}
      role="button"
      tabIndex={0}
      aria-label={label}
      onPointerEnter={(e) => e.pointerType === 'mouse' && onPoint(prop)}
      onPointerLeave={() => onPoint(null)}
      onFocus={(e) => e.currentTarget.matches(':focus-visible') && onPoint(prop)}
      onBlur={() => onPoint(null)}
      onClick={() => onUse(prop)}
      onKeyDown={(e: KeyboardEvent) => {
        if (e.key !== 'Enter' && e.key !== ' ') return;
        e.preventDefault();
        onUse(prop);
      }}
    >
      {children}
    </g>
  );

  return (
    <svg className="drawing camp" viewBox={viewBox} preserveAspectRatio="xMidYMax meet" role="group" aria-label="Illustration of Akshat sitting on a shipping crate at a campsite">
      <defs>
        <radialGradient id="fire-glow">
          <stop offset="0" stopColor="var(--sun)" stopOpacity=".34" />
          <stop offset=".5" stopColor="var(--sun)" stopOpacity=".1" />
          <stop offset="1" stopColor="var(--sun)" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Sky */}
      <g className="sky" aria-hidden="true">
        <g className="night-only">
          {STARS.map(([x, y], i) => (
            <Ink key={i} w={3} className="star" style={{ animationDelay: `${(i % 5) * -0.7}s` }} d={i % 3 ? `M${x} ${y}L${x + 1} ${y + 1}` : `M${x - 6} ${y}L${x + 6} ${y}M${x} ${y - 6}L${x} ${y + 6}`} />
          ))}
          <Ink w={4} fill="sun" transform="translate(96 -14)" d="M1392 118C1366 128 1350 154 1358 182C1366 210 1398 224 1424 212C1398 206 1382 188 1380 164C1378 146 1382 130 1392 118Z" />
        </g>
        <g className="day-only">
          <Ink w={4} fill="sun" d="M1480 116C1510 114 1532 136 1532 164C1532 194 1510 214 1480 214C1450 214 1430 192 1430 164C1430 138 1452 116 1480 116Z" />
          <Ink w={4} d="M1481 92L1481 74M1534 112L1548 98M1556 165L1576 165M1534 218L1548 232M1427 112L1414 98M1404 165L1386 165" />
        </g>
      </g>

      {/* Mountains */}
      <g className="far" aria-hidden="true">
        <Ink w={3.4} fill="ground" d="M-900 772L-640 590L-560 640L-380 520L-160 680L-60 640L60 772" />
        <Ink w={3.4} fill="ground" d="M330 772L520 610L570 640L740 440L800 500L850 470L1080 772" />
        <Ink w={3.4} fill="ground" d="M960 772L1180 500L1240 556L1390 400L1470 492L1520 460L1760 700L1880 610L2100 772" />
        <Ink w={2.4} d="M740 440L722 500L752 490L744 540L776 520M1390 400L1372 462L1402 452L1396 506L1428 484M520 610L512 640L534 634M1180 500L1168 540L1192 534M-380 520L-396 570L-370 562M1880 610L1868 640L1890 636" />
        <Ink w={2} d="M800 500L880 600M816 506L900 612M790 520L870 622M1470 492L1560 600M1484 496L1580 610M1462 514L1546 616M570 640L620 700M582 642L636 706" />
      </g>

      {/* Ground */}
      <g aria-hidden="true">
        <Ink w={4.5} d="M-900 772C-500 766 -200 778 100 772C500 766 900 778 1300 772C1600 768 2000 778 2500 772" />
        <Ink w={2.2} d={hatchOval(1040, 800, 290, 28, 9)} />
        <Ink w={2.2} d={hatchOval(1450, 792, 210, 18, 9)} />
        <Ink w={2.2} d={hatchOval(236, 790, 80, 13, 9)} />
        <Ink w={3} d="M60 772L54 752M70 772L72 746M80 772L90 754M380 774L374 756M390 774L393 750M400 774L409 758M1648 772L1642 752M1658 772L1660 748M1668 772L1678 756M-180 772L-186 752M-170 772L-168 748M1900 774L1894 754M1910 774L1913 750" />
      </g>

      {/* Tent */}
      <g className="pitch" style={{ animationDelay: '.05s' }}>
        {item('tent', tentOpen ? 'Close the tent' : 'Open the tent', (
          <g className="stand">
            <Ink w={3} d="M1386 520L1262 790M1558 540L1660 778" />
            <Ink w={5} fill="sun" d="M1384 508L1562 530C1590 610 1620 690 1650 764L1500 790Z" />
            <Ink w={5} fill="paper" d="M1384 508L1282 786L1500 790Z" />
            <Ink w={2.4} d="M1430 540C1470 620 1510 700 1550 776M1500 528C1536 610 1572 690 1604 768M1412 580L1428 584M1452 660L1468 664M1486 736L1500 738" />
            <Ink w={4} fill="ink" d="M1385 530L1346 788L1436 789Z" />
            {tentOpen ? (
              <g className="tent-eyes">
                <Ink w={3} fill="sun" d="M1372 742C1378 736 1386 738 1386 746C1386 754 1374 756 1372 742ZM1398 746C1398 738 1408 736 1412 742C1410 756 1398 754 1398 746Z" />
                <Ink w={5} d="M1380 745L1380 748M1405 745L1405 748" />
              </g>
            ) : null}
            <g className={`flap ${tentOpen ? 'is-open' : ''}`}>
              <Ink w={4} fill="paper" d={tentOpen ? 'M1385 530L1346 788L1318 787C1340 740 1352 690 1360 640Z' : 'M1385 530L1346 788L1392 789Z'} />
              <Ink w={4} fill="paper" d={tentOpen ? 'M1385 530L1436 789L1466 789C1440 742 1420 690 1410 640Z' : 'M1385 530L1392 789L1436 789Z'} />
              {!tentOpen && <Ink w={2.6} d="M1386 600L1396 602M1387 640L1398 642M1388 680L1400 682M1389 720L1401 722" />}
            </g>
            <Ink w={5} d="M1372 490L1384 508L1398 488M1554 512L1562 530L1576 512" />
          </g>
        ))}
      </g>

      {/* Signpost */}
      <g className="pitch signpost" style={{ animationDelay: '.12s' }}>
        <Ink w={5} fill="paper" d="M222 512L244 508L250 782L224 784Z" aria-hidden="true" />
        <Ink w={2.4} d="M232 530L234 560M240 690L241 750M232 700L233 730" aria-hidden="true" />
        {item('work', 'Go to field log', (
          <g className="plank" style={{ transformOrigin: '236px 548px' }}>
            <Ink w={5} fill="paper" d="M128 528L350 520L384 546L352 572L130 570Z" />
            <text x="148" y="560" className="plank-text" transform="rotate(-1 148 560)">Field log</text>
          </g>
        ))}
        {item('kit', 'Go to kit', (
          <g className="plank" style={{ transformOrigin: '236px 612px' }}>
            <Ink w={5} fill="paper" d="M330 592L150 588L112 612L148 638L332 634Z" />
            <text x="166" y="626" className="plank-text" transform="rotate(1 166 626)">Kit</text>
          </g>
        ))}
        {item('about', 'Go to about', (
          <g className="plank" style={{ transformOrigin: '236px 676px' }}>
            <Ink w={5} fill="paper" d="M146 658L336 652L368 676L338 702L148 698Z" />
            <text x="166" y="689" className="plank-text" transform="rotate(-1 166 689)">About me</text>
          </g>
        ))}
      </g>

      {/* Radio */}
      <g className="pitch" style={{ animationDelay: '.2s' }}>
        {item('radio', 'Copy my email address', (
          <g>
            <rect x="450" y="545" width="160" height="245" fill="transparent" />
            <Ink w={4} d="M560 690L592 566M592 566L594 562" />
            <Ink w={5} fill="ink" d="M592 556C600 556 600 568 592 568C584 568 584 556 592 556Z" />
            <Ink w={5} d="M478 692C478 664 552 662 552 692" />
            <Ink w={5} fill="paper" d="M456 692L582 688L586 782L458 784Z" />
            <Ink w={3.4} d="M496 712C518 712 532 726 532 742C532 760 516 772 496 772C478 772 466 758 466 742C466 726 480 712 496 712ZM478 732L516 732M474 744L520 744M480 756L514 756" />
            <Ink w={3.4} fill="sun" d="M546 706L574 705L575 722L547 723Z" />
            <Ink w={3.4} d="M554 736C562 736 562 746 554 746C546 746 546 736 554 736ZM570 736C578 736 578 746 570 746C562 746 562 736 570 736ZM546 760L576 759M546 769L576 768" />
            <g className={`waves ${sent ? 'is-sending' : ''}`}>
              <Ink w={4} d="M610 548C618 556 618 568 610 576M574 548C566 556 566 568 574 576" />
              <Ink w={4} d="M624 536C638 550 638 574 624 588M560 536C546 550 546 574 560 588" />
              <Ink w={4} d="M638 524C658 546 658 578 638 600M546 524C526 546 526 578 546 600" />
            </g>
          </g>
        ))}
      </g>

      {/* Campfire */}
      <circle className="night-only glow" cx="730" cy="730" r="330" fill="url(#fire-glow)" aria-hidden="true" />
      <g className="pitch" style={{ animationDelay: '.26s' }}>
        {item('fire', 'Feed the fire', (
          <g>
            <rect x="660" y="620" width="150" height="180" fill="transparent" />
            <g className="flames" key={fed}>
              <g className="flame flame-a">
                <Ink w={4.5} fill="ember" d="M734 776C694 776 680 746 690 718C694 706 702 700 704 684C714 692 718 702 718 712C726 694 730 668 722 644C748 658 764 686 764 712C770 706 772 698 772 690C784 706 790 726 784 744C778 766 762 776 734 776Z" />
              </g>
              <g className="flame flame-b">
                <Ink w={3.4} fill="sun" d="M734 778C712 778 704 760 712 742C716 734 722 730 724 720C732 726 734 734 734 740C742 730 746 716 744 706C758 720 766 738 762 754C758 770 750 778 734 778Z" />
              </g>
            </g>
            {fed > 0 && (
              <g className="sparks" key={`s${fed}`}>
                <Ink w={5} d="M712 640L713 634M748 622L749 615M770 646L772 640M732 606L732 600M758 590L759 584" />
              </g>
            )}
            <Ink w={4.5} fill="paper" d="M676 766L784 786C794 788 796 802 784 802L672 782C662 780 664 764 676 766Z" />
            <Ink w={4.5} fill="paper" d="M792 764L682 786C672 788 672 802 684 802L796 780C806 778 804 762 792 764Z" />
            <Ink w={2.6} d="M700 789L740 781M716 795L770 784M790 768C784 770 786 778 792 776M690 772L716 777" />
            <Ink w={4} fill="paper" d="M640 804C638 792 654 786 664 794C674 802 666 812 656 811C648 811 642 810 640 804ZM806 806C804 794 818 788 828 794C838 802 832 812 822 812C814 813 808 812 806 806Z" />
          </g>
        ))}
      </g>

      {/* Crate */}
      <g className="pitch" style={{ animationDelay: '.1s' }} aria-hidden="true">
        <Ink w={5} fill="paper" d="M960 566L1000 548L1276 550L1254 568Z" />
        <Ink w={5} fill="paper" d="M1254 568L1276 550L1280 764L1256 786Z" />
        <Ink w={5} fill="paper" d="M960 566L1254 568L1256 786L962 784Z" />
        <Ink w={4} d="M984 592L1230 594L1232 760L986 758Z" />
        <Ink w={2.4} d="M960 566L984 592M1254 568L1230 594M1256 786L1232 760M962 784L986 758M986 648L1231 650M986 704L1231 706M1262 600L1274 590M1262 630L1276 618M1263 660L1277 648M1263 690L1278 678M1264 720L1278 708M1264 750L1279 738" />
        <text x="1094" y="696" className="crate-text">PROD</text>
        <Ink w={4} d="M1204 640L1204 612M1194 622L1204 611L1214 622M1176 640L1176 612M1166 622L1176 611L1186 622" />
      </g>

      {/* Lantern */}
      <g className="pitch" style={{ animationDelay: '.34s' }}>
        {item('lantern', night ? 'Switch to day' : 'Switch to night', (
          <g>
            <rect x="1172" y="430" width="110" height="130" fill="transparent" />
            <Ink w={4} d="M1202 482C1196 430 1258 430 1252 482" />
            <Ink w={4.5} fill="paper" d="M1210 482L1244 482L1252 496L1202 496Z" />
            <Ink w={4.5} fill={night ? 'sun' : 'paper'} d="M1206 496C1200 512 1200 528 1208 540L1246 540C1254 528 1254 512 1248 496Z" />
            {night ? (
              <Ink w={3} fill="ember" d="M1227 534C1216 532 1218 518 1227 508C1236 518 1238 532 1227 534Z" />
            ) : (
              <Ink w={3} d="M1227 536L1227 524M1214 506C1212 514 1212 522 1214 528" />
            )}
            <Ink w={4.5} fill="paper" d="M1200 540L1254 540L1258 558L1196 558Z" />
            {night && <Ink w={4} d="M1184 508L1172 504M1184 528L1172 534M1270 508L1282 504M1270 528L1282 534" />}
          </g>
        ))}
      </g>

      {/* Akshat */}
      <g className="pitch" style={{ animationDelay: '.18s' }}>
        {item('akshat', 'About Akshat', <Akshat />)}
      </g>

      {/* Speech bubble */}
      <g className="bubble" aria-hidden="true">
        <Ink w={4.5} fill="paper" d="M1118 196C1110 170 1130 158 1160 156L1330 154C1360 156 1366 172 1364 194C1364 220 1350 232 1324 232L1170 234C1156 234 1150 234 1144 232L1096 258C1108 242 1118 230 1120 218Z" />
        <text x="1242" y="204" textAnchor="middle" className="bubble-text">{line}</text>
      </g>
    </svg>
  );
}
