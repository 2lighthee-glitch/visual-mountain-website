// Pass a video URL to replace the holding screen with the showreel.
export default function HeroVideo({ src }: { src?: string }) {
  return <div className="hero-media" aria-label="스튜디오 소개 영상">
    {src ? <video className="hero-video" src={src} autoPlay muted loop controls playsInline preload="metadata" aria-label="VISUAL MOUNTAIN 쇼릴" /> :
      <div className="hero-media-placeholder">
        <span className="hero-media-label">VISUAL MOUNTAIN / 스튜디오 영상</span>
        <span className="hero-media-title">움직임으로 전하는 이야기.</span>
        <span className="hero-media-status">영상 준비 중</span>
        <span className="hero-media-format" aria-hidden="true">16:9 / 영상</span>
      </div>}
  </div>;
}
