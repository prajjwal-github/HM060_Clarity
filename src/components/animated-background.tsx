export function AnimatedBackground() {
  return (
    <div className="fixed left-0 top-0 -z-50 h-full w-full">
      <div className="relative h-full w-full bg-background">
        <div className="absolute h-full w-full bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)] dark:bg-[radial-gradient(#ffffff20_1px,transparent_1px)]"></div>
      </div>
      <div className="fixed inset-0 -z-40 h-screen w-full bg-background">
        <div className="blob h-[300px] w-[500px] bg-primary/20 top-1/4 left-1/4" style={{ animationDelay: '2s' }}></div>
        <div className="blob h-[400px] w-[300px] bg-accent/20 top-1/2 left-3/4" style={{ animationDelay: '5s' }}></div>
        <div className="blob h-[200px] w-[200px] bg-primary/10 top-3/4 left-1/2" style={{ animationDelay: '8s' }}></div>
      </div>
    </div>
  );
}
