export default function IntroPanel() {
  return (
    <div id={"pl"}>
      <div id={"pl-box"}>
        <svg className={"ring"} viewBox={"0 0 220 220"}>
          <rect
            x={"6"}
            y={"6"}
            width={"208"}
            height={"208"}
            rx={"32"}
            fill={"none"}
            stroke={"rgba(255,255,255,.07)"}
            strokeWidth={"1.5"}
          />
          <rect
            id={"pl-prog"}
            x={"6"}
            y={"6"}
            width={"208"}
            height={"208"}
            rx={"32"}
            fill={"none"}
            stroke={"#00b7e3"}
            strokeWidth={"1.5"}
            strokeLinecap={"round"}
            strokeDasharray={"777"}
            strokeDashoffset={"777"}
          />
        </svg>
        <img
          id={"pl-logo"}
          src={"/assets/miniverso/isotipo.png"}
          alt={"Miniverso"}
        />
        <span id={"pl-count"}>00</span>
      </div>
      <div id={"pl-label"}>Miniverso</div>
    </div>
  );
}
