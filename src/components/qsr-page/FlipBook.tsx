// A light page-turning animation: a few pages flip one after another, forever (CSS only).
// Reduced-motion: the pages stay still. Decorative; the 3 steps beside it carry the meaning.
export function FlipBook(): React.JSX.Element {
  const pages = [0, 1, 2, 3]
  return (
    <div aria-hidden="true" data-flipbook className="qsr-book mx-auto w-full max-w-[420px]">
      <style>{`
        .qsr-book{perspective:1400px}
        .qsr-book-inner{position:relative;aspect-ratio:4/3;display:grid;grid-template-columns:1fr 1fr;border-radius:14px;background:#1B1F4A;padding:10px;box-shadow:0 24px 50px -20px rgba(27,31,74,.55)}
        .qsr-left,.qsr-right{position:relative;background:#FBF6EA;border-radius:6px 0 0 6px;padding:16px 14px}
        .qsr-right{border-radius:0 6px 6px 0}
        .qsr-left::after{content:"";position:absolute;right:0;top:0;bottom:0;width:10px;background:linear-gradient(90deg,transparent,rgba(0,0,0,.12))}
        .qsr-right::before{content:"";position:absolute;left:0;top:0;bottom:0;width:10px;background:linear-gradient(270deg,transparent,rgba(0,0,0,.12))}
        .qsr-page{position:absolute;left:50%;top:10px;bottom:10px;width:calc(50% - 10px);transform-origin:left center;transform-style:preserve-3d;background:#FFFDF6;border-radius:0 6px 6px 0;padding:16px 14px;box-shadow:inset 8px 0 14px -10px rgba(0,0,0,.25);animation:qsrflip 6s ease-in-out infinite;backface-visibility:hidden}
        @keyframes qsrflip{0%,8%{transform:rotateY(0);z-index:4}30%{transform:rotateY(-178deg)}100%{transform:rotateY(-178deg)}}
        .qsr-line{height:7px;border-radius:4px;background:#E8DFC8;margin-bottom:9px}
        .qsr-pic{height:46px;border-radius:8px;background:linear-gradient(135deg,#E8A33D55,#C8577A44);margin-bottom:10px}
        @media (prefers-reduced-motion:reduce){.qsr-page{animation:none}}
      `}</style>
      <div className="qsr-book-inner">
        <div className="qsr-left">
          <div className="qsr-pic" />
          <div className="qsr-line" style={{ width: '90%' }} />
          <div className="qsr-line" style={{ width: '70%' }} />
          <div className="qsr-line" style={{ width: '82%' }} />
        </div>
        <div className="qsr-right">
          <div className="qsr-line" style={{ width: '80%' }} />
          <div className="qsr-line" style={{ width: '92%' }} />
          <div className="qsr-line" style={{ width: '60%' }} />
        </div>
        {pages.map((i) => (
          <div key={i} className="qsr-page" style={{ animationDelay: `${i * 1.4}s`, zIndex: 10 - i }}>
            <div className="qsr-pic" />
            <div className="qsr-line" style={{ width: `${70 + ((i * 9) % 25)}%` }} />
            <div className="qsr-line" style={{ width: '88%' }} />
            <div className="qsr-line" style={{ width: `${55 + ((i * 11) % 30)}%` }} />
          </div>
        ))}
      </div>
    </div>
  )
}
